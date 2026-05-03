const hamburger = document.getElementById("hamburger");
const navbar = document.getElementById("navbar");

hamburger.onclick = () => {
  navbar.classList.toggle("active");
  hamburger.classList.toggle("active");
};