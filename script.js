/*------- search button ---------*/
searchform = document.querySelector('.search-form');
document.querySelector('#search-btn').onclick = () => {
  searchform.classList.toggle('active');
}

/*------ login form -----*/
var loginform = document.querySelector('.login-form-container');
document.querySelector('#login-btn').onclick = () => {
  loginform.classList.toggle('active');
}

document.querySelector('#close-login-btn').onclick = () => {
  loginform.classList.remove('active');
}

/*---swipper home section---*/
var swipper = new Swiper('.books-list', {
  loop:true,
  centeredSlides:true,
  autoplay:{
    delay:9500,
    disableOnInteraction:false,
  },
  breakpoints: {
    0:{
      slidesPerView:1,
    },
    768:{
      slidesPerView:2,
    },
    1024:{
      slidesPerView:3,
    },
  },
});
// FEATURED SLIDER
var featuredSwiper = new Swiper(".featured-slider", {
  loop: true,
  spaceBetween: 10,
  centeredSlides:true,
   autoplay:{
    delay:9500,
    disableOnInteraction:false,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    450: {
      slidesPerView: 2,
    },
     768: {
      slidesPerView: 3,
    },
    1024: {
      slidesPerView: 4,
    },
  },
});
/* arrivals section */
var swipper = new Swiper('.arrivals-slider', {
  loop:true,
  centeredSlides:true,
  autoplay:{
    delay:9500,
    disableOnInteraction:false,
  },
  breakpoints: {
    0:{
      slidesPerView:1,
    },
    768:{
      slidesPerView:2,
    },
    1024:{
      slidesPerView:3,
    },
  },
});
/******review section start */
var swiper = new Swiper(".review-slider", {
  loop:true,
  centeredSlides:true,
  autoplay:{
    delay:9500,
    disableOnInteraction:false,
  },
  breakpoints: {
    0:{
      slidesPerView:1,
    },
    768:{
      slidesPerView:2,
    },
    1024:{
      slidesPerView:3,
    },
  },
});
/****blogs section */
var swiper = new Swiper(".blog-slider",
  {
     loop:true,
  centeredSlides:true,
  autoplay:{
    delay:9500,
    disableOnInteraction:false,
  },
  breakpoints: {
    0:{
      slidesPerView:1,
    },
    768:{
      slidesPerView:2,
    },
    1024:{
      slidesPerView:3,
    },
  },
  });