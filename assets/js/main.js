(function () {
  const C = HOTEL_CONFIG;
  const pages = [["index.html","Trang chủ"],["rooms.html","Hạng phòng"],["about.html","Khám phá"],["services.html","Dịch vụ"],["contact.html","Liên hệ"]];
  const cur = location.pathname.split("/").pop() || "index.html";
  const nav = pages.map(p => `<a href="${p[0]}" class="${p[0]===cur?"active":""}">${p[1]}</a>`).join("");
  const book = (cls) => `<a class="btn ${cls}" data-book target="_blank" rel="noopener">ĐẶT PHÒNG NGAY</a>`;
  const h = document.getElementById("site-header");
  if (h) h.innerHTML = `<div class="bar"><a class="brand" href="index.html"><img src="${C.logo}" alt="" width="36" height="36"><span>${C.hotelName}</span></a>
    <nav id="nav">${nav}<span class="nav-book">${book("btn-solid")}</span></nav>${book("btn-solid hide-m")}
    <button id="burger" aria-label="Mở menu" aria-expanded="false"><i></i><i></i></button></div>`;
  const f = document.getElementById("site-footer");
  if (f) f.innerHTML = `<div class="wrap foot"><div><a class="brand" href="index.html"><img src="${C.logo}" alt="" width="36" height="36"><span>${C.hotelName}</span></a>
    <p>Không gian lưu trú tinh tế, nơi từng chi tiết được chăm chút để bạn nghỉ ngơi trọn vẹn.</p>${book("btn-light")}</div>
    <div><h4>Liên hệ</h4><p>12 Võ Nguyên Giáp, Đà Nẵng</p><p>Hotline: 0236 123 4567</p><p>info@dlecia-hotel.vn</p></div>
    <div><h4>Liên kết nhanh</h4>${nav}</div>
    <div><h4>Theo dõi</h4><a href="#" aria-label="Facebook">Facebook</a><a href="#" aria-label="Instagram">Instagram</a></div></div>
    <p class="copy">© ${new Date().getFullYear()} ${C.hotelName}. Website demo cho hệ sinh thái Sophia PMS.</p>`;
  document.querySelectorAll("[data-book]").forEach(a => { a.href = C.bookingUrl; a.target = "_blank"; a.rel = "noopener"; });
  document.querySelectorAll("[data-hotel]").forEach(e => e.textContent = C.hotelName);
  const hd = document.getElementById("site-header"), bg = document.getElementById("burger");
  const onScroll = () => { hd.classList.toggle("solid", scrollY > 40); document.body.style.setProperty("--py", scrollY * .25 + "px"); };
  addEventListener("scroll", onScroll, {passive:true}); onScroll();
  bg.addEventListener("click", () => { const o = hd.classList.toggle("open"); bg.setAttribute("aria-expanded", o); });
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), {threshold:.12});
  document.querySelectorAll(".reveal").forEach(e => io.observe(e));
  const slides = document.querySelectorAll(".hero .slide");
  if (slides.length > 1) { let i = 0; setInterval(() => { slides[i].classList.remove("on"); i = (i+1) % slides.length; slides[i].classList.add("on"); }, 5500); }
  document.querySelectorAll("a[href$='.html']").forEach(a => a.addEventListener("click", e => {
    if (a.target === "_blank" || e.metaKey || e.ctrlKey) return;
    e.preventDefault(); document.body.classList.add("leave"); setTimeout(() => location.href = a.href, 250); }));
  addEventListener("pageshow", () => document.body.classList.remove("leave"));
  const form = document.getElementById("contact-form");
  if (form) form.addEventListener("submit", e => { e.preventDefault(); document.getElementById("form-msg").textContent = "Cảm ơn bạn! Đây là form mẫu — thông tin chưa được gửi đi."; form.reset(); });
})();
