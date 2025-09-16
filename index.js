let mail = document.querySelector(".emialVerify");
let password = document.querySelector(".passCheck");
let LogBTN = document.querySelector("#LogBTN");
let p = document.querySelector("p");

function logInDone() {
  location.href = "Home.html";
}

let check = () => {
  let gmailValue = mail.value;
  // let prnValue= mail.value;

  let passValue = password.value;
  if (gmailValue === "" || passValue === "") {
    p.innerText = "Fill The Input Box";
    p.style.color = "red";
  } else {
    p.innerText = "Input Filled";
    p.style.color = "green";
    if (
      gmailValue === localStorage.getItem("EmailID") ||
      gmailValue === localStorage.getItem("prn")
    ) {
      if (passValue === localStorage.getItem("Password")) {
        setTimeout(() => {
          logInDone();
        }, 200);
      } else {
        p.innerText = "Wrong Password";
        p.style.color = "red";
      }
    } else {
      p.innerText = "Invalid Email And Password";
      p.style.color = "red";
    }
  }
};
LogBTN.addEventListener("click", check);

let moveDown = (e) => {
  if (e.key === "ArrowDown" || e.key === "Enter") {
    password.focus();
  }
};

mail.addEventListener("keydown", moveDown);

let moveUp = (e) => {
  if (e.key === "ArrowUp") {
    mail.focus();
  }
  if (e.key === "Enter") {
    check();
  }
};

password.addEventListener("keydown", moveUp);
let passwordIcon = document.querySelector(".password-icon");
let showPass = () => {
  if (password.type === "password") {
    password.type = "text";
    password.focus();
  } else {
    password.type = "password";
    password.focus();
  }
};
passwordIcon.addEventListener("click", showPass);
