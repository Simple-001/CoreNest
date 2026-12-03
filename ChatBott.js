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

const container = document.getElementById('chat-box')

addMessage = (sender, ques_ans) => {
  container.innerHTML += `<p><b style = "color: #ff3c00;">${sender}:</b> ${ques_ans}</p>`;
  container.scrollTop = container.scrollHeight;
}

sendMessage = () => {
  const userInput = document.getElementById('user-input')
  const message = userInput.value.trim();
  if(message === ""){
    return;
  }

addMessage("You", message);
  const botResponse = generateBotReply(message);
  setTimeout(() => addMessage("CoreNest Bot", botResponse), 1000);

  userInput.value = "";
}

generateBotReply = (message) => {
  const msg = message.toLowerCase();

  if (msg.includes("chest")) {
    return "For chest, go for Incline Dumbbell Press, Flat Bench Press, and Cable Flys for maximum activation.";
  }

  if (msg.includes("back")) {
    return "Back workouts? Try Lat Pulldown, Bent Over Rows, and Pull-Ups. Add Deadlifts for overall thickness!";
  }

  if (msg.includes("legs")) {
    return "Squats, Leg Press, Lunges, Leg Curls & Calf Raises are solid. Train legs twice a week for better gains!";
  }

  if (msg.includes("biceps")) {
    return "EZ Bar Curl, Dumbbell Curls, and Preacher Curls are great. Focus on controlled reps!";
  }

  if (msg.includes("triceps")) {
    return "Pushdowns, Skull Crushers, and Close-Grip Bench Press will blow up your triceps!";
  }

  if (msg.includes("shoulder")) {
    return "Hit all 3 heads: Military Press, Lateral Raises, and Rear Delt Flys or Face Pulls!";
  }

  if (msg.includes("abs")) {
    return "Abs are made in the kitchen! Add Planks, Hanging Leg Raises & Cable Crunches to your workouts.";
  }

  if (msg.includes("forearm")) {
    return "Wrist Curls, Reverse Curls, and Farmer Walks help with forearm size and grip strength.";
  }

  if (msg.includes("calves") || msg.includes("calf")) {
    return "Seated and Standing Calf Raises are golden. High reps and frequency are key!";
  }

  if (msg.includes("fat loss") || msg.includes("cutting") || msg.includes("lose weight") || msg.includes("shred")) {
    return "Be in a calorie deficit, add cardio (HIIT or LISS), and track your macros. Stay consistent!";
  }

  if (msg.includes("gain weight") || msg.includes("bulk")) {
    return "Eat in a calorie surplus. Focus on protein intake and progressive overload in workouts.";
  }

  if (msg.includes("cardio")) {
    return "Mix steady-state (LISS) and HIIT cardio for heart health and fat loss!";
  }

  if (msg.includes("warm up") || msg.includes("stretch")) {
    return "Warm-up ideas: Jump rope, light cardio, or dynamic stretches like arm circles and leg swings.";
  }

  if (msg.includes("sore") || msg.includes("muscle pain")) {
    return "Muscle soreness is normal! Rest, hydrate, foam roll, and don't skip protein after workouts.";
  }

  if (msg.includes("sleep")) {
    return "Sleep 7–9 hours daily. It's crucial for recovery, muscle growth, and hormonal balance.";
  }

  if (msg.includes("protein")) {
    return "Aim for 0.8 to 1g protein per pound of body weight. Eggs, chicken, tofu, and whey protein are great sources!";
  }

  if (msg.includes("supplements")) {
    return "Basic supplements: Whey Protein, Creatine Monohydrate, Multivitamin, and Omega-3s.";
  }

  if (msg.includes("creatine")) {
    return "Creatine helps with strength & size. 5g daily is safe and effective — no loading needed!";
  }

  if (msg.includes("water") || msg.includes("hydration")) {
    return "Hydration = energy & better workouts. Aim for at least 2–3 liters of water a day!";
  }

  if (msg.includes("home workout") || msg.includes("no equipment")) {
    return "No gym? No problem! Try Pushups, Squats, Planks, Dips, and Glute Bridges!";
  }

  if (msg.includes("equipment")) {
    return "Basic gear like resistance bands, dumbbells, or a pull-up bar can level up your home workouts!";
  }

  if (msg.includes("motivation")) {
    return "Discipline > motivation. Set small goals, track progress, and remember your 'why'. You've got this!";
  }

  if (msg.includes("beginner")) {
    return "Start with full-body workouts 3x/week. Focus on form and consistency over heavy weights.";
  }

  if (msg.includes("split") || msg.includes("routine")) {
    return "Push-Pull-Legs (PPL), Upper-Lower, or Full Body routines are great for all levels!";
  }

  if (msg.includes("overtraining") || msg.includes("too much workout")) {
    return "Recovery is key! If you're tired, moody, or not progressing — you may need more rest.";
  }

  if (msg.includes("cheat meal")) {
    return "One cheat meal a week won't ruin progress. Just get back on track right after!";
  }

  if (msg.includes("gym fear") || msg.includes("shy")) {
    return "Everyone starts somewhere. Focus on yourself, wear headphones, and follow your plan!";
  }

  if (msg.includes("thank you") || msg.includes("thanks")) {
    return "You're welcome! Let me know if you have more questions 💪";
  }

  if (msg.includes("hi") || msg.includes("hello") || msg.includes("hey")) {
    return "Hey there! I’m CoreNest Bot. Ask me anything about workouts, training, or nutrition!";
  }

  if(msg.includes("low energy during fat loss") || msg.includes("low energy during fatloss") || msg.includes("low energy during cutting") || msg.includes("low energy during cut") || msg.includes("low energy while fatloss") || msg.includes("low energy while fat loss") || msg.includes("low energy while cutting") || msg.includes("low energy while cut") || msg.includes("low energy while being in calorie deficit")){
    return "It's common to feel this way because your body is not used to consuming these low calories. But your body will surely adjust with time when you will lose weight and you maintainance calories will come down eventually"
  }

  if(msg.includes("vein")){
    return "Veins entirly depends on how low your body fat % is. Try being in calorie deficit and get to a lower body fat percentage"
  }

  if(msg.includes("pain") || msg.includes("experience pain") || msg.includes("shoulder pain") || msg.includes("pains")){
    return "Everyone is not comfortable with every exercise and some might face trouble and may get join pains due to some movements. Try changing the movement or shifting to machines rather tha free weights for better stability"
  }

  if(msg.includes("hairloss") || msg.includes("hair-loss") || msg.includes("hair fall") || msg.includes("creatine")){
    return "Creatine is the most researched supplement in the whole world. It is clinically proven to help you build lean muscle mass and helps to gain strength without having any side effects on the body."
  }

  if (msg.includes("diet")){
    return "A balanced diet with protein, healthy fats, and complex carbs works best!. Don't be afraid to consume fats as long as they are coming from a good source of fats. Try eating about 0.8-1 gram protein per lbs of your body weight. For more information check out our Nutrition Tips Center"
 }

  return "Hmm... I’m still learning that! Try asking about exercises, diet, or workout plans.";
}
