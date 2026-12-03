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
     start: "top -30%",
     end: "top - 70%",
  }
})

gsap.from(".card-container", {
  scale: 0.7,
  opacity: 0,
  duration: 1,
  scrollTrigger: {
    trigger: ".card-container",
    scroller: "body",
    start: "top 95%",
    end: "top 65%",
    scrub: 1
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

gsap.from(".logger-container", {
  scale: 0.3,
  opacity: 0,
  duration: 4,
  stagger: 0.4,
  scrollTrigger: {
    trigger: ".logger-container",
    scroller: "body",
    // markers: true,
    start: "top 90%",
    end: "top 58%",
    scrub: 1
  }
})

const form = document.getElementById('logForm');
const logBody = document.getElementById('logBody');

let logs = JSON.parse(localStorage.getItem('workoutLogs')) || [];

function renderLogs() {
  logBody.innerHTML = '';
  logs.forEach((log, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${log.date}</td>
      <td>${log.exercise}</td>
      <td>${log.sets}</td>
      <td>${log.reps}</td>
      <td>${log.weight}</td>
      <td><button class="delete-btn" onclick="deleteLog(${index})">Delete</button></td>
    `;
    logBody.appendChild(row);
  });
}

function deleteLog(index) {
  logs.splice(index, 1);
  localStorage.setItem('workoutLogs', JSON.stringify(logs));
  renderLogs();
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const newLog = {
    date: document.getElementById('date').value,
    exercise: document.getElementById('exercise').value,
    sets: document.getElementById('sets').value,
    reps: document.getElementById('reps').value,
    weight: document.getElementById('weight').value,
  };

  if (!newLog.exercise.trim()) {
    return alert("Please enter an exercise name.");
  }
  if (!Number.isInteger(Number(newLog.sets)) || Number(newLog.sets) <= 0) {
    return alert("Sets must be a positive whole number.");
  }
  if (!Number.isInteger(Number(newLog.reps)) || Number(newLog.reps) <= 0) {
    return alert("Reps must be a positive whole number.");
  }
  if (newLog.weight.trim() === "" || !Number.isFinite(Number(newLog.weight)) || Number(newLog.weight) < 0) {
    return alert("Please enter a valid non-negative weight.");
  }
  logs.push(newLog);
  localStorage.setItem('workoutLogs', JSON.stringify(logs));
  form.reset();
  renderLogs();

  localStorage.setItem("date", date)
  localStorage.setItem("exercise", exercise)
  localStorage.setItem("sets", sets)
  localStorage.setItem("reps", reps)
  localStorage.setItem("weightUsed", weight)
});

renderLogs();

window.onload = () => {
  const date = localStorage.getItem("date");
  const exercise = localStorage.getItem("exercise");
  const sets = localStorage.getItem("sets");
  const reps = localStorage.getItem("reps");
  const weight = localStorage.getItem("weightUsed");

  logBody.innerHTML = '';
  logs.forEach((log, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${log.date}</td>
      <td>${log.exercise}</td>
      <td>${log.sets}</td>
      <td>${log.reps}</td>
      <td>${log.weight}</td>
      <td><button class="delete-btn" onclick="deleteLog(${index})">Delete</button></td>
    `;
    logBody.appendChild(row);
  });
}