/* let btnsNumbers = document.querySelectorAll<HTMLButtonElement>('.number')
// let btn = document.querySelectorAll<HTMLButtonElement>('.btn')
let clear = document.querySelector('.clear') as HTMLButtonElement;
let equals = document.querySelector('.equals') as HTMLButtonElement;
let display = document.getElementById('display') as HTMLInputElement;


btnsNumbers.forEach((item, index) => {
    // let test = btnsNumbers[index] - take item on the index place
    
    item.addEventListener('click',() => {
        const number = item.textContent;
        
        if(number === 'c')
        console.log(number);

        appendValue(number)
    })
})

function calculate(){
    display.value = eval(display.value);
}

function appendValue(number: any){
    display.value += number;
} */

// 1. we need all the numbers
// 2. we need the current value that can increase or decrese or divide or multipule
// 3. we need to check which operator was cickes (+,-,/,*)
// 4. we need previus number for calculating with the currnet value
// 5. we need to know what item what it is - what number it is

// *******************************

// find all btns elements in your HTML
// quearySelectorAll: returns a NodeList like an array of buttons.
// <HTMLButtonElement> : tell typeScript this is buttons html elements

// btnsNumbers = [
//     <button>C</button>,
//     <button>/</button>,
//     <button>*</button>,
//     <button>-</button>,
//     <button>7</button>,
//     <button>8</button>,
//     // ... all your buttons
// ]

const btnsNumbers = document.querySelectorAll<HTMLButtonElement>('button');

// finds the element with id: 'display'
// 
const inputField = document.getElementById('display') as HTMLInputElement;

// adding click listener to all buttons
for(let i = 0; i < btnsNumbers.length; i++){
    btnsNumbers[i].addEventListener('click', () => {
        const buttonValue = btnsNumbers[i].textContent;
        if(buttonValue === 'C'){
            clearResult()
        }
        else if(buttonValue === '='){
            calculateResult();
        } 
        else {
            appendValue(buttonValue);
        }
    })
}


function clearResult(){
    inputField.value = '';
}

function calculateResult(){
    inputField.value = eval(inputField.value);
    // console.log(eval(inputField.value));
    
}


// this function take the button value with the text content as a parameter
// then we take the inputFiled content and contect it with the current button text content
// it's mean the input value will show and add each click on a spesific button the content of this button and shoe it in the input beacuse it's += it mean each time we add something to the previus 1 += 2 = 12 (becuse it's strings)
// we doing string concatination not math here
function appendValue(buttonValue: any){
    inputField.value += buttonValue;
}