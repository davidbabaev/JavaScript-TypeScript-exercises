let inputDate = document.getElementById('dob') as HTMLInputElement;
let calcBtn = document.getElementById('calcBtn') as HTMLButtonElement;
let resultPage = document.getElementById('result') as HTMLParagraphElement;
let result: number;

function calculate(){
    let date = new Date()
    let year = date.getFullYear().toString();
    let month = (date.getMonth()+1).toString();
    let day = date.getDate().toString();
    let full = `${year}-${month}-${Number(day) < 10 ? `0${day}` : day}`;

    let newNum = parseFloat(full);
    let newNum2 = parseFloat(inputDate.value);
    result = newNum - newNum2;
    console.log(result);
    
}


calcBtn.addEventListener('click', () => {
    if(inputDate.value){
        calculate();
        resultPage.innerText = 'Your age is: ' + result.toString();
    }
})
