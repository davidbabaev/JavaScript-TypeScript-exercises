let start = document.getElementById('start') as HTMLButtonElement;
let stop = document.getElementById('stop') as HTMLButtonElement;
let reset = document.getElementById('reset') as HTMLButtonElement;
let time = document.getElementById('time') as HTMLParagraphElement;
// let minutesHtml = document.getElementById('minutes') as HTMLParagraphElement;

// setTimeOut


// function count(){
//     let now = Date.now()
//     console.log(now);
    
// }
// count()
// setTimeout(count, 1000)
/* 
let seconds = 0;
let startTime = 60

let minutes = 0;
let startTimeMin = 25
let startTimeMin24 = 24

minutesHtml.innerText = '25' + ':'
time.innerText = '00'

function runTime(){
    setInterval(() => {
        if(startTime > seconds){
            startTime--;
            console.log(startTime); 
            time.innerText = startTime.toString()
        }
    }, 1000)
    
    setInterval(() => {
        if(startTimeMin24 > minutes){
            startTimeMin24--;
            console.log(startTimeMin24); 
            minutesHtml.innerText = startTimeMin24.toString() + ':'
        }
    }, 60000)
}


start.addEventListener('click', runTime); */

let interval: any;
let timeLeft = 1500;

function updateTimer(){
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;
    let formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
    time.innerHTML = formattedTime;
}
updateTimer()

function startTimer() {
    interval = setInterval(() => {
        timeLeft--;
        updateTimer();
        if(timeLeft === 0){
            clearInterval(interval);
            alert('times up');
            timeLeft = 1500;
            updateTimer();
        }
    }, 1000);
}

function stopTimer() {
    clearInterval(interval);
}

function resetTimer() {
    clearInterval(interval);
    timeLeft = 1500;
    updateTimer()
}

start.addEventListener('click', startTimer);
stop.addEventListener('click', stopTimer);
reset.addEventListener('click', resetTimer);