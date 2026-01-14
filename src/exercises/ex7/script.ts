const addBtn = document.getElementById('btn') as HTMLButtonElement;
const div = document.getElementById('mainDiv') as HTMLDivElement;
const input = document.getElementById('input') as HTMLInputElement;

let savedList = localStorage.getItem('inputsList')

// const arrInputsStorage = localStorage.getItem('arrInputs')
let arrInputs:string[]


if(savedList){
    arrInputs = JSON.parse(savedList);
    console.log('have');

    arrInputs.forEach(item => {
        displayInput(item)
    })
} else {
    arrInputs = [];
    console.log('dont have');
}



function displayInput(item: string){
    let p = document.createElement('p')
    div.appendChild(p)
    p.textContent = item;
}

function addInput(){
    if(input.value){
        arrInputs.push(input.value)
        console.log(arrInputs);
        localStorage.setItem('inputsList', JSON.stringify(arrInputs))
        displayInput(input.value)
        input.value = '';
    }
}

addBtn.addEventListener('click',addInput)