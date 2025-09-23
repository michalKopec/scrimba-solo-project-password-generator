const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

let password1El = document.getElementById("pass1"); 
let password2El = document.getElementById("pass2"); 
let button = document.getElementById("button-gen"); 

/*setting passlength to default slider value*/
let passLength = document.getElementById("slider").defaultValue; 

let symbolsCheckbox = document.getElementById("symbols"); 
let numbersCheckbox = document.getElementById("numbers");

//reading value from HTML attribute
let symbolsChecked = symbolsCheckbox.defaultChecked; 
let numbersChecked = numbersCheckbox.defaultChecked;

function generateRandom(passwordField,symAllowed,numAllowed) {

  nextChar:  for (let i = 0; i < passLength; i++) {
        let index = randomIndex();
        let char = characters[index];

       // Skip if symbols not allowed and this is a symbol
        if (!symAllowed && isSymbol(char)) {
            i--; // Don't count this iteration
            continue nextChar; 
        }
        
        // Skip if numbers not allowed and this is a number
        if (!numAllowed && isNumber(char)) {
            i--; // Don't count this iteration
            continue nextChar; 
        }
        
        // If we get here, the character is allowed
        passwordField.textContent += char;
        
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
    generateRandom(password1El,symbolsChecked,numbersChecked);
    generateRandom(password2El,symbolsChecked,numbersChecked);  
});

// Add event listeners for checkboxes
numbersCheckbox.addEventListener('change', function() {
    numbersChecked = this.checked;
});

symbolsCheckbox.addEventListener('change', function() {
    symbolsChecked = this.checked;
});

//realtime slider value updates 
function updateSliderValue(value) { 
            document.getElementById('value-display').textContent = value;
            passLength=value; 
}


//Letters have distinct uppercase and lowercase forms (e.g., 'a' vs 'A'). So when converted, char.toLowerCase() and char.toUpperCase() will be different.
// For non-letter characters (digits, punctuation, whitespace, symbols), uppercase and lowercase forms are the same, so the function returns false.

function isLetter(char) {
    return char.toLowerCase() !== char.toUpperCase();
}

function isNumber(char) {
  return char >= '0' && char <= '9';
}

//returns true is char is NOT a letter or a number so must be a symbol 
function isSymbol(char) {
    if ((!isLetter(char)) && (!isNumber(char))) {
        return true; 
    }
    return false; 
}



