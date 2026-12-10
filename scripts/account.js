let loginForm = document.getElementById("loginForm")
loginForm.addEventListener('submit', login)

function setCurrentAccount(account){
    localStorage.setItem('account', JSON.stringify(user));
}
function login(e){
    e.preventDefault()

    let user = {
        username: document.getElementById("username").value,
        password: document.getElementById("password").value
    }

    fetchData('/accounts/login', user, "POST")
    .then(data => {
        if(!data.message){
            window.location.href = "home.html"
        }
    })
    .catch(err => {
        let errorSection = document.querySelector("#login-form .error")
        errorSection.innerText=err.message
    })
}

let registerform = document.getElementById("registerform")
if(registerform) registerform.addEventListener("Submit, register")
function register(e){
    e.preventDefault()

    let user={
        username:document.getElementById("username").value,
        password:document.getElementById("password").value,
        email:document.getElementById("email").value
    }

    fetchData('/accounts/register', user, "POST")
    .then(data => {
        if(!data.message){
            setCurrentAccount(data)
            window.location.href = "home.html"
        }
        
    })
    .catch(err => {
        let erorSection = document.querySelector("#login-form .error")
        errorSection.innerText=err.message
    })
}


function validatePassword(password){
    return true
}

3803