const form = document.getElementById("signupForm");
const message = document.getElementById("formMessage");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  let error = "";

  if (!name) {
    error = "Please enter your name.";
  } else if (!emailPattern.test(email)) {
    error = "Please enter a valid email address.";
  } else if (password.length < 8) {
    error = "Password must be at least 8 characters long.";
  }

  if (error) {
    message.textContent = error;
    message.className = "form-message error";
    return;
  }

  message.textContent = "Signup successful.";
  message.className = "form-message success";
  form.reset();
});
