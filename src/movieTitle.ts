/* const btn = document.querySelector('.watch-button') as HTMLButtonElement;
const div = document.getElementById('movieDisplay') as HTMLDivElement
const movieCard = document.querySelector('.movie-card') as HTMLDivElement
const x = document.getElementById('x') as HTMLButtonElement;

window.addEventListener('load', () => {
    div.style.opacity = '0'
    div.style.pointerEvents = 'none'
})

btn.addEventListener('click', () => {
    if(div.style.opacity === '0'){
        movieCard.style.opacity = '0'
        div.style.opacity = '1';
    } else{
        div.style.opacity = '0';
    }
})

x.addEventListener('click', () => {
    div.style.pointerEvents = 'all'
    div.style.opacity = '0';
    movieCard.style.opacity = '1'
}) */

    // ************************************************

const btn = document.querySelector('.watch-button') as HTMLButtonElement;
const div = document.getElementById('movieDisplay') as HTMLDivElement;
const movieCard = document.querySelector('.movie-card') as HTMLDivElement;
const x = document.getElementById('x') as HTMLButtonElement;
const video = document.querySelector('video') as HTMLVideoElement;

// Open modal
btn.addEventListener('click', () => {
    div.classList.add('active');
    movieCard.classList.add('hidden');
});

// Close modal
x.addEventListener('click', () => {
    div.classList.remove('active');
    movieCard.classList.remove('hidden');
    video.pause();
    video.currentTime = 0;
});

// Close modal when clicking outside video
div.addEventListener('click', (e: MouseEvent) => {
    if (e.target === div) {
        x.click();
    }
    console.log(e);
});




// Now, here's the key question for you: What do you think is the fundamental difference between these two approaches?
// the main diffrence is the logics, i didn't use built js methond because i didn't worked with that methods before. the click(), remove() and add() and pause() were new for me. also i don't know what is classList and what is mouse event,
// 80% of this logics and syntax it's the first time ever i see it, so maybe i'm not that bad i just didn't collect enuth experence so far 
// 


// *****************************************************

// classList - managing css classes
// thonk of classList ad a toolbox for working with css classes on HTML elements.
// div.style.opacity = '1'; -> directly changing styles
// div.classList.add('active'); -> adding a css class

// Example:
// const box = document.getElementById('box');
// box.classList.add('highlight');     // Adds the "highlight" class
// box.classList.remove('highlight');  // Removes it
// box.classList.toggle('highlight');  // Switches it on/off


// *****************************************************

// video.pause() and video.currentTime - video controls
// HTML video elements have built-in methods to control playback:
// video.pause() - pause the video.
// video.play() - play the video.
// video.currentTime = 0 - reset video to the begginning
// when you close the model, we want to pause the video and reset it to the start, so next time you open it, it starts from the beginning.

// *****************************************************

// mouse event - typeScript Type
// in typeScript when you write event listeners, you can specify that TYPE of event it is:
// div.addEventListener('click', (e: MouseEvent) => {})
