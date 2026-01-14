/* let btns = document.querySelectorAll('.tab') as NodeListOf<HTMLButtonElement>;
let step1 = document.getElementById('step1') as HTMLDivElement;
let step2 = document.getElementById('step2') as HTMLDivElement;
let step3 = document.getElementById('step3') as HTMLDivElement;
let content = document.querySelector('.content') as HTMLDivElement;


// function showTab1(){
//     step1.style.display = 'block'
//     content.appendChild(step1);
    
//     console.log(step1);
//     console.log('first');
// }
// showTab()
function showTab2(){
    // step1.style.display = 'block'
    content.appendChild(step2);
    console.log('second');
}

// btns[0].addEventListener('click', showTab1)
btns[1].addEventListener('click', showTab2) */



// *************************

/* let toggleBtn = document.getElementById('toggleBtn') as HTMLButtonElement;
let content = document.getElementById('content') as HTMLDivElement;

function toggleit(){
    if(content.style.display === 'none'){
        content.style.display = 'block';
    } else{
        content.style.display = 'none'
    }
}

toggleBtn.addEventListener('click', toggleit) */



// *************************

const btns = document.querySelectorAll('.tab') as NodeListOf<HTMLButtonElement>;
const contents = document.querySelectorAll('.step-content') as NodeListOf<HTMLDivElement>;
const imagePlaceholder = document.querySelectorAll('.image-placeholder') as NodeListOf<HTMLImageElement>;
// const btnActive = document.querySelector('.active') as HTMLButtonElement;

    btns.forEach((btn, index) => {
        
        btn.addEventListener('click', () => {
            // Hide all contents
            contents.forEach(content => {
                content.style.display = 'none';
            });
            
            imagePlaceholder.forEach((image) => {
                image.style.display = 'none';
            })
            
            // Show the selected content
            contents[index].style.display = 'block';
            imagePlaceholder[index].style.display = 'block';
        });
    });

function activateFirstTab() {
    const firstTab = document.querySelector('.tab') as HTMLButtonElement;
    firstTab.click(); // Simulates clicking the button
}

// Run when page loads
window.addEventListener('load', activateFirstTab);