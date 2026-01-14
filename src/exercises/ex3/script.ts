const colorPicker = document.getElementById('colorPicker') as HTMLInputElement;
const saveColorBtn = document.getElementById('saveColorBtn') as HTMLButtonElement;

document.body.style.backgroundColor = localStorage.getItem('color') || '';

function pickColor(){
    let myColor = colorPicker.value;
    localStorage.setItem('color', myColor);
    document.body.style.backgroundColor = myColor;
    console.log(myColor);
}

saveColorBtn.addEventListener('click', pickColor)