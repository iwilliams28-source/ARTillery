const button = document.querySelector('button');
const message = document.querySelector('#message');

function changemessage() {
    message. textcontent = "YOU DID IT!"; 
    message.style.color = "gray";
}

button.addEventListener("click", changemessage)

 //<link rel="stylesheet" href="style.css"> 

button.addEventListener("click", function () {
    message.textContent = "welcome to the gallery!";
    message.style.color = "green";
}); 
