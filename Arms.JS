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

gsap.from(".hero-content, .main-main", {
  scale: 0.3,
  opacity: 0,
  scrollTrigger: {
    trigger: ".hero-content, .main-main",
    scroll: "body",
    start: "top 100%",
    end: "top 95%",
    scrub: 1
  }
})

gsap.from(".page3, .container", {
  y: 200,
  opacity: 0,
  scrollTrigger: {
    trigger: ".container",
    scroll: "body",
    start: "top 99%",
    end: "top 90%",
    scrub: 0.3
  }
})