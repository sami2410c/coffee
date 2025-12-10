const toggle = document.querySelector(".toggle");
const navMenu = document.getElementById("nav_menu");

toggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});




 // Cursor circle select karo
// const circle = document.querySelector(".cursor-circle");
// const line1 = document.querySelector(".line1");

// // Sirf tabhi chalana jab element mila ho
// if (circle) {
//   let mouseX = 0, mouseY = 0;
//   let circleX = 0, circleY = 0;

//   document.addEventListener("mousemove", (e) => {
//     mouseX = e.clientX;
//     mouseY = e.clientY;
//   });

//   function animate() {
//     circleX += (mouseX - circleX) * 0.15;
//     circleY += (mouseY - circleY) * 0.15;

//     circle.style.left = circleX + "px";
//     circle.style.top = circleY + "px";

//     requestAnimationFrame(animate);
//   }
//   animate();
// }

// if (circle && line1) {
//   line1.addEventListener("mouseenter", () => {
//     circle.classList.add("active");
//   });
//   line1.addEventListener("mouseleave", () => {
//     circle.classList.remove("active");
//   });
// }



const slider = document.querySelector('.slider');
const leftBtn = document.querySelector('.left');
const rightBtn = document.querySelector('.right');
let reviews = document.querySelectorAll('.Reviews');

// clone pehle aur last card
const firstClone = reviews[0].cloneNode(true);
const lastClone = reviews[reviews.length - 1].cloneNode(true);

slider.appendChild(firstClone);
slider.insertBefore(lastClone, reviews[0]);

reviews = document.querySelectorAll('.Reviews');

let index = 1; // start real first
let cardWidth = reviews[0].getBoundingClientRect().width + 25; // 25px gap
slider.style.transform = `translateX(${-index * cardWidth}px)`;

// resize fix
window.addEventListener("resize", () => {
  cardWidth = reviews[0].getBoundingClientRect().width + 25;
  slider.style.transition = "none";
  slider.style.transform = `translateX(${-index * cardWidth}px)`;
});

// move function
function moveSlider() {
  slider.style.transition = "transform 0.5s ease";
  slider.style.transform = `translateX(${-index * cardWidth}px)`;
}

// right button
rightBtn.addEventListener("click", () => {
  index++;
  moveSlider();
});

// left button
leftBtn.addEventListener("click", () => {
  index--;
  moveSlider();
});

// transition end (loop back)
slider.addEventListener("transitionend", () => {
  if (reviews[index].innerText === firstClone.innerText) {
    slider.style.transition = "none";
    index = 1;
    slider.style.transform = `translateX(${-index * cardWidth}px)`;
  }
  if (reviews[index].innerText === lastClone.innerText) {
    slider.style.transition = "none";
    index = reviews.length - 2;
    slider.style.transform = `translateX(${-index * cardWidth}px)`;
  }
});

// auto slide every 2 sec
setInterval(() => {
  index++;
  moveSlider();
}, 2000);
