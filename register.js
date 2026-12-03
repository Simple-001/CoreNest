const gmail = localStorage.getItem("mail");

  const submit = document.getElementById('submit')
  const passcorrect = document.getElementById('pass-corrector')

  submit.addEventListener("click", (e) => {
    e.preventDefault()

    const password = document.getElementById('pass').value;
    const confirmpass  = document.getElementById('confirmpass').value
    const mail = document.getElementById('mail').value;
    const userName = document.getElementById('name').value;

    if(gmail === mail){
      passcorrect.style.display = 'block';
      passcorrect.style.color = 'white';
      passcorrect.innerHTML = "⛔ This Mail already exists"
      return;
    }
    if (password.length < 6) {
      passcorrect.style.display = 'block';
      passcorrect.style.color = 'white';
      passcorrect.innerText = "Password must be at least 6 characters.";
      return;
    }

    if(password.trim().toLowerCase() === confirmpass.trim().toLowerCase()){
      localStorage.setItem("mail", mail);
      localStorage.setItem("pass", password);
      localStorage.setItem("name", userName);
      window.location.href = 'login.html'
    }

    else{
      passcorrect.style.display = 'block';
      passcorrect.style.color = 'white';
      passcorrect.innerText = "⛔ Password didn't matched";
    }
  })

  document.getElementById("registerForm").addEventListener("submit", function(e) {
    e.preventDefault();
    // Dummy registration logic – replace with real backend/API later
    alert("Registration successful!");
    window.location.href = "login.html";
  });