const buttonsE1 = document.querySelectorAll("button");

const inputFieldE1 = document.getElementById("result");

for (let i = 0; i < buttonsE1.length; i++) {
    buttonsE1[i].addEventListener("click", () => {
        const buttonValue = buttonsE1[i].textContent;
        if (buttonValue === "C") {
            clearResult();
        } else if (buttonValue === "=") {
            calculateResult();
        } else if (buttonValue === "Del") {
            deleteLastCharacter();
        } else {
            appendValue(buttonValue);
        }
    });
}


function clearResult() {
    inputFieldE1.value = "";
}

function deleteLastCharacter() {
    inputFieldE1.value = inputFieldE1.value.slice(0, -1);
}

function calculateResult(){
    inputFieldE1.value = eval(inputFieldE1.value);
}

function appendValue(buttonvalue) {
    inputFieldE1.value += buttonvalue;
}