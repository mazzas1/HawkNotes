let loginForm = document.getElementById("loginForm")
loginForm.addEventListener('submit', login)

function login(e) {
    e.preventDefault()
    
    let username = document.getElementById("username").value
    let password = document.getElementById("password").value

    if(validatePassword(password)){
    const user = {
        username: username,
        password: password
    }
    console.log(user)
    }else{
        let errorMessage = 'password not good'
        let p=document.getElementById("error")
        p.innerText = errorMessage
        
    }
}

function register(e){
    e.preventDefault()

    let 
}

function validatePassword(password){
    return true
}

3803