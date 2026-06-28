let userName = document.querySelector("#login-username");
let userPass = document.querySelector("#login-password");
let loginBtn = document.querySelector("#login-btn");
let loginErr = document.querySelector("#login-error");

loginBtn.addEventListener("click", () => {
  let uName = userName.value;
  let uPass = userPass.value;

  if (uName === "" || uPass === "") {
    return loginErr.classList.remove("hidden");
  }

  let registerUser = localStorage.getItem("users");

  if (!registerUser) {
    window.location.href = "signup.html";
    return;
  }

  let users = JSON.parse(registerUser);

  let userFind = users.find((user) => {
    return user.name === uName && user.password === uPass;
  });

  if (userFind) {
    localStorage.setItem("loggedInUser", JSON.stringify(userFind));
    window.location.href = "index.html";
  } else {
    loginErr.classList.remove("hidden");
  }
});