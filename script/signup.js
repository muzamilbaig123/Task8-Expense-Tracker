let userName = document.querySelector("#signup-username");
let userPass = document.querySelector("#signup-password");
let signBtn = document.querySelector("#signup-btn");
let signErr = document.querySelector("#signup-error");
let signSuccess = document.querySelector("#signup-success");
let hiddTxt = document.querySelectorAll(".hidden")[0];

signBtn.addEventListener("click", () => {
  let uName = userName.value;
  let uPass = userPass.value;

  if (uName === "" || uPass === "") {
    hiddTxt.innerHTML = "Please Enter All Fields";
    return signErr.classList.remove("hidden");
  }

  let registerUser = localStorage.getItem("users");

  let user = registerUser ? JSON.parse(registerUser) : [];

  let userFind = user.find((person) => {
    return person.name === uName && person.password === uPass;
  });

  if (userFind) {
    signErr.classList.remove("hidden");
  } else if (!userFind) {
    user.push({ name: uName, password: uPass });

    localStorage.setItem("users", JSON.stringify(user));

    signSuccess.classList.remove("hidden");
    setTimeout(() => {
      window.location.href = "login.html";
    }, 1000);
  }
});