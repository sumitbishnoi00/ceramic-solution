
const NAV_DATA = [

  "Home",
  "About",
  "Services",
  "Portfolio",
  "Contact us",
  "Request a Qoute"

];


const CARD_DATA = [

  {
    image: "./assets/images/Kitchen Backsplash.webp",
    heading: "Kitchen Backsplash",
    para: "Lörem ipsum koda astrobel: sutaveligen. Rodod bänera viliga. ",
    btn: "Learn more"
  },
  {
    image: "./assets/images/Custom Showers.webp",
    heading: "Custom Showers",
    para: "Lörem ipsum koda astrobel: sutaveligen. Rodod bänera viliga. ",
    btn: "Learn more"
  },
  {
    image: "./assets/images/Custom Flooring.webp",
    heading: "Custom Flooring",
    para: "Lörem ipsum koda astrobel: sutaveligen. Rodod bänera viliga. ",
    btn: "Learn more"
  },
  {
    image: "./assets/images/Large Format Tiling.webp",
    heading: "Large Format Tiling",
    para: "Lörem ipsum koda astrobel: sutaveligen. Rodod bänera viliga. ",
    btn: "Learn more"
  },
  {
    image: "./assets/images/Wall Tiling.webp",
    heading: "Wall Tiling",
    para: "Lörem ipsum koda astrobel: sutaveligen. Rodod bänera viliga. ",
    btn: "Learn more"
  },
  {
    image: "./assets/images/ADA Compliant Showers.webp",
    heading: "ADA Compliant Showers",
    para: "Lörem ipsum koda astrobel: sutaveligen. Rodod bänera viliga. ",
    btn: "Learn more"
  },
  {
    image: "./assets/images/Fireplace Tiling.webp",
    heading: "Fireplace Tiling",
    para: "Lörem ipsum koda astrobel: sutaveligen. Rodod bänera viliga. ",
    btn: "Learn more"
  }

];

const navLinks = document.getElementById("navLinks");

navLinks.innerHTML = NAV_DATA.map(item => {
  return `<li><a href="#">${item}</a></li>`;
}).join("");



const row = document.getElementById("row");

CARD_DATA.map((item) => {

  row.innerHTML +=

    `<div class="cards">
    <img class="card-img" src= "${item.image}"/>
    <div class="heading-3">${item.heading}</div>
    <div class="card-pra">${item.para}</div>
    <div class="card-btn">${item.btn} <svg width="24" height="12" viewBox="0 0 26 12" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0.75 4.77344C0.335786 4.77344 0 5.10922 0 5.52344C0 5.93765 0.335786 6.27344 0.75 6.27344V4.77344ZM25.2803 6.05377C25.5732 5.76087 25.5732 5.286 25.2803 4.99311L20.5074 0.220137C20.2145 -0.0727568 19.7396 -0.0727568 19.4467 0.220137C19.1538 0.51303 19.1538 0.987904 19.4467 1.2808L23.6893 5.52344L19.4467 9.76608C19.1538 10.059 19.1538 10.5338 19.4467 10.8267C19.7396 11.1196 20.2145 11.1196 20.5074 10.8267L25.2803 6.05377ZM0.75 6.27344H24.75V4.77344H0.75V6.27344Z" fill="#FF0000"/>
</svg>
 </div>    
  </div>`;
});



const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector("nav");

menuToggle.addEventListener("click", function(){
  nav.classList.toggle("active");
});