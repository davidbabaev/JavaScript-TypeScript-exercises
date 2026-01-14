let btn = document.querySelector('.emoji-box') as HTMLDivElement;
let emoji = document.querySelector('.emoji-box') as HTMLSpanElement;

let emojis: string[] = ['😀', '❤️', '🐶', '🌟', '🍕', '🎉', '🚀', '🌈', '🎸', '⚽', '🎮', '📱', '☕', '🌺', '🦄', '👑', '🎨', '🔥', '💎', '👙']

let cuurentIndex = 0
let cuurentIndexx = 20

function change(){
    // cuurentIndex++;
    emoji.innerHTML = emojis[cuurentIndex]
    emoji.style.fontSize = '80px'
    console.log(emojis[cuurentIndex], cuurentIndex);

    cuurentIndex++; 

    if(cuurentIndex >= emojis.length){
        cuurentIndex = 0;
    } 
}

btn.addEventListener('click', change)