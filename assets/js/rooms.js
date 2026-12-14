const ROOMS = [
  {
    id: "deluxe",
    name: "Deluxe Room",
    size: 35,
    guests: 2,
    bed: "1 giường King",
    view: "Hướng thành phố",
    short: "Không gian ấm áp với cửa sổ lớn, tông màu xanh dịu.",
    desc: "Phòng Deluxe được bố trí rộng rãi với cửa kính lớn đón sáng tự nhiên, giường King phủ nệm cao cấp và góc làm việc nhỏ. Phù hợp cho cặp đôi hoặc chuyến công tác.",
    am: [
      "Wi-Fi miễn phí",
      "Điều hòa",
      'Smart TV 50"',
      "Minibar",
      "Máy pha cà phê",
      "Phòng tắm vòi sen",
    ],
  },
  {
    id: "double",
    name: "Double Room",
    size: 30,
    guests: 2,
    bed: "2 giường đơn",
    view: "Hướng vườn",
    short: "Gọn gàng, yên tĩnh, đầy đủ tiện nghi cho kỳ nghỉ ngắn ngày.",
    desc: "Phòng Double có hai giường đơn, nhìn ra khu vườn nội khu yên tĩnh. Thích hợp cho bạn bè hoặc đồng nghiệp đi cùng nhau.",
    am: [
      "Wi-Fi miễn phí",
      "Điều hòa",
      'Smart TV 43"',
      "Két an toàn",
      "Ấm đun nước",
      "Máy sấy tóc",
    ],
  },
  {
    id: "family",
    name: "Family Room",
    size: 50,
    guests: 4,
    bed: "1 King + 2 giường đơn",
    view: "Hướng hồ bơi",
    short: "Rộng rãi cho cả gia đình, có ban công nhìn ra hồ bơi.",
    desc: "Phòng Family gồm khu ngủ chung và ban công riêng nhìn ra hồ bơi. Không gian đủ rộng để cả nhà cùng nghỉ ngơi thoải mái.",
    am: [
      "Wi-Fi miễn phí",
      "Ban công riêng",
      'Smart TV 55"',
      "Minibar",
      "Bồn tắm",
      "Khu vực ghế sofa",
    ],
  },
];
(function () {
  const card = (
    r,
  ) => `<article class="room-card reveal" data-room="${r.id}" tabindex="0"><div class="ph"><img src="assets/images/rooms/${r.id}-1.png" alt="${r.name}" loading="lazy"></div><div class="rb"><h3>${r.name}</h3>
   <p class="meta">${r.size} m² · Tối đa ${r.guests} khách · ${r.bed}</p><p>${r.short}</p>
   <div class="acts"><button class="btn btn-line js-detail" data-room="${r.id}">CHI TIẾT PHÒNG</button><a class="btn btn-solid" data-book target="_blank" rel="noopener">ĐẶT PHÒNG</a></div></div></article>`;
  const long = (
    r,
    i,
  ) => `<article class="room-row reveal ${i % 2 ? "flip" : ""}" id="${r.id}"><div class="ph" data-room="${r.id}"><img src="assets/images/rooms/${r.id}-1.png" alt="${r.name}" loading="lazy"></div><div class="rb"><h2 data-room="${r.id}">${r.name}</h2>
   <ul class="specs"><li>${r.size} m²</li><li>${r.guests} khách tối đa</li><li>${r.bed}</li><li>${r.view}</li></ul><p>${r.desc}</p>
   <ul class="ams">${r.am.map((a) => `<li>${a}</li>`).join("")}</ul>
   <div class="acts"><button class="btn btn-line js-detail" data-room="${r.id}">XEM CHI TIẾT</button><a class="btn btn-solid" data-book target="_blank" rel="noopener">ĐẶT PHÒNG NGAY</a></div></div></article>`;
  const f = document.getElementById("featured-rooms");
  if (f) f.innerHTML = ROOMS.map(card).join("");
  const l = document.getElementById("room-list");
  if (l) l.innerHTML = ROOMS.map(long).join("");
  const m = document.createElement("div");
  m.className = "modal";
  m.id = "room-modal";
  m.setAttribute("role", "dialog");
  m.setAttribute("aria-modal", "true");
  m.innerHTML =
    '<div class="m-box"><button class="m-close" aria-label="Đóng">×</button><div id="m-body"></div></div>';
  document.body.appendChild(m);
  const close = () => {
    m.classList.remove("show");
    document.body.style.overflow = "";
  };
  const open = (id) => {
    const r = ROOMS.find((x) => x.id === id);
    if (!r) return;
    document.getElementById("m-body").innerHTML =
      `<div class="m-gal"><img id="m-main" src="assets/images/rooms/${r.id}-1.png" alt="${r.name}"><div class="thumbs">${[1, 2, 3].map((n) => `<img src="assets/images/rooms/${r.id}-${n}.png" alt="Ảnh ${n} ${r.name}" data-n="${n}">`).join("")}</div></div>
    <div class="m-info"><h2>${r.name}</h2><ul class="specs"><li>${r.size} m²</li><li>${r.guests} khách tối đa</li><li>${r.bed}</li><li>${r.view}</li></ul><p>${r.desc}</p>
    <h4>Tiện nghi phòng</h4><ul class="ams">${r.am.map((a) => `<li>${a}</li>`).join("")}</ul><a class="btn btn-solid" data-book target="_blank" rel="noopener">ĐẶT PHÒNG NGAY</a></div>`;
    document.querySelectorAll("#m-body [data-book]").forEach((a) => {
      a.href = HOTEL_CONFIG.bookingUrl;
    });
    document
      .querySelectorAll(".thumbs img")
      .forEach(
        (t) =>
          (t.onclick = () => (document.getElementById("m-main").src = t.src)),
      );
    m.classList.add("show");
    document.body.style.overflow = "hidden";
  };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-room]");
    if (b && !e.target.closest("a")) open(b.dataset.room);
    if (e.target === m || e.target.closest(".m-close")) close();
  });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
    if (e.key === "Enter" && e.target.classList.contains("room-card"))
      open(e.target.dataset.room);
  });
  document
    .querySelectorAll("#featured-rooms [data-book], #room-list [data-book]")
    .forEach((a) => {
      a.href = HOTEL_CONFIG.bookingUrl;
    });
  const rio = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          rio.unobserve(e.target);
        }
      }),
    { threshold: 0.05 },
  );
  document
    .querySelectorAll("#featured-rooms .reveal, #room-list .reveal")
    .forEach((e) => rio.observe(e));
  if (location.hash) open(location.hash.slice(1));
})();
