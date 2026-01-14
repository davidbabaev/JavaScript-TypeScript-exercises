let sideBar = document.getElementById('sidebar') as HTMLDivElement;
let overlay = document.getElementById('overlay') as HTMLDivElement;
let menuBtn = document.getElementById('menuBtn') as HTMLButtonElement;
let closeBtn = document.getElementById('closeBtn') as HTMLButtonElement;

menuBtn.addEventListener('click', () => {
    sideBar.classList.add('active')
    overlay.classList.add('active')
    
    console.log('clicked');
})

closeBtn.addEventListener('click', () => {
    sideBar.classList.remove('active')
    overlay.classList.remove('active')
})