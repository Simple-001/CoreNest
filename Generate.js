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

gsap.from(".form", {
  scale: 0.5,
  // y: 200,
  opacity: 0,
  scrollTrigger: {
    trigger: ".form",
    scroller: "body",
    scrub: 1,
    start: "top 95%",
    end: "top 50%"
  }
})

gsap.from(".generator", {
  scale: 0.2,
  opacity: 0,
  duration: 5,
  scrollTrigger: {
    trigger: ".generator",
    scroller: "body",
    scrub: 1,
    start: "top 55%",
    end: "top 30%"
  }
})

gsap.from(".recommendation-card", {
  y: 100,
  opacity: 0,
  duration: 2,
  scrollTrigger: {
    trigger: ".recommendation-card",
    scroller: "body",
    srub: 2,
    start: "top: 85%",
    end: "top 55%"
  }
})

gsap.from(".workout-output", {
  scale: 0.3,
  y: 100,
  opacity: 0,
  duration: 5,
  scrollTrigger: {
    trigger: ".workout-output",
    scroller: "body",
    srub: 2,
    start: "top: 80%",
    end: "top 40%"
  }
})

gsap.to("#page2 h1", {
  opacity: 0,
  duration: 10,
  scrollTrigger: {
    trigger: "#page2 h1",
    scroller: "body",
    scrub: 1,
    start: "top 90%",
    end: "top 35%"
  }
})

gsap.to(".page5 .div", {
  x: 1600,
  rotate: 360,
  opacity: 0,
  duration: 4,
  scrollTrigger: {
    trigger: ".page5 .div",
    scroller: "body",
    scrub: 1,
    start: "top 80%",
    end: "top 35%"
  }
})

gsap.from(".page5", {
  y: 100,
  opacity: 0,
  duration: 2,
  stagger: 1,
  scrollTrigger: {
    trigger: ".page5",
    scroller: "body",
    srub: 2,
    start: "top: 95%",
    end: "top 75%"
  }
})

const div = document.querySelector(".div")
document.getElementById('workoutForm').addEventListener("submit", (e) => {
  e.preventDefault();

  const height = parseFloat(document.getElementById('height').value);
  const weight = parseFloat(document.getElementById('weight').value);
  const experience = document.getElementById('experience').value;
  const location = document.getElementById('location').value;
  const breakStatus = document.getElementById('break').value;
  const gender = document.getElementById('gender').value;

  localStorage.setItem("userHeight", height);
  localStorage.setItem("userWeight", weight);
  localStorage.setItem("userExperience", experience);
  localStorage.setItem("userLocation", location);
  localStorage.setItem("userBreak", breakStatus);
  localStorage.setItem("gender", gender);

  const container = document.getElementById('recommendationContainer');

  const heightInMeters = height / 100;
  const bmi = weight / (heightInMeters * heightInMeters);

  let title = "", message = "", message2 = "", message3 = "";
  const bgColor = "rgba(0, 0, 0, 0.6)";

  if (bmi < 18.5) {
    localStorage.setItem("Goal", "gain")
    title = "Gain healthy weight and build muscle";
    message = "Progressive strength training with emphasis on compound movements";
    message2 = "Caloric surplus with high protein intake"
    message3 = "Strength and muscle building"
  } 

  else if(bmi > 24.9){
    localStorage.setItem("Goal", "loose");
    title = "Lose fat while preserving muscle mass";
    message = "Combined cardio and strength training";
    message2 = "Caloric deficit with high protein intake";
    message3 = "Fat loss and conditioning";
  }

  else if (bmi >= 18.5 && bmi <= 24.9) {
    localStorage.setItem("Goal", "body-recomp")

    if (experience === "beginner") {
      title = "Build foundational strength and improve form";
      message = "Full-body workouts with emphasis on proper form";
      message2 = "Balanced macronutrient intake";
      message3 = "Full body conditioning"
    } 
    
    else {
      title = "Build muscle and improve performance";
      message = "Split routines targeting specific muscle groups";
      message2 = "Clean bulk with high protein intake"
      message3 = "Hypertrophy and strength"
    }
  }
  container.style.display = "block";
  container.innerHTML =
    `<div class="recommend-card" style="background-color: ${bgColor}; padding: 20px; border-radius: 12px; display: block">
      <h1>BMI: ${bmi.toPrecision(4)}</h1>
      <h2>Recommended Goal</h2>
      <p>${title}<p>
      <h3>Training Focus</h3>
      <p>${message}</p>
      <h3>Nutrition Guidance</h3>
      <p>${message2}</p>
      <h3>Recommended Workout Type</h3>
      <p>${message3}</p>
    </div>`;
});

document.getElementById('generateWorkout').addEventListener('click', () => {
  const experience = localStorage.getItem("userExperience");
  const userBreak = localStorage.getItem("userBreak");
  const location = localStorage.getItem("userLocation");
  const gender = localStorage.getItem("gender");
  const goal = localStorage.getItem("Goal");

  console.log("Experience:", experience);
  console.log("Break:", userBreak);
  console.log("Location:", location);
  console.log("Goal:", goal);

  let workoutPlan = "";

  // Check if required data is available
  if (!location || !goal) {
    workoutPlan = `
      <h1>Error</h1>
      <p>Please fill out the form and generate a recommendation first.</p>
    `;
  } 
  else {
    if(experience === "beginner"){
    console.log("Welcome Beginner!");

    if (location === "home" || (location === "home" && (userBreak === "0 - 1" || "1-year"))){
      console.log("Location is home or they have took break from working out");

      if(gender === "male"){
        if (goal === "loose") {
          console.log("Beginners goal is to loose weight at home")
  
          workoutPlan = `
            <h1><strong>Fat Loss - Home</strong></h1>
            <h3>Fat Loss is all about being in calorie deficit. Be consistent with your strength training and focus on your diet. You will soon reach your desired goal.</h3><br>
            <p>
              <b>Push-Ups:</b> 3 sets (Till Failure)<br>
              <b>Bodyweight Squats:</b> 3 sets x 15 reps<br>
              <b>Chair dips:</b> 3 sets (Till Failure)<br>
              <b>Plank:</b> 3 sets (Till Failure)<br>
              <b>Lunges:</b> 3 sets x 15 reps<br>
              <b>Wall push-ups:</b> 3 sets (Till Failure)
            </p><br><br>
            <h3>Being in calorie deficit may cause you be low on energy levels, so opt walking to burn some extra calories than any energy consuming cardio</h3>
          `;
        } 

        else if (goal === "gain") {
          console.log("Beginners goal is to gain weight at home")
          
          workoutPlan = `
            <h1><strong>Gain Muscle - Home</strong></h1>
            <h3>Gaining weight is a slow process. Consume a little more than your maintaince calories. Be patient and be consistence with your diet. You will reach your desired goal soon</h3><br>
            <p>
              <b>Push-Ups:</b> 3 sets (Till Failure)<br>
              <b>Bodyweight Squats:</b> 3 sets x 15 reps<br>
              <b>Chair dips:</b> 3 sets (Till Failure)<br>
              <b>Plank:</b> 3 sets (Till Failure)<br>
              <b>Lunges:</b> 3 sets x 15 reps<br>
              <b>Wall push-ups:</b> 3 sets (Till Failure)
            </p><br><br>
            <h3>Gaining weight doesn't mean that all the weight has to come by fat. Be consistet with your cardio so that u don't gain fat and all that weight gain comes from lean muscle mass</h3>
          `;
        } 

        else if (goal === "body-recomp") {
          console.log("Beginners goal is to maintain weight at home")
          
          workoutPlan = `
            <h1><strong>Gain Muscle and Loose Weight - Home</strong></h1>
            <h3>When you gain muscle and loose body fat at the same time that is called Body Recomposition. Start by being in a little calorie deficit and try to be consistent with your strength training</h3><br>
            <p>
              <b>Push-Ups:</b> 3 sets (Till Failure)<br>
              <b>Bodyweight Squats:</b> 3 sets x 15 reps<br>
              <b>Chair dips:</b> 3 sets (Till Failure)<br>
              <b>Plank:</b> 3 sets (Till Failure)<br>
              <b>Lunges:</b> 3 sets x 15 reps<br>
              <b>Wall push-ups:</b> 3 sets (Till Failure)
            </p><br><br>
            <h3>Progress can be a little slow because you may loose fat but will gain muscle consistently. So you may not be able to track your progress through constent weight checks. But try to click your pictures from same angle every week in same lighting to see the progress</h3>
          `;
        }
      }

     else if(gender === "female"){
        console.log("User is a female");

        if (goal === "loose") {
          console.log("Beginners goal is to loose weight at home")
  
          workoutPlan = `
            <h1><strong>Fat Loss - Home</strong></h1>
            <h3>Fat Loss is all about being in calorie deficit. Be consistent with your strength training and focus on your diet. You will soon reach your desired goal.</h3><br>
            <p>
              <b>Mountain Climbers:</b> 3 sets x 15 reps<br>
              <b>Bodyweight Squats:</b> 3 sets x 15 reps<br>
              <b>Jump Squat:</b> 3 sets x 15 reps<br>
              <b>High Knees:</b> 3 sets (Till Failure)<br>
              <b>Wall Sits:</b> 3 sets x 15 reps<br>
              <b>Wall push-ups:</b> 3 sets x 15 reps
            </p><br><br>
            <h3>Being in calorie deficit may cause you be low on energy levels, so opt walking to burn some extra calories than any energy consuming cardio</h3>
          `;
        } 

        else if (goal === "gain") {
          console.log("Beginners goal is to gain weight at home")
          
          workoutPlan = `
            <h1><strong>Gain Muscle - Home</strong></h1>
            <h3>Gaining weight is a slow process. Consume a little more than your maintaince calories. Be patient and be consistence with your diet. You will reach your desired goal soon</h3><br>
            <p>
              <b>Mountain Climbers:</b> 3 sets x 15 reps<br>
              <b>Bodyweight Squats:</b> 3 sets x 15 reps<br>
              <b>Jump Squat:</b> 3 sets x 15 reps<br>
              <b>High Knees:</b> 3 sets (Till Failure)<br>
              <b>Wall Sits:</b> 3 sets x 15 reps<br>
              <b>Wall push-ups:</b> 3 sets x 15 reps
            </p><br><br>
            <h3>Gaining weight doesn't mean that all the weight has to come by fat. Be consistet with your cardio so that u don't gain fat and all that weight gain comes from lean muscle mass</h3>
          `;
        } 

        else if (goal === "body-recomp") {
          console.log("Beginners goal is to maintain weight at home")
          
          workoutPlan = `
            <h1><strong>Gain Muscle and Loose Weight - Home</strong></h1>
            <h3>When you gain muscle and loose body fat at the same time that is called Body Recomposition. Start by being in a little calorie deficit and try to be consistent with your strength training</h3><br>
            <p>
              <b>Mountain Climbers:</b> 3 sets x 15 reps<br>
              <b>Bodyweight Squats:</b> 3 sets x 15 reps<br>
              <b>Jump Squat:</b> 3 sets x 15 reps<br>
              <b>High Knees:</b> 3 sets (Till Failure)<br>
              <b>Wall Sits:</b> 3 sets x 15 reps<br>
              <b>Wall push-ups:</b> 3 sets x 15 reps
            </p><br><br>
            <h3>Progress can be a little slow because you may loose fat but will gain muscle consistently. So you may not be able to track your progress through constent weight checks. But try to click your pictures from same angle every week in same lighting to see the progress</h3>
          `;
        }
      }
    }

    else if(location === "gym"){
      console.log("Location is GYM")

      if (goal === "loose") {
        console.log("Beginners goal is to loose weight at gym")
        
        workoutPlan = `
          <h2><strong>Fat Loss - GYM</strong></h2>
          <h3>Fat Loss is all about being in calorie deficit. Be consistent with your strength training and focus on your diet. You will soon reach your desired goal.</h3><br>
          <h3>Start with Full Body Workout for 1 week</h3><br>
          <h3>Priorities machine over free weights for extra stability</h3><br>
          <p>
            <b>Incline Dumbell Chest Press:</b> 3 sets (Till Failure)<br>
            <b>Bodyweight Squats:</b> 3 sets x 15 reps<br>
            <b>Bicep Curl:</b> 3 sets (Till Failure)<br>
            <b>Tricep Extensions:</b> 3 sets (Till Failure)<br>
            <b>Machine Shoulder Press:</b> 3 sets (Till Failure)
          </p><br>

          <h3>Being in calorie deficit may cause you be low on energy levels, so opt walking to burn some extra calories than any energy consuming cardio</h3><br><br>

          <h2><strong>After Week 1, Shift to 1 Muscle Per Day</strong></h2><br>
          <p class = ""para><b>Chest Day</b></p>
          <p><b>Incline Dumbell Chest Press:</b> 3 sets (Till Failure)<br>
          <b>Machine Fly:</b> 3 sets (Till Failure)<br><br>

          <p class = "para"><b>Back Day</b></p>
          <p><b>1 Horizontal Pull:</b> 3 sets (Till Failure)<br>
          <b>1 Vertical Pull:</b> 3 sets (Till Failure)<br><br>

          <p class = "para"><b>Shoulder Day</b></p>
          <p><b>Overhead Press:</b> 2 sets (Till Failure)<br>
          <b>Lateral Raises:</b> 2 sets (Till Failure)<br>
          <b>Rear Delt Fly:</b> 2 sets (Till Failure)<br><br>

          <p class = "para"><b>Bicep Day</b></p>
          <p><b>Preacher Curl:</b> 3 sets (Till Failure)<br>
          <b>Hammer Curl:</b> 3 sets (Till Failure)<br><br>

          <p class = "para"><b>Tricep Day</b></p>
          <b>Tricep Extension:</b> 3 sets (Till Failure)<br>
          <b>Overhead Tricep Extension:</b> 3 sets (Till Failure)<br><br>

          <p class = "para"><b>Leg Day</b></p>
          <b>Leg Extensions:</b> 2 sets (Till Failure)<br>
          <b>Leg Curl:</b> 2 sets (Till Failure)<br>
          <b>Weighted Squats / weighted Lunges:</b> 2 sets (Till Failure)<br>
          </p>
          <h3>You can increase volume once you get comfortable and consistent with your training.</h3>
        `;
      } 

      else if (goal === "gain") {
        console.log("Beginners goal is to gain weight at gym")
        
        workoutPlan = `
          <h1><strong>Gain Muscle - GYM</strong></h1>
          <h3>Gaining weight is a slow process. Consume a little more than your maintaince calories. Be patient and be consistence with your diet. You will reach your desired goal soon</h3><br>

          <h3>Start with Full Body Workout for 1 week</h3><br>
          <h3>Priorities machine over free weights for extra stability</h3><br>
          <p>
            <b>Incline Dumbell Chest Press:</b> 3 sets (Till Failure)<br>
            <b>Bodyweight Squats:</b> 3 sets x 15 reps<br>
            <b>Bicep Curl:</b> 3 sets (Till Failure)<br>
            <b>Tricep Extensions:</b> 3 sets (Till Failure)<br>
            <b>Machine Shoulder Press:</b> 3 sets (Till Failure)
          </p><br>

         <h3>Gaining weight doesn't mean that all the weight has to come by fat. Be consistet with your cardio so that you don't gain fat and all that weight gain comes from lean muscle mass</h3>

          <h2><strong>After Week 1, Shift to 1 Muscle Per Day</strong></h2><br>
          <p class = ""para><b>Chest Day</b></p>
          <p><b>Incline Dumbell Chest Press:</b> 3 sets (Till Failure)<br>
          <b>Machine Fly:</b> 3 sets (Till Failure)<br><br>

          <p class = "para"><b>Back Day</b></p>
          <p><b>1 Horizontal Pull:</b> 3 sets (Till Failure)<br>
          <b>1 Vertical Pull:</b> 3 sets (Till Failure)<br><br>

          <p class = "para"><b>Shoulder Day</b></p>
          <p><b>Overhead Press:</b> 2 sets (Till Failure)<br>
          <b>Lateral Raises:</b> 2 sets (Till Failure)<br>
          <b>Rear Delt Fly:</b> 2 sets (Till Failure)<br><br>

          <p class = "para"><b>Bicep Day</b></p>
          <p><b>Preacher Curl:</b> 3 sets (Till Failure)<br>
          <b>Hammer Curl:</b> 3 sets (Till Failure)<br><br>

          <p class = "para"><b>Tricep Day</b></p>
          <b>Tricep Extension:</b> 3 sets (Till Failure)<br>
          <b>Overhead Tricep Extension:</b> 3 sets (Till Failure)<br><br>

          <p class = "para"><b>Leg Day</b></p>
          <b>Leg Extensions:</b> 2 sets (Till Failure)<br>
          <b>Leg Curl:</b> 2 sets (Till Failure)<br>
          <b>Weighted Squats / weighted Lunges:</b> 2 sets (Till Failure)<br>
          </p>
          <h3>You can increase volume once you get comfortable and consistent with your training.</h3>
        `;
      } 

      else if (goal === "body-recomp") {
        console.log("Beginners goal is to maintain weight at gym")
        
        workoutPlan = `
          <h1><strong>Gain Muscle and Loose Weight - GYM</strong></h1>
          <h3>When you gain muscle and loose body fat at the same time that is called Body Recomposition. Start by being in a little calorie deficit and try to be consistent with your strength training</h3><br>
        
           <h3>Start with Full Body Workout for 1 week</h3><br>
          <h3>Priorities machine over free weights for extra stability</h3><br>
          <p>
            <b>Incline Dumbell Chest Press:</b> 3 sets (Till Failure)<br>
            <b>Bodyweight Squats:</b> 3 sets x 15 reps<br>
            <b>Bicep Curl:</b> 3 sets (Till Failure)<br>
            <b>Tricep Extensions:</b> 3 sets (Till Failure)<br>
            <b>Machine Shoulder Press:</b> 3 sets (Till Failure)
          </p><br>

          <h3>Progress can be a little slow because you may loose fat but will gain muscle consistently. So you may not be able to track your progress through constent weight checks. But try to click your pictures from same angle every week in same lighting to see the progress</h3>

          <h2><strong>After Week 1, Shift to 1 Muscle Per Day</strong></h2><br>
          <p class = ""para><b>Chest Day</b></p>
          <p><b>Incline Dumbell Chest Press:</b> 3 sets (Till Failure)<br>
          <b>Machine Fly:</b> 3 sets (Till Failure)<br><br>

          <p class = "para"><b>Back Day</b></p>
          <p><b>1 Horizontal Pull:</b> 3 sets (Till Failure)<br>
          <b>1 Vertical Pull:</b> 3 sets (Till Failure)<br><br>

          <p class = "para"><b>Shoulder Day</b></p>
          <p><b>Overhead Press:</b> 2 sets (Till Failure)<br>
          <b>Lateral Raises:</b> 2 sets (Till Failure)<br>
          <b>Rear Delt Fly:</b> 2 sets (Till Failure)<br><br>

          <p class = "para"><b>Bicep Day</b></p>
          <p><b>Preacher Curl:</b> 3 sets (Till Failure)<br>
          <b>Hammer Curl:</b> 3 sets (Till Failure)<br><br>

          <p class = "para"><b>Tricep Day</b></p>
          <b>Tricep Extension:</b> 3 sets (Till Failure)<br>
          <b>Overhead Tricep Extension:</b> 3 sets (Till Failure)<br><br>

          <p class = "para"><b>Leg Day</b></p>
          <b>Leg Extensions:</b> 2 sets (Till Failure)<br>
          <b>Leg Curl:</b> 2 sets (Till Failure)<br>
          <b>Weighted Squats / weighted Lunges:</b> 2 sets (Till Failure)<br>
          </p>
          <h3>You can increase volume once you get comfortable and consistent with your training.</h3>
        `;
      }
    }
    }

    else if(experience === "intermediate" || experience === "pro"){
      console.log("Welcome Experts!")
  
      if (location === "home") {
        console.log("Location is home")
  
        if (goal === "loose") {
          console.log("Expert goal is to loose weight at home")
  
          workoutPlan = `
          <h1><strong>Fat Loss - Home</strong></h1>
        <h3>Fat Loss is all about being in calorie deficit. Be consistent with your strength training and focus on your diet. You will soon reach your desired goal. 
        </h3><br>
        <h3>You have been training for a while now. Let's get you some hard workout</h3><br>
        <p>
          <b>Push-Ups:</b> 4 sets (Till Failure)<br>
              <b>Bodyweight Squats:</b> 3 sets x 25 reps<br>
              <b>Chair dips:</b> 3 sets (Till Failure)<br>
              <b>Plank:</b> 3 sets (Till Failure)<br>
              <b>Lunges:</b> 3 sets x 25 reps<br>
              <b>Wall push-ups:</b> 4 sets (Till Failure)
              <b>Glute bridges:</b> 3 sets x 25 reps<br>
            </p><br><br>
        <h3>If you have resistance bands with you, try using them for tricep extensions, bicep curls and if you have access to pull-up bar you can add pull-ups to your routine.</h3><br>
        <h3>Being in calorie deficit may cause you be low on energy levels, so opt walking to burn some extra calories than any energy consuming cardio</h3>
      `;
        } 
  
        else if (goal === "gain") {
          console.log("Expert goal is to maintain weight at home")
          
          workoutPlan = `
          <h1><strong>Gain Muscle - Home</strong></h1>
        <h3>Gaining weight is a slow process. Consume a little more than your maintaince calories. Be patient and be consistence with your diet. You will reach your desired goal soon</h3><br>
        <h3>You have been training for a while now. Let's get you some hard workout</h3><br>
        <p>
          <b>Push-Ups:</b> 4 sets (Till Failure)<br>
              <b>Bodyweight Squats:</b> 3 sets x 25 reps<br>
              <b>Chair dips:</b> 3 sets (Till Failure)<br>
              <b>Plank:</b> 3 sets (Till Failure)<br>
              <b>Lunges:</b> 3 sets x 25 reps<br>
              <b>Wall push-ups:</b> 4 sets (Till Failure)
              <b>Glute bridges:</b> 3 sets x 25 reps<br>
            </p><br><br>
        <h3>If you have resistance bands with you, try using them for tricep extensions, bicep curls and if you have access to pull-up bar you can add pull-ups to your routine.</h3><br>
        <h3>Being in calorie deficit may cause you be low on energy levels, so opt walking to burn some extra calories than any energy consuming cardio</h3>
      `;
        } 
        
        else if (goal === "body-recomp") {
          console.log("Expert goal is to maintain weight at home")
          
          workoutPlan = `
            <h1><strong>Gain Muscle and Loose Weight - Home</strong></h1>
        <h3>When you gain muscle and loose body fat at the same time that is called Body Recomposition. Start by being in a little calorie deficit and try to be consistent with your strength training</h3><br>
        <h3>You have been training for a while now. Let's get you some hard workout</h3><br>
        <p>
         <b>Push-Ups:</b> 4 sets (Till Failure)<br>
              <b>Bodyweight Squats:</b> 3 sets x 25 reps<br>
              <b>Chair dips:</b> 3 sets (Till Failure)<br>
              <b>Plank:</b> 3 sets (Till Failure)<br>
              <b>Lunges:</b> 3 sets x 25 reps<br>
              <b>Wall push-ups:</b> 4 sets (Till Failure)
              <b>Glute bridges:</b> 3 sets x 25 reps<br>
            </p><br><br>
        <h3>If you have resistance bands with you, try using them for tricep extensions, bicep curls and if you have access to pull-up bar you can add pull-ups to your routine.</h3><br>
        <h3>Being in calorie deficit may cause you be low on energy levels, so opt walking to burn some extra calories than any energy consuming cardio</h3>
      `;
        }
      } 
      
      else if (location === "gym") {
        console.log("Location is GYM")
  
        if (goal === "loose") {
          console.log("Expert goal is to loose weight at gym")
          
          workoutPlan = `
          <h1><strong>Fat Loss - GYM</strong></h1>
          <h3>Fat Loss is all about being in calorie deficit. Be consistent with your strength training and focus on your diet. You will soon reach your desired goal. 
          </h3><br>
          <h3>You have been training for a while now. Let's get you some hard workout. Start wih 4 Days Split with less volume because of which you will be able to recovery faster and can workout almost everyday</h3><br>
          <p class = "para"Chest and Shoulders</p>
            <p><b>Incline Dumbell Chest Press / Incline Smith Machine Press:</b> 2 sets (Till Failure)<br>
            <b>Over Head Press:</b> 2 sets (Till Failure)<br>
            <b>Cable Fly:</b> 2 sets (Till Failure)<br>
            <b>Lateral Raises:</b> 2 sets (Till Failure)<br>
          </p><br>
    
          <p class = "para">- Back and Rear Delts</p>
            <p><b>1 Horizontal Pull:</b> 3 sets (Till Failure)<br>
            <b>1 Vertical Pull:</b> 3 sets (Till Failure)<br>
            <b>Rear Delt Fly:</b> 3 sets (Till Failure)<br>
          </p><br>
    
          <p class = "para">- Bicep and Tricep</p>
            <p><b>Tricep Extensions:</b> 2 sets (Till Failure)<br>
            <b>Preacher Curl:</b> 2 sets (Till Failure)<br>
            <b>Over Head Tricep Extensions:</b> 2 sets (Till Failure)<br>
            <b>Hammer Curl:</b> 2 sets (Till Failure)<br>
          </p><br>
    
          <p class = "para">- Legs</p>
            <p><b>Leg Extensions:</b> 2 sets (Till Failure)<br>
            <b>Leg Curl:</b> 2 sets (Till Failure)<br>
            <b>Weighted Squats / weighted Lunges:</b> 2 sets (Till Failure)
            <br>
            <b>Calve Raises:</b> 3 sets (Till Failure)<br>
          </p><br>
        `;
        } 
        
        else if (goal === "gain") {
          console.log("Expert goal is to gain weight at gym")
          
          workoutPlan = `
          <h1><strong>Gain Muscle - GYM</strong></h1>
        <h3>Gaining weight is a slow process. Consume a little more than your maintaince calories. Be patient and be consistence with your diet. You will reach your desired goal soon</h3><br>
        <h3>You have been training for a while now. Let's get you some hard workout. Start wih 4 Days Split with less volume because of which you will be able to recovery faster and can workout almost everyday</h3><br>
          <p class = "para">- Chest and Shoulders</p>
            <p><b>Incline Dumbell Chest Press / Incline Smith Machine Press:</b> 2 sets (Till Failure)<br>
            <b>Over Head Press:</b> 2 sets (Till Failure)<br>
            <b>Cable Fly:</b> 2 sets (Till Failure)<br>
            <b>Lateral Raises:</b> 2 sets (Till Failure)<br>
          </p><br>
    
          <p class = "para">- Back and Rear Delts</p>
            <p><b>1 Horizontal Pull:</b> 3 sets (Till Failure)<br>
            <b>1 Vertical Pull:</b> 3 sets (Till Failure)<br>
            <b>Rear Delt Fly:</b> 3 sets (Till Failure)<br>
          </p><br>
    
          <p class = "para">- Bicep and Tricep</p>
            <p><b>Tricep Extensions:</b> 2 sets (Till Failure)<br>
            <b>Preacher Curl:</b> 2 sets (Till Failure)<br>
            <b>Over Head Tricep Extensions:</b> 2 sets (Till Failure)<br>
            <b>Hammer Curl:</b> 2 sets (Till Failure)<br>
          </p><br>
    
          <p class = "para">- Legs</p>
            <p><b>Leg Extensions:</b> 2 sets (Till Failure)<br>
            <b>Leg Curl:</b> 2 sets (Till Failure)<br>
            <b>Weighted Squats / weighted Lunges:</b> 2 sets (Till Failure)
            <br>
            <b>Calve Raises:</b> 3 sets (Till Failure)<br>
          </p><br>
        `;
        } 
        
        
  
        else if (goal === "body-recomp") {
          console.log("Expert goal is to maintain weight at gym")
          
          workoutPlan = `
          <h1><strong>Gain Muscle and Loose Weight - GYM</strong></h1>
        <h3>When you gain muscle and loose body fat at the same time that is called Body Recomposition. Start by being in a little calorie deficit and try to be consistent with your strength training</h3><br>
        <h3>You have been training for a while now. Let's get you some hard workout. Start wih 4 Days Split with less volume because of which you will be able to recovery faster and can workout almost everyday</h3><br>
  
          <p class = "para">- Chest and Shoulders</p>
            <p><b>Incline Dumbell Chest Press / Incline Smith Machine Press:</b> 2 sets (Till Failure)<br>
            <b>Over Head Press:</b> 2 sets (Till Failure)<br>
            <b>Cable Fly:</b> 2 sets (Till Failure)<br>
            <b>Lateral Raises:</b> 2 sets (Till Failure)<br>
          </p><br>
    
          <p class = "para">- Back and Rear Delts</p>
            <p><b>1 Horizontal Pull:</b> 3 sets (Till Failure)<br>
            <b>1 Vertical Pull:</b> 3 sets (Till Failure)<br>
            <b>Rear Delt Fly:</b> 3 sets (Till Failure)<br>
          </p><br>
    
          <p class = "para">- Bicep and Tricep</p>
            <p><b>Tricep Extensions:</b> 2 sets (Till Failure)<br>
            <b>Preacher Curl:</b> 2 sets (Till Failure)<br>
            <b>Over Head Tricep Extensions:</b> 2 sets (Till Failure)<br>
            <b>Hammer Curl:</b> 2 sets (Till Failure)<br>
          </p><br>
    
          <p class = "para">- Legs</p>
            <p><b>Leg Extensions:</b> 2 sets (Till Failure)<br>
            <b>Leg Curl:</b> 2 sets (Till Failure)<br>
            <b>Weighted Squats / weighted Lunges:</b> 2 sets (Till Failure)
            <br>
            <b>Calve Raises:</b> 3 sets (Till Failure)<br>
          </p><br>
        `;
        }
     }
    } 
  
      else {
        console.log("conditions did not match")
        workoutPlan = `
          <h1>Custom Workout</h1>
          <p>We're working on your perfect plan. Check back soon!</p>
        `;
      }
    }
    const resultDiv = document.getElementById('workoutResult');
    resultDiv.innerHTML = workoutPlan;
    resultDiv.style.display = "block";
  })
  

