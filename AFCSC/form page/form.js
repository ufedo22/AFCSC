const login = document.querySelector(".login-container");
const formImage = document.querySelector('.form-image')
const reg = document.querySelector(".reg-container");
const validate = document.querySelector(".val-btn");
const loginBtn = document.querySelector(".sign-btn");

loginBtn.addEventListener("click", function () {
  login.classList.remove("none");
  login.classList.remove("block");

  // reg.classList.add("none");
  login.classList.add("none");
  reg.classList.add("block");
  reg.classList.remove("none");
});
validate.addEventListener("click", function () {
  reg.classList.remove("block");
  reg.classList.remove("none");
  // login.classList.add("none");
  reg.classList.add("block");
  reg.classList.add("none");
  login.classList.add('block')
  login.classList.remove('none')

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


