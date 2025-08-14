// Sticky hero image switcher for desktop only
function setupStickyHeroGallery() {
  const stickyImg = document.getElementById("sticky-hero-img");
  const heroSections = document.querySelectorAll(".hero-section");
  if (!stickyImg || heroSections.length === 0) return;

  // Only run on desktop
  if (window.innerWidth <= 900) return;

  // Initial state
  stickyImg.classList.add("active");

  let lastImg = stickyImg;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const newImgSrc = entry.target.getAttribute("data-img");
          if (stickyImg.src.includes(newImgSrc)) return;
          // Slide out current
          stickyImg.classList.remove("active");
          setTimeout(() => {
            stickyImg.src = newImgSrc;
            stickyImg.classList.add("active");
          }, 400); // match CSS transition
        }
      });
    },
    { threshold: 0.9}
  );
  heroSections.forEach((section) => observer.observe(section));
}

window.addEventListener("DOMContentLoaded", setupStickyHeroGallery);
window.addEventListener("resize", () => {
  // On resize, reload to re-init sticky gallery if crossing breakpoint
  if (window.innerWidth > 900) {
    setupStickyHeroGallery();
  }
});
("use strict");
// const section = document.querySelector(".news-events");
// const hero = document.querySelectorAll('.hero')
// const Options = {
//     root:null,
//     threshold: 0,
//     rootMargin:'-150px'
// }
// const observer = new IntersectionObserver(function(entries, observer){
//     entries.forEach(entry =>{
//         console.log(entry.target)
//     });
// }, Options);

//  observer.observe(section)
//  hero.forEach(hero =>{
//     observer.observe(hero)
//  })
// const video = document.querySelector(".video-bg");
// const overlay = document.querySelector(".overlay");
// function checkOnScroll() {
//   const rect = video.getBoundingClientRect();
//   const isVisible = rect.top >= 0 && rect.bottom <= window.innerHeight;

//   if(!visible){
//     overlay.style.opacity =1;
//
//   }else{
//     overlay.style.opacity = 0;
//     video.play()
//   }
// }
// window.addEventListener('scroll', checkOnScroll)
// window.addEventListener('load', checkOnScroll)
const video = document.querySelector(".video-bg");
const videoContainer = document.querySelector(".header-container");
const triggerSection = document.querySelector(".trigger-section");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        video.classList.add("fade-out");
        videoContainer.classList.add("black-out");
        // video.play();
      } else {
        video.classList.remove("fade-out");
        videoContainer.classList.remove("black-out");
        // video.pause();
      }
    });
  },
  {
    threshold: 0,
  }
);
observer.observe(triggerSection);

const images = document.querySelectorAll(".hero-image");
const newsImages = document.querySelectorAll(".news-image");
const observer2 = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer2.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.1,
  }
);
images.forEach((image) => {
  observer2.observe(image);
});
// Optionally, observe newsImages as well:
newsImages.forEach((newsImage) => {
  observer2.observe(newsImage);
});

const hamburger = document.querySelector(".ham-btn");
const close = document.querySelector(".close");
const navListContainer = document.getElementById("navlist__containers");
const navItems2 = document.querySelector(".nav-items2");
const hamIcon1 = document.querySelector('.ham-icon1')
const hamIcon2 = document.querySelector('.ham-icon2')

hamburger.addEventListener("click", function () {
  navListContainer.classList.add("open");
  navListContainer.classList.remove("close2");
  navItems2.classList.add("reveal-items");
  hamIcon1.classList.add("reveal-items1");
  hamIcon2.classList.add("reveal-items2");


  // navListContainer.classList.remove("close2");

  // navItems2.classList.add("open");
});

close.addEventListener("click", function () {
  navListContainer.classList.add("close2");
  navListContainer.classList.remove("open");
  navItems2.classList.remove("reveal-items");
  hamIcon1.classList.remove("reveal-items1");
  hamIcon2.classList.remove("reveal-items2");

});


