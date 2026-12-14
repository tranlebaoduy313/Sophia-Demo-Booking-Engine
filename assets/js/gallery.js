(function () {
  const imgs = [...document.querySelectorAll(".gallery img")]; if (!imgs.length) return;
  const lb = document.createElement("div"); lb.className = "lightbox"; lb.innerHTML = '<button aria-label="Đóng">×</button><img alt=""><button class="prev" aria-label="Ảnh trước">‹</button><button class="next" aria-label="Ảnh sau">›</button>';
  document.body.appendChild(lb); const big = lb.querySelector("img"); let i = 0;
  const show = n => { i = (n + imgs.length) % imgs.length; big.src = imgs[i].src; big.alt = imgs[i].alt; lb.classList.add("show"); };
  imgs.forEach((im, n) => { im.tabIndex = 0; im.addEventListener("click", () => show(n)); im.addEventListener("keydown", e => { if (e.key === "Enter") show(n); }); });
  lb.addEventListener("click", e => { if (e.target.classList.contains("prev")) show(i - 1); else if (e.target.classList.contains("next")) show(i + 1); else lb.classList.remove("show"); });
  addEventListener("keydown", e => { if (!lb.classList.contains("show")) return; if (e.key === "Escape") lb.classList.remove("show"); if (e.key === "ArrowLeft") show(i - 1); if (e.key === "ArrowRight") show(i + 1); });
})();
