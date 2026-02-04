$(document).ready(function () {
  // Initialize Swiper 
  var swiper = new Swiper(".mySwiper", {
    effect: "cards",
    grabCursor: true,
    // Adding Navigation Arrows
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    // Adding Pagination 
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
  });
});
