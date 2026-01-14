const nameInput = document.getElementById('nameInput') as HTMLInputElement;
const ageInput = document.getElementById('ageInput') as HTMLInputElement;
const saveBtn = document.getElementById('saveBtn') as HTMLButtonElement;
const display = document.getElementById('display') as HTMLParagraphElement;


let nameLocal = localStorage.getItem('name') || '';
let ageLocal = localStorage.getItem('age') || '';

display.innerText = nameLocal + ' ' + ageLocal;

function showUser() {
    let name = nameInput.value;
    let age = ageInput.value;

    localStorage.setItem('name', name);
    localStorage.setItem('age', age);

    nameLocal = localStorage.getItem('name') || '';
    ageLocal = localStorage.getItem('age') || '';
    display.innerText = nameLocal + ' ' + ageLocal;

}

saveBtn.addEventListener('click', showUser);