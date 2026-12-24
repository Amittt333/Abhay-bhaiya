
const giftBtn = document.getElementById("giftBtn");
const openGift = document.getElementById("openGift");
const giftEmoji = document.getElementById("giftEmoji");
const birthdayMessage = document.getElementById("birthdayMessage");

// Gift opening
let giftOpened = false;

function openBirthdayGift() {
  if (giftOpened) {
    birthdayMessage.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  giftOpened = true;
  giftBtn.classList.add("open");
  giftEmoji.textContent = "🎊";

  openGift.textContent = "Your Surprise Is Opened ❤️";

  birthdayMessage.classList.add("show");

  launchConfetti();

  setTimeout(() => {
    birthdayMessage.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }, 300);
}

giftBtn.addEventListener("click", openBirthdayGift);
openGift.addEventListener("click", openBirthdayGift);

// Music controls
const music = document.getElementById("birthdayMusic");
const musicBtn = document.getElementById("musicBtn");
const musicLabel = document.getElementById("musicLabel");

musicBtn.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicLabel.textContent = "Pause Music";
      musicBtn.setAttribute("aria-label", "Pause birthday music");
    } catch (error) {
      musicLabel.textContent = "Try Again";
    }
  } else {
    music.pause();
    musicLabel.textContent = "Play Music";
    musicBtn.setAttribute("aria-label", "Play birthday music");
  }
});

// Floating golden particles
const particleContainer = document.getElementById("particles");

for (let i = 0; i < 35; i++) {
  const particle = document.createElement("span");

  particle.className = "particle";
  particle.textContent = Math.random() > 0.5 ? "✦" : "·";

  particle.style.left = Math.random() * 100 + "%";
  particle.style.top = Math.random() * 100 + "%";
  particle.style.fontSize = (8 + Math.random() * 13) + "px";
  particle.style.animationDelay = Math.random() * 5 + "s";
  particle.style.animationDuration = (3 + Math.random() * 5) + "s";

  particleContainer.appendChild(particle);
}

// Confetti celebration
function launchConfetti() {
  const symbols = ["✨", "🎉", "💛", "🎊", "❤️", "✦"];
  const total = 85;

  for (let i = 0; i < total; i++) {
    const item = document.createElement("span");

    item.textContent =
      symbols[Math.floor(Math.random() * symbols.length)];

    const startX = Math.random() * window.innerWidth;
    const drift = (Math.random() - 0.5) * 300;
    const duration = 2200 + Math.random() * 1800;

    Object.assign(item.style, {
      position: "fixed",
      left: startX + "px",
      top: "-30px",
      fontSize: (12 + Math.random() * 17) + "px",
      zIndex: "100",
      pointerEvents: "none",
      transition: `transform ${duration}ms ease-in, opacity ${duration}ms`
    });

    document.body.appendChild(item);

    requestAnimationFrame(() => {
      item.style.transform =
        `translate(${drift}px, ${window.innerHeight + 100}px) rotate(720deg)`;
      item.style.opacity = "0";
    });

    setTimeout(() => item.remove(), duration + 100);
  }
}

// Scroll reveal animation
const revealElements = document.querySelectorAll(
  ".section-tag, .section h2, .section-description, .photo-card, .wish-card"
);

revealElements.forEach(element => element.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealElements.forEach(element => observer.observe(element));
} else {
  revealElements.forEach(element => element.classList.add("visible"));
}
