// const form = document.getElementById("authForm");
// const nameInput = document.getElementById("name");
// const emailInput = document.getElementById("email");
// const passwordInput = document.getElementById("password");
// const message = document.getElementById("message");
// const formTitle = document.getElementById("formTitle");
// const formText = document.getElementById("formText");
// const submitButton = document.getElementById("submitButton");
// const switchMode = document.getElementById("switchMode");
// const switchText = document.getElementById("switchText");
// const nameLabel = document.getElementById("nameLabel");

// let isRegistering = false;

// function updateForm() {
//   nameInput.style.display = isRegistering ? "block" : "none";
//   nameLabel.style.display = isRegistering ? "block" : "none";

//   formTitle.textContent = isRegistering
//     ? "Create your account"
//     : "Welcome back";
//   formText.textContent = isRegistering
//     ? "Join StayNest and find your next home."
//     : "Log in to manage your stays and bookings.";

//   submitButton.textContent = isRegistering ? "Create account" : "Log in";
//   switchText.textContent = isRegistering
//     ? "Already have an account?"
//     : "New to StayNest?";

//   switchMode.textContent = isRegistering ? "Log in" : "Create an account";
//   message.textContent = "";
// }

// switchMode.addEventListener("click", () => {
//   isRegistering = !isRegistering;
//   updateForm();
// });

// form.addEventListener("submit", (event) => {
//   event.preventDefault();

//   const email = emailInput.value.trim().toLowerCase();
//   const password = passwordInput.value;
//   const name = nameInput.value.trim();

//   const savedUser = JSON.parse(localStorage.getItem("staynestUser"));

//   if (isRegistering) {
//     if (!name) {
//       message.textContent = "Please enter your name.";
//       return;
//     }

//     localStorage.setItem(
//       "staynestUser",
//       JSON.stringify({ name, email, password }),
//     );

//     message.textContent = "Account created. You can now log in.";
//     isRegistering = false;
//     updateForm();
//     emailInput.value = email;
//     return;
//   }

//   if (
//     !savedUser ||
//     savedUser.email !== email ||
//     savedUser.password !== password
//   ) {
//     message.textContent =
//       "Incorrect email or password. Create an account first.";
//     return;
//   }

//   localStorage.setItem(
//     "staynestLoggedInUser",
//     JSON.stringify({
//       name: savedUser.name,
//       email: savedUser.email,
//     }),
//   );

//   message.textContent = "Login successful. Redirecting...";

//   setTimeout(() => {
//     window.location.href = "index.html";
//   }, 1000);
// });

// updateForm();




























































































