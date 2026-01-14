let textIn = document.getElementById('textArea') as HTMLTextAreaElement;
let total = document.querySelector('.number') as HTMLSpanElement;
let remaining = document.querySelector('.remain') as HTMLSpanElement;

let count = 0;
let countDown = 50;

textIn.addEventListener('keydown', (event)=>{
    // console.log(event.key);
    let type = event.key.length === 1 && event.key !== ' ';
    if(type){
        if(count >= 0 && count < 50){
            count++
            total.innerText = count.toString();
            countDown--;
            remaining.innerText = countDown.toString();
        }
    }

    let back = event.key === 'Backspace';
    if(back){
        if(count > 0 && count <= 50 && countDown >= 0){
            count--;
            total.innerText = count.toString();
            countDown++;
            remaining.innerHTML = countDown.toString();
        }
        // console.log(countDown);
        
    }
    
})
