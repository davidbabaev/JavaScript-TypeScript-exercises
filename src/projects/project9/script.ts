let hour = document.querySelector('.hour-hand') as HTMLDivElement;
let minute = document.querySelector('.minute-hand') as HTMLDivElement;
let second = document.querySelector('.second-hand') as HTMLDivElement;

function getTime(){
    let date = new Date();

    let sc = date.getSeconds();
    let min = date.getMinutes();
    let hrs = date.getHours();

    const secondDegree = (sc / 60) * 360;
    const minutesDegree = (min / 60) * 360;
    const hoursDegree = ((hrs % 12) / 12) * 360 + ((min / 60) * 30);

    second.style.transform = `rotate(${secondDegree}deg)`;
    minute.style.transform = `rotate(${minutesDegree}deg)`;
    hour.style.transform = `rotate(${hoursDegree}deg)`;
}

setInterval(getTime, 1000)

