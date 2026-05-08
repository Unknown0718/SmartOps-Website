const glow = document.querySelector(".glow");
const mouse = document.querySelector(".mouse");

let isLeft = true;

setInterval(() => {
  if (isLeft) {
    glow.classList.remove("pulse-right");
    glow.classList.add("pulse-left");
  } else {
    glow.classList.remove("pulse-left");
    glow.classList.add("pulse-right");
  }

  // Mouse jump sync
  mouse.style.transform = "translateY(-12px) scale(1.05)";
  setTimeout(() => {
    mouse.style.transform = "translateY(0) scale(1)";
  }, 900);

  isLeft = !isLeft;
}, 1800);

/* initial state */
glow.classList.add("pulse-left");