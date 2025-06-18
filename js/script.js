// Sound effects
function playMeow() {
  const meowSound = document.getElementById("meowSound");
  meowSound.play();
}

function playMiles() {
  const milesSound = document.getElementById("milesSound")
  milesSound.play();
}

function playCrawling() {
  const crawlingSound = document.getElementById("crawlingSound")
  crawlingSound.play();
}

function playCuteMeow() {
  const cuteMeowSound = document.getElementById("cuteMeowSound")
  cuteMeowSound.play();
}

function playAngryMeow() {
  const angryMeowSound = document.getElementById("angryMeowSound")
  angryMeowSound.play();
}

function playCatBubble() {
  const catBubbleSound = document.getElementById("catBubbleSound")
  catBubbleSound.play();
}

function playPartnersLove() {
  const partnersLoveSound = document.getElementById("partnersLoveSound")
  partnersLoveSound.play()
}


// Swiper
document.addEventListener("DOMContentLoaded", function () {
  const swiper = new Swiper(".swiper-container", {
    effect: "cards", // Використовуємо ефект карток
    grabCursor: true, // Включаємо захоплення курсору для слайдера
    loop: true, // Дозволяємо безкінечний цикл
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    slidesPerView: 1, // Кількість слайдів, що відображаються одночасно
    spaceBetween: 30, // Відстань між слайдами
  });
});
