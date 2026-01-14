// console.log('hello');
/* let nameInput = document.getElementById('nameInput') as HTMLInputElement;
let saveBtn = document.getElementById('saveBtn') as HTMLButtonElement;
let display = document.getElementById('saveBtn') as HTMLParagraphElement;
 */
// save
// can only store strings

// ❌ These don't work directly (not strings)
// localStorage.setItem('age', 25); // Converts to "25"
// localStorage.setItem('user', {name: 'David'}); // Converts to "[object Object]" ❌

/* const name = localStorage.getItem('username')
console.log(name);

function removeIt(){
    localStorage.removeItem('username') // -> remove just one item
    localStorage.clear() // --> remove everyhing from the storage
}

btn.addEventListener('click', removeIt)

getStorage.addEventListener('click', () => {
    localStorage.setItem('number' ,'123')
    localStorage.setItem('username', 'david');
}) */


    // *********************************************************************

// let nameInput = document.getElementById('nameInput') as HTMLInputElement;
// let saveBtn = document.getElementById('saveBtn') as HTMLButtonElement;
// let display = document.getElementById('display') as HTMLParagraphElement;

// saveBtn.addEventListener('click', () => {
//     // get the value from input
//     // save it to localStorage with key 'myName'
//     // display it in the <p> tag

//     localStorage.setItem('inputValue', nameInput.value);
//     display.innerText = localStorage.getItem('inputValue') || ''; // ✅ Added fallback

// })

let nameInput = document.getElementById('nameInput') as HTMLInputElement;
let saveBtn = document.getElementById('saveBtn') as HTMLButtonElement;
let deleteBtn = document.getElementById('delete') as HTMLButtonElement;
let display = document.getElementById('display') as HTMLParagraphElement; // ✅ Fixed!

// saveBtn.addEventListener('click', () => {
//     localStorage.setItem('inputValue', nameInput.value);
// })
// display.innerText = localStorage.getItem('inputValue') || ''; // ✅ Added fallback

// load the updated saved name from the localStorage on page load; 
const savedName = localStorage.getItem('inputValue');

// if the localStorage have savedName display in th p this name
// also in the inpu value.
if(savedName) {
    display.innerText = `Hello ${savedName}!`;
    nameInput.value = savedName; // also fill the input!
} 
// if the localStorage didn't have savedName it will display this sentence.
else {
    display.innerText = 'No name saved'
}

// on click saveBtn
// we will save in name let the inpur.value
// we will set the current name in the localStorage
// we will display the current last name that we putted in the input
saveBtn.addEventListener('click', () => {
    const name = nameInput.value;
    localStorage.setItem('inputValue', name);
    display.innerText = `Hello ${name}!`
})

deleteBtn.addEventListener('click', () => {
    localStorage.removeItem('inputValue');
    display.innerText = 'No name saved'
    nameInput.value = ''
})