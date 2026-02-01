const text = "Java Developer | Web Learner | Problem Solver 🚀";
let index = 0;

function typingEffect() {
    document.querySelector(".typing").textContent =
        text.slice(0, index++);
    if (index <= text.length) {
        setTimeout(typingEffect, 100);
    }
}

typingEffect();
const text = "Java Developer | Web Enthusiast | Learner 🚀";
let index = 0;

function typeEffect() {
    document.querySelector(".typing").textContent =
        text.slice(0, index++);
    if (index <= text.length) {
        setTimeout(typeEffect, 100);
    }
}

typeEffect();

/* ===== Dark / Light Toggle Logic ===== */
const toggle = document.getElementById("toggle");

toggle.addEventListener("click", () => {
    document.body.classList.toggle("light");

    toggle.textContent =
        document.body.classList.contains("light") ? "☀️" : "🌙";
});
const texts = [
  "I am a Java Developer",
  "I am a UI/UX Designer",
  "I am a Coder"
];

let index = 0;
let charIndex = 0;
const typingElement = document.querySelector(".typing");

function typeText() {
  if (charIndex < texts[index].length) {
    typingElement.textContent += texts[index].charAt(charIndex);
    charIndex++;
    setTimeout(typeText, 100);
  } else {
    setTimeout(eraseText, 1500);
  }
}

function eraseText() {
  if (charIndex > 0) {
    typingElement.textContent = texts[index].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(eraseText, 60);
  } else {
    index = (index + 1) % texts.length;
    setTimeout(typeText, 500);
  }
}

document.addEventListener("DOMContentLoaded", typeText);
document.addEventListener("DOMContentLoaded", () => {
  const texts = [
    "I am a Java Developer",
    "I am a UI/UX Designer",
    "I am a Coder"
  ];

  let index = 0;
  let charIndex = 0;
  const typingElement = document.querySelector(".typing");

  function type() {
    if (charIndex < texts[index].length) {
      typingElement.textContent += texts[index].charAt(charIndex);
      charIndex++;
      setTimeout(type, 100);
    } else {
      setTimeout(erase, 1500);
    }
  }

  function erase() {
    if (charIndex > 0) {
      typingElement.textContent = texts[index].substring(0, charIndex - 1);
      charIndex--;
      setTimeout(erase, 60);
    } else {
      index = (index + 1) % texts.length;
      setTimeout(type, 500);
    }
  }

  type();
});
