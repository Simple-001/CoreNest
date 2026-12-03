let cursor = document.querySelector(".cursor");
document.addEventListener("mousemove", (dets) => {
  cursor.style.left = dets.x + "px"
  cursor.style.top = dets.y + "px"
})

let cursor2 = document.querySelector(".cursor2");
document.addEventListener("mousemove", (dets) => {
  cursor2.style.left = dets.x - 150 + "px"
  cursor2.style.top = dets.y - 150 + "px"
})

let navRight = document.querySelectorAll(".navbar .navRight");
navRight.forEach((element) => {
  element.addEventListener("mouseenter", () => {
    cursor.style.scale = 2;
    cursor.style.border = "1px solid #fff";
    cursor.style.backgroundColor = "transparent"
  })

  element.addEventListener("mouseleave", () => {
    cursor.style.scale = 1;
    cursor.style.border = "1px solid #ff3c00";
    cursor.style.backgroundColor = "#ff3c00"
  })
})

let foot = document.querySelectorAll(".footer-section .unordered .footer-list");
foot.forEach((element) => {
  element.addEventListener("mouseenter", () => {
    cursor.style.scale = 2;
    cursor.style.border = "1px solid #fff";
    cursor.style.backgroundColor = "transparent"
  })

  element.addEventListener("mouseleave", () => {
    cursor.style.scale = 1;
    cursor.style.border = "1px solid #ff3c00";
    cursor.style.backgroundColor = "#ff3c00"
  })
})

gsap.to(".navbar", {
  backgroundColor: "rgba(0, 0, 0, 0.7)",
  height: "100px",
  duration: 0.5,
  scrollTrigger:{
    trigger: ".navbar",
    scroller: "body",
    start: "top -10%",
    end: "top -11%",
    scrub: 1
  }
})

gsap.to("main", {
  backgroundColor: "#000",
  scrollTrigger: {
     trigger: "#main",
     scroller: "body",
    //  markers: true,
     scrub: 2,
     start: "top -30%",
     end: "top - 70%",
  }
})

gsap.from(".colon", {
  y: -70,
  x: -70,
  scrollTrigger: {
    trigger: ".colon",
    scroller: "body",
    start: "top 90%",
    end: "top 47%",
    scrub: 1
  }
})

gsap.from(".colon2", {
  y: 70,
  x: 70,
  scrollTrigger: {
    trigger: ".colon2",
    scroller: "body",
    start: "top 100%",
    end: "top 67%",
    scrub: 1
  }
})

gsap.from(".container", {
  scale: 0.3,
  opacity: 0,
  scrollTrigger: {
    trigger: ".container",
    scroller: "body",
    start: "top 90%",
    end: "top 67%",
    scrub: 1
  }
})

const form = document.getElementById('review-form');
const userReviews = document.getElementById('user-reviews');

form.addEventListener('submit', function (event) {
  event.preventDefault(); // stop page reload

  // Get user input values
  const name = document.getElementById('name').value;
  const reviewText = document.getElementById('review').value;
  const rating = document.getElementById('rating').value;

  userReviews.innerHTML = `
    <p><strong>${name}</strong> rated it: ${"⭐".repeat(rating)}</p>
    <p>${reviewText}</p>
    <hr>
  `;

  localStorage.setItem("name", name);
  localStorage.setItem("review", reviewText);
  localStorage.setItem("stars", rating);
  form.reset();
});

window.onload = () => {
  const name = localStorage.getItem("name");
  const review = localStorage.getItem("review");
  const rating = localStorage.getItem("stars");

  userReviews.innerHTML =  `
  <p><strong>${name}</strong> rated it: ${"⭐".repeat(rating)}</p>
  <p>${review}</p>
  <hr>
`;
}

const links = document.querySelectorAll('.nav-links a');
links.forEach(link => {
  if (link.href === window.location.href) {
    link.classList.add('active');
  }
});
