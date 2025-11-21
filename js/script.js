welcomeMessage();

function welcomeMessage() {
    let userName = prompt("please enter your name:");
    if (userName === '') {
        userName = "Guest";
    }
    
    document.getElementById("welcome-speech").innerText = "welcome," + userName + "!";
    
}  