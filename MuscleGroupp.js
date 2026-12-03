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

gsap.to(".navbar", {
  backgroundColor: "rgba(0, 0, 0, 0.7)",
  height: "100px",
  duration: 0.5,
  scrollTrigger:{
    trigger: ".navbar",
    scroller: "body",
    // markers: true,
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
     start: "top -25%",
     end: "top - 70%",
  }
})

gsap.to("#page2 .div", {
  x: 1600,
  rotate: 360,
  opacity: 0,
  duration: 4,
  scrollTrigger: {
    trigger: "#page2 .div",
    scroller: "body",
    scrub: 1,
    start: "top 90%",
    end: "top 35%"
  }
})

gsap.from("#page2 h1, .page2Before", {
  y: 70,
  opacity: 0,
  duration: 1,
  stagger: 1,
  scrollTrigger: {
    trigger: "#page2 h1, .page2Before",
    scroller: "body",
    srub: 2,
    start: "top: 95%",
    end: "top 85%"
  }
})

gsap.from(".card-container", {
  scale: 0.3,
  opacity: 0,
  stagger: 1,
  duration: 2,
  scrollTrigger: {
    trigger: ".card",
    scroller: "body",
    srub: 2,
    start: "top: 95%",
    end: "top 75%"
  }
})