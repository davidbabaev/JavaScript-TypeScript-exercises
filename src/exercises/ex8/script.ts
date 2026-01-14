const nameInput = document.getElementById('nameInput') as HTMLInputElement;
const saveBtn = document.getElementById('saveBtn') as HTMLButtonElement;
const par = document.getElementById('display') as HTMLParagraphElement;


function displayInputs(){
    // let div = document.createElement('div');
    let p = document.createElement('p');
    document.body.appendChild(p)

    p.textContent = nameInput.value;
    
}

function createInputArr(){
    displayInputs();
}

saveBtn.addEventListener('click', createInputArr)
