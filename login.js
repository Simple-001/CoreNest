const displayMsg = document.getElementById('signInMessage');
const submit = document.getElementById('submit');

submit.addEventListener("click", (e) => {
  e.preventDefault();

  const mail = document.getElementById('mail').value;
  const pass = document.getElementById('pass').value;

  const email = localStorage.getItem("mail");
  const password = localStorage.getItem("pass");

  if (!email) {
    displayMsg.innerHTML = "You don't have an existing account. Please Register";
    displayMsg.style.display = "block";
    return; 
  }

  if (email !== mail || password.trim().toLowerCase() !== pass.trim().toLowerCase()) {
    displayMsg.style.display = "block";
    displayMsg.innerHTML = "Invalid Email or Password";
    return;
  }

  // Successful login
  if (email === mail && password.trim().toLowerCase() === pass.trim().toLowerCase()) {
    setTimeout(() => {
      displayMsg.style.display = "block";
      displayMsg.innerHTML = "Logged In Successfully";
      window.location.href = 'index.html'
    }, 2000);
  }
});
