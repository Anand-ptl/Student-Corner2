let registerUser = document.querySelector("#registerUser");
let inputBox = document.querySelector(".inputBox");
let emial = document.querySelector(".emialVerify");
let passCheck = document.querySelector(".passCheck");
let passCheck2 = document.querySelector(".passCheck2");
let mailCheck = document.querySelector("#mailCheck");
let passwordIcon = document.querySelector("#password-icon");
let chnageMsg = document.querySelector("#done");

let p = document.querySelector("p");
passCheck.style.display = "none";
passCheck2.style.display = "none";
p.style.display = "none";

let showMsg = () => {
  chnageMsg.innerText = "Password Chnaged";
  chnageMsg.style.color = "green";
};

let goBack = () => {
  location.href = "index.html";
};

let verifyMail = () => {
  let emialVal = emial.value;
  if (emialVal === "") {
    alert("Enter Email");
  } else {
    if (emialVal === localStorage.getItem("EmailID")) {
      passCheck.style.display = "flex";
      passCheck2.style.display = "flex";
      mailCheck.style.display = "none";
      passwordIcon.style.display = "none";
      // p.innerText = "Email found";
      // p.style.color = "green";
      passwordIcon.style.display = "block";
      p.style.display = "none";
    } else {
      passCheck.style.display = "none";
      passCheck2.style.display = "none";
      p.style.display = "block";
      p.innerText = "Email Not found";

      // passwordIcon.style.display = "none";
    }
  }
};
let checkMail = () => {
  verifyMail();
};
mailCheck.addEventListener("click", checkMail);

let getPass = () => {
  let pass = passCheck.value;
  let conform = passCheck2.value;
  if (pass === conform) {
    return pass;
  } else {
    alert("Password Not Matching");
    return localStorage.getItem("Password");
    // goBack();
  }
};

let getValue = (obj) => {
  // let emialVal = emial.value;
  // localStorage.setItem("EmailID", emialVal);
  let passVal = getPass();
  localStorage.setItem("Password", passVal);
  showMsg();
  setTimeout(() => {
    goBack();
  }, 1500);
  // goBack();
};

registerUser.addEventListener("click", getValue);

let keyFn = (e) => {
  if (e.key === "ArrowUp") {
    emial.focus();
  }
  if (e.key === "ArrowDown") {
    passCheck2.focus();
  }
};
passCheck.addEventListener("keydown", keyFn);

let shiftFocus = (e) => {
  if (e.key === "ArrowDown") {
    passCheck.focus();
  }
  if (e.key === "Enter") {
    checkMail();
  }
};
emial.addEventListener("keydown", shiftFocus);

let focus = (e) => {
  if (e.key === "ArrowUp") {
    passCheck.focus();
  }
  if (e.key === "Enter") {
    getValue();
    showMsg();

    setTimeout(() => {
      goBack();
    }, 1500);
  }
};
passCheck2.addEventListener("keydown", focus);

const clear = () => {
  localStorage.clear();
};
// clear();
let showPass = () => {
  if (passCheck.type === "password" || passCheck2.type === "password") {
    passCheck.type = "text";
    passCheck.focus();
    passCheck2.type = "text";
    passCheck2.focus();
    passwordIcon.innerText = "Hide";
  } else {
    passCheck.type = "password";
    passCheck.focus();
    passCheck2.type = "password";
    passCheck2.focus();
    passwordIcon.innerText = "Show";
  }
};
passwordIcon.addEventListener("click", showPass);
