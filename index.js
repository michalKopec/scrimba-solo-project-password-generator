const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

let password1El = document.getElementById("pass1"); 
let password2El = document.getElementById("pass2"); 
let button = document.getElementById("button-gen"); 
let passLength = 10; 


function generateRandom(passwordField) {
    for (let i = 0; i < passLength; i++) {
        let index = randomIndex();
        passwordField.textContent += characters[index]; 
    }
}

function randomIndex() {
    let index = Math.floor(Math.random() * characters.length);    
    return index;
}


function cleanPasswordFields() {
    password1El.textContent = "";
    password2El.textContent = "";
}

button.addEventListener('click', function() {
    cleanPasswordFields();
    generateRandom(password1El);
    generateRandom(password2El);  
});

// ability to set password length
// add copy on click
// toggle numbers and symbols on and off 