var loginEmail = document.querySelector("#loginEmail");
var loginPassword = document.querySelector("#loginPassword");
var userName = document.querySelector("#userName");

var loginBtn = document.querySelector("#loginBtn");
var logoutBtn = document.querySelector("#logoutBtn");

var firstErr = document.querySelector("#firstErr")
var secErr = document.querySelector("#secErr");

var formPage = document.querySelector(".form-page");
var contentPage = document.querySelector(".content-page");

var signUpBtn = document.querySelector("#signUpBtn");
var signUpBtnA = document.querySelector("#signupBtnA");
var signinBtnA = document.querySelector("#signinBtnA");

var firstPar = document.querySelector("#firstPar");
var secPar = document.querySelector("#secPar");

var welcomeMsg = document.querySelector("#welcomeMsg");

var userList = [];

if (localStorage.getItem("users") != null) {
    userList = JSON.parse(localStorage.getItem("users"));
} else {
    userList = [];
}
if (localStorage.getItem("currentUser")) {
    var currentUser = JSON.parse(localStorage.getItem("currentUser"));
    showWelcome(currentUser.name)
}



// Login
loginBtn.addEventListener("click", function (e) {
    login();
})

function login() {
    if (loginEmail.value === "" || loginPassword === "") {
        firstErr.classList.remove("d-none");
        secErr.classList.add("d-none");
        return;
    }

    var foundUser = userList.find(function (u) {
        return u.email === loginEmail.value;
    })
    
    
    if (foundUser && foundUser.password === loginPassword.value) {
        firstErr.classList.add("d-none");
        secErr.classList.add("d-none");

        localStorage.setItem("currentUser", JSON.stringify(foundUser));

        showWelcome(foundUser.name);
        clearForm();
    } else {
        secErr.classList.remove("d-none");
        firstErr.classList.add("d-none");
    }
    
}



// Sign UP
signUpBtn.addEventListener("click", function (e) {
    var validUser = loginForm(userName);
    var validEmail = loginForm(loginEmail);
    var validPass = loginForm(loginPassword);

    if (!validUser || !validPass || !validEmail) {
        firstErr.classList.remove("d-none");
        return;
    }

    var exists = userList.find(function (u) {
        return u.email === loginEmail.value;
    });

    if (exists) {
        secErr.textContent = "This email is already registered";
        secErr.classList.remove("d-none");
        return
    }

    var newUser = {
        name: userName.value,
        email: loginEmail.value,
        password: loginPassword.value
    };

    userList.push(newUser);
    localStorage.setItem("users", JSON.stringify(userList));

    localStorage.setItem("currentUser", JSON.stringify(newUser));


    showWelcome(newUser.name);
    clearForm();
});


// Log Out
logoutBtn.addEventListener("click", function (e) {
    localStorage.removeItem("currentUser");
    formPage.classList.remove("d-none");
    contentPage.classList.add("d-none");
})




signUpBtnA.addEventListener("click", function (e) {
    e.preventDefault();
    userName.classList.remove("d-none");
    loginBtn.classList.add("d-none");
    signUpBtn.classList.remove("d-none");
    firstPar.classList.add("d-none");
    secPar.classList.remove("d-none");
})



signinBtnA.addEventListener("click", function (e) {
    e.preventDefault();
    userName.classList.add("d-none");
    loginBtn.classList.remove("d-none");
    signUpBtn.classList.add("d-none");
    firstPar.classList.remove("d-none");
    secPar.classList.add("d-none");
    firstErr.classList.add("d-none");
    secErr.classList.add("d-none");
});

function clearForm() {
    loginEmail.value = null;
    loginPassword.value = null;
    userName.value = null;
    loginEmail.classList.remove("is-valid", "is-invalid");
    loginPassword.classList.remove("is-valid", "is-invalid");
    userName.classList.remove("is-valid", "is-invalid");

}

function showWelcome(username) {
    welcomeMsg.textContent = `Welcome ${username}`;
    formPage.classList.add("d-none")
    contentPage.classList.remove("d-none")
}
function loginForm(element) {
    var regex = {
        userName: /^[a-zA-Z][a-zA-Z0-9_]{2,15}$/,
        loginEmail: /^((?!\.)[\w-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/gim,
        loginPassword: /^(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{4,10}$/
    }
    if (regex[element.id].test(element.value)) {
        return true
    } else {
        return false
    }
}