console.log("we are live");

// hamburger menu toggle
const toggleMenu = () => {
  const navMenu = document.querySelector(".menu");

  navMenu.classList.toggle("active");

  console.log("we have been clicked");

  console.log(navMenu);
};

// Sign up page input
const regNameEle = document.getElementById("regName");
const regEmailEle = document.getElementById("regEmail");
const regPasswordEle = document.getElementById("regPassword");
const regAgeEle = document.getElementById("regAge");
const signUpBtnEle = document.getElementById("signUp");

// login page input
const emailEle = document.querySelector(".email");
const passwordEle = document.querySelector(".password");
const ageEle = document.querySelector(".age");
const submitBtnEle = document.querySelector(".registerBtn");

if (signUpBtnEle != null) {
  signUpBtnEle.addEventListener("click", (e) => {
    e.preventDefault();

    const regName = regNameEle.value;
    const regEmail = regEmailEle.value;
    const regPassword = regPasswordEle.value;
    const regAge = parseInt(regAgeEle.value);

    sessionStorage.setItem("name", regName);
    sessionStorage.setItem("email", regEmail);
    sessionStorage.setItem("password", regPassword);
    sessionStorage.setItem("age", regAge);

    location.assign("./index.html");
  });
}

if (submitBtnEle != null) {
  submitBtnEle.addEventListener("click", (event) => {
    event.preventDefault();

    const email = emailEle.value;
    const password = passwordEle.value;
    
    const emailSession = sessionStorage.getItem("email");
    const passSession = sessionStorage.getItem("password");

    if (email == emailSession && password == passSession && age == ageSession) {
      location.assign("./cbt.html");
    } else {
      alert("incorrect input");
    }
  });
}
