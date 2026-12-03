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

gsap.from(".page2 h1", {
  x: -300,
  scrollTrigger: {
    trigger: ".page2 h1",
    scroller: "body",
    scrub: 1,
    start: "top 90%",
    end: "top 10%"
  }
})

gsap.from(".card-container", {
  scale: 0.7,
  opacity: 0,
  duration: 1,
  scrollTrigger: {
    trigger: ".card-container",
    scroller: "body",
    start: "top 90%",
    end: "top 55%",
    scrub: 1
  }
})

gsap.from(".form", {
  y: 50,
  opacity: 0,
  duration: 1,
  stagger: 0.4,
  scrollTrigger: {
    trigger: ".form",
    scroller: "body",
    // markers: true,
    start: "top 90%",
    end: "top 78%",
    scrub: 4
  }
})

gsap.to(".page4 .div", {
  x: 1400,
  rotate: 360,
  opacity: 0,
  duration: 4,
  scrollTrigger: {
    trigger: ".page4 .div",
    scroller: "body",
    scrub: 1,
    start: "top 80%",
    end: "top 35%"
  }
 })

// gsap.from(".page4", {
//   y: 100,
//   opacity: 0,
//   duration: 2,
//   stagger: 1,
//   scrollTrigger: {
//     trigger: ".page5",
//     scroller: "body",
//     srub: 2,
//     start: "top: 95%",
//     end: "top 75%"
//   }
// })

document.addEventListener("DOMContentLoaded", () => {
  drawChart(); // Call this when the page loads to render the chart if there's any stored data
});

// Existing saveWeight function remains the same
function getWeightData() {
  try {
    const data = JSON.parse(localStorage.getItem("weightData"));
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.warn("Invalid weight data found in LocalStorage.");
    return [];
  }
}

saveWeight = () => {
  const weight = document.getElementById("weight").value;
  if (!weight) return alert("Please enter a weight.");
  const numericWeight = Number(weight);
  if (!Number.isFinite(numericWeight) || numericWeight <= 0) {
    return alert("Please enter a valid weight greater than zero.");
  }

  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  let weightData = getWeightData();

  const existingIndex = weightData.findIndex(entry => entry.date === today);
  if (existingIndex !== -1) {
    weightData[existingIndex].weight = parseFloat(weight);
  } else {
    weightData.push({ date: today, weight: parseFloat(weight) });
  }

  localStorage.setItem("weightData", JSON.stringify(weightData));
  drawChart(); // Re-draw the chart after saving new data
}

function drawChart() {
  const ctx = document.getElementById('weightChart').getContext('2d');
  const weightData = getWeightData();

  const dates = weightData.map(entry => entry.date);
  const weights = weightData.map(entry => entry.weight);

  if (window.myChart) {
    window.myChart.destroy(); // Destroy the old chart to avoid memory issues when re-drawing
  }

  window.myChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: dates,
      datasets: [{
        label: 'Weight Progress (kg)',
        data: weights,
        borderColor: '#ffffff',  // White line
        backgroundColor: 'transparent',  // No area under the curve
        fill: false,  // Disable the area fill under the line
        tension: 0.3,  // Slightly curve the line
        pointRadius: 8,
        pointHoverRadius: 10,
        pointBackgroundColor: '#ff3c00', // Marker color
        pointBorderColor: '#ff3c00', // Marker border
        borderWidth: 3
      }]
    },
    options: {
      responsive: true,
      scales: {
        x: {
          ticks: {
            color: '#fff',
            font: {
              weight: 'bold',
              size: 14
            }
          },
          title: {
            display: true,
            text: 'Date',
            color: '#fff',
            font: {
              weight: 'bold',
              size: 14
            }
          }
        },
        y: {
          grid: {
            color: '#555' // Subtle y-grid lines
          },
          ticks: {
            color: '#fff',
            font: {
              weight: 'bold',
              size: 14
            }
          },
          title: {
            display: true,
            text: 'Weight (kg)',
            color: '#fff',
            font: {
              weight: 'bold',
              size: 14
            }
          }
        }
      },
      plugins: {
        legend: {
          labels: {
            color: '#fff'
          }
        }
      }
    }
  });
}

window.addEventListener("load", () => {
  const currentPath = window.location.pathname;
  const links = document.querySelectorAll(".navRight");

  links.forEach(link => {
    if (link.getAttribute("href") === currentPath) {
      link.classList.add("active");
    }
  });
});

