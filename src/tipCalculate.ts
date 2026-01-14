let bill = document.getElementById('bill') as HTMLInputElement;
let tip = document.getElementById('tip') as HTMLInputElement;
let calcBtn = document.getElementById('calcBtn') as HTMLButtonElement;
let total = document.getElementById('total') as HTMLSpanElement;
 

function calculate(){
    total.innerText = '';
    let billC = Number(bill.value);
    let tipC = Number(tip.value);
    let result = Math.round((billC / 100) * tipC).toLocaleString('il-HE');
    total.innerText = result;
    console.log(result);  
}

calcBtn.addEventListener('click', calculate)
