let loginForm = document.getElementById("loginForm")
if(loginForm) loginForm.addEventListener('submit', login)

async function fetchData(route = '', data = {}, methodType){
    const response = await fetch(`http://localhost:3000${route}`, {
        method: methodType,
        headers:{
            'Content-Type': 'application/json'
        },
        body: JSON.stringofy(data)
    });
    if(response.ok){
        return await response.json();
    }else{
        throw await response.json();
    }
}

function setCurrentAccount(account){
    localStorage.setItem('account', JSON.stringify(account));
}
function login(e){
    e.preventDefault()

    let account = {
        username: document.getElementById("username").value,
        password: document.getElementById("password").value,
        email: document.getElementById("email")
    }

    fetchData('/account/login', account, "POST")
    .then(data => {
        if(!data.message){
            window.location.href = "home.html"
        }
    })
    .catch(err => {
        let errorSection = document.querySelector("#loginForm .error")
        errorSection.innerText=err.message
    })
}

let registerform = document.getElementById("registerform")
if(registerform) registerform.addEventListener("submit", register)
function register(e){
    e.preventDefault()

    let account={
        username:document.getElementById("username").value,
        password:document.getElementById("password").value,
        email:document.getElementById("email").value
    }

    fetchData('/account/register', account, "POST")
    .then(data => {
        if(!data.message){
            setCurrentAccount(data)
            window.location.href = "home.html"
        }
        
    })
    .catch(err => {
        let errorSection = document.querySelector("#loginForm .error")
        errorSection.innerText=err.message
    })
}


function validatePassword(password){
    return true
}

3000