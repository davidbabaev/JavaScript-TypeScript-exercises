const countNum = document.getElementById('count') as HTMLSpanElement;
const addBtn = document.getElementById('addBtn') as HTMLButtonElement;
const resetBtn = document.getElementById('reset') as HTMLButtonElement;

// let count:number = 0; 

/* function countIt(){
    // console.log(count);
    let countStr = Number(localStorage.getItem('count'));
    let count = countStr; 
    countNum.innerText = countStr.toString();
    localStorage.setItem('count', count.toString())
}

addBtn.addEventListener('click', countIt) */


//************ fixes code ***************/

// load saved count when page loads
let count = Number(localStorage.getItem('count')) || 0
// first time localStorage is empty -> = 0

// dispaly the saved count
countNum.innerText = count.toString();

function resetIt() {
    // localStorage.removeItem('count');
    localStorage.setItem('count', '0')
    countNum.innerText = '0'
    count = 0;
}

function countIt () {
    count++
    countNum.innerText = count.toString(); //show new value on every click
    localStorage.setItem('count', count.toString()); // save new value to the locl
}

addBtn.addEventListener('click', countIt);
resetBtn.addEventListener('click', resetIt);