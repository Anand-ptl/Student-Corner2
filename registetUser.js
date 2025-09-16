let registerUser = document.querySelector("#registerUser");
let inputBox = document.querySelector(".inputBox");
let emial = document.querySelector(".emialVerify");
let passCheck = document.querySelector(".passCheck");
let passCheck2 = document.querySelector(".passCheck2");
let passwordIcon = document.querySelector("#password-icon");
let animation = document.querySelector(".animation");

let goBack = () => {
  location.href = "index.html";
};

let getPass = () => {
  let pass = passCheck.value;
  let conform = passCheck2.value;
  if (pass === conform) {
    return pass;
  } else {
    alert("Password Not Matching");
  }
};

function oldPass() {
  return localStorage.getItem("Password");
}

let getValue = (obj) => {
  let emialVal = emial.value;
  if (emialVal === localStorage.getItem("EmailID")) {
    let oldVal = oldPass();
    localStorage.setItem("Password", oldVal);
    alert("You Already Have An Account");
    location.reload();
  } else {
    localStorage.setItem("EmailID", emialVal);
    let passVal = getPass();
    localStorage.setItem("Password", passVal);

    // registerUser.style.backgroundColor = "white";

    registerUser.classList.toggle("animation");
    setTimeout(() => {
      alert("Accound Created Successfuly");
    }, 1500);
    setTimeout(() => {
      goBack();
    }, 2000);
  }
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
};
emial.addEventListener("keydown", shiftFocus);

let focus = (e) => {
  if (e.key === "ArrowUp") {
    passCheck.focus();
  }
  if (e.key === "Enter") {
    getValue();
    setTimeout(() => {
      goBack();
    }, 2000);
  }
};
passCheck2.addEventListener("keydown", focus);

const clear = () => {
  localStorage.clear();
};
// clear();
let showPass = () => {
  if (passCheck.value !== "" || passCheck2.value !== "") {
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
  } else {
    return;
  }
};
passwordIcon.addEventListener("click", showPass);
