const images = document.querySelectorAll(".hero-image");
// const newsImages = document.querySelectorAll(".news-image");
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

