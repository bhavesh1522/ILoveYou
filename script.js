// script.js
let letterOpened = false;
const noBtn = document.getElementById("noBtn");
const popup = document.getElementById("noPopup");
const popupNoBtn = document.getElementById("popupNoBtn");

if (noBtn) {
  noBtn.addEventListener("click", () => {
    popup.classList.add("active");
  });
}

popupNoBtn.addEventListener("click", () => {
  popup.classList.remove("active");
});

// YES redirect stays same
function goYes() {
  window.location.href = "celebrate.html";
}


function openLetter() {
  if (letterOpened) return;
  letterOpened = true;

  document.getElementById("gifBox")?.classList.add("fade");
  document.getElementById("letterClosed").classList.remove("active");
  document.getElementById("letterOpen").classList.add("active");

  // slight delay before photos come out
  setTimeout(() => {
    showMemories();
  }, 600);
}



function showMemories() {
  const photos = [
    "assets/photo1.jpeg",
    "assets/photo2.jpeg",
    "assets/photo3.jpeg",
    "assets/photo4.jpeg",
    "assets/photo5.jpeg",
    "assets/photo6.jpeg",
    "assets/photo7.jpeg",
    "assets/photo8.jpeg",
    "assets/photo9.jpeg",
    "assets/photo10.jpeg",
    "assets/photo11.jpeg"
  ];

  const usedPositions = [];

  // 🔥 exact center of the opened letter
  const letter = document.getElementById("letterOpen");
  const rect = letter.getBoundingClientRect();
  const startX = rect.left + rect.width / 2;
  const startY = rect.top + rect.height / 2;

  // ✅ MOBILE AWARE SETTINGS (only addition)
  const isMobile = window.innerWidth < 768;

  const paddingX = isMobile ? 20 : 100;
  const paddingY = isMobile ? 40 : 100;

  const maxX = window.innerWidth - (isMobile ? 120 : 220);
  const maxY = window.innerHeight - (isMobile ? 160 : 220);

  const minX = isMobile ? 100 : 180;
  const minY = isMobile ? 120 : 220;

  photos.forEach((src, i) => {
    setTimeout(() => {
      const img = document.createElement("img");
      img.src = src;
      img.className = "memory";

      // start EXACTLY at letter center, very small
      img.style.left = startX + "px";
      img.style.top = startY + "px";
      img.style.transform = "scale(0)";

      document.body.appendChild(img);

      // 🔥 force browser to register initial state
      img.getBoundingClientRect();

      // calculate a safe final position
      let x, y, safe;
      do {
        safe = true;
        x = Math.random() * maxX + paddingX;
        y = Math.random() * maxY + paddingY;

        for (let p of usedPositions) {
          if (Math.abs(p.x - x) < minX && Math.abs(p.y - y) < minY) {
            safe = false;
            break;
          }
        }
      } while (!safe);

      usedPositions.push({ x, y });

      // animate outward + grow + bounce
      requestAnimationFrame(() => {
        img.style.left = x + "px";
        img.style.top = y + "px";
        img.style.transform = `
          scale(1)
          rotate(${Math.random() * 10 - 5}deg)
        `;
      });

    }, i * 500);
  });
}
