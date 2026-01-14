/* let dice = document.getElementById('dice') as HTMLDivElement;
let btn = document.getElementById('btn') as HTMLButtonElement;
let reset = document.getElementById('reset') as HTMLButtonElement;
let ul = document.getElementById('ul') as HTMLUListElement;

let diceArr: string[] = ['&#9856;', '&#9857;', '&#9858;', '&#9859;', '&#9860;', '&#9861;'];
let count:number = 0
let randomSymbol: any;

function chengeDice(){
    // increase the count each evenetListener call the whole function
    count++;

    let randomIndex = Math.floor(Math.random() * diceArr.length);
    
    // show the main random symbol
    randomSymbol = diceArr[randomIndex];
    
    // design main random symbol
    dice.innerHTML = randomSymbol
    dice.style.fontSize = '100px';
    dice.style.padding = '0'
    dice.style.margin = '0'
    
    // --
    //create li element named: diceRoll
    let diceRoll = document.createElement('li');
    
    // put in the li that created the random symbol
    diceRoll.innerHTML = `
    <span style="
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    font-size: 20px; 
    font-weight: 500; 
    font-family: Arial;
    ">
    Roll:
    ${count}
    .Your dice is
    ${randomSymbol}
    </span>
    `;

    diceRoll.style.fontSize = '50px'
    diceRoll.style.margin = '8px 0';
    diceRoll.style.listStyle = 'none'
    diceRoll.style.borderRadius = '10px'
    diceRoll.style.backgroundColor = 'gray';
    diceRoll.style.padding = '5px 10px'
    ul.style.paddingInlineStart = '0'

    

    ul.appendChild(diceRoll);
}

btn.addEventListener('click', chengeDice)
reset.addEventListener('click', () => {
    ul.innerHTML = ''
    dice.innerHTML = ''
    count = 0;
}) */



/* let btn = document.getElementById('btn') as HTMLButtonElement;


const symbols = ['&#9856;', '&#9857;', '&#9858;', '&#9859;', '&#9860;', '&#9861;'];

function sym(){
    
    const container = document.createElement('div');

    symbols.forEach((symbol) => {
        const newSymbolDiv = document.createElement('div');
        
        newSymbolDiv.textContent = symbol;
        newSymbolDiv.style.fontSize = '30px';
        newSymbolDiv.style.display = 'inline-block';
        newSymbolDiv.style.margin = '5px';


        container.appendChild(newSymbolDiv);
    })
    document.body.appendChild(container);
}

btn.addEventListener('click', sym); */



// **************** designed **********************

let dice = document.getElementById('dice') as HTMLDivElement;
let btn = document.getElementById('btn') as HTMLButtonElement;
let reset = document.getElementById('reset') as HTMLButtonElement;
let ul = document.getElementById('ul') as HTMLUListElement;

const diceArr: string[] = ['&#9856;', '&#9857;', '&#9858;', '&#9859;', '&#9860;', '&#9861;'];
let count: number = 0;
document.body.style.textAlign = 'center';
// Apply styles once to static elements
ul.style.paddingInlineStart = '0';
ul.style.margin = '20px 0';

// Style the main dice container
dice.style.fontSize = '120px';
dice.style.padding = '30px';
dice.style.margin = '20px auto';
dice.style.backgroundColor = '#f8f9fa';
dice.style.borderRadius = '20px';
dice.style.width = '150px';
dice.style.height = '150px';
dice.style.display = 'flex';
dice.style.alignItems = 'center';
dice.style.justifyContent = 'center';
dice.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
dice.style.transition = 'all 0.3s ease';

// Style buttons
[btn, reset].forEach(button => {
    button.style.padding = '12px 24px';
    button.style.fontSize = '16px';
    button.style.fontWeight = '600';
    button.style.border = 'none';
    button.style.borderRadius = '8px';
    button.style.cursor = 'pointer';
    button.style.transition = 'all 0.2s ease';
    button.style.marginRight = '10px';
});

btn.style.backgroundColor = '#4CAF50';
btn.style.color = 'white';

reset.style.backgroundColor = '#f44336';
reset.style.color = 'white';

// Add hover effects
btn.addEventListener('mouseenter', () => {
    btn.style.backgroundColor = '#45a049';
    btn.style.transform = 'translateY(-2px)';
    btn.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.2)';
});

btn.addEventListener('mouseleave', () => {
    btn.style.backgroundColor = '#4CAF50';
    btn.style.transform = 'translateY(0)';
    btn.style.boxShadow = 'none';
});

reset.addEventListener('mouseenter', () => {
    reset.style.backgroundColor = '#da190b';
    reset.style.transform = 'translateY(-2px)';
    reset.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.2)';
});

reset.addEventListener('mouseleave', () => {
    reset.style.backgroundColor = '#f44336';
    reset.style.transform = 'translateY(0)';
    reset.style.boxShadow = 'none';
});

function changeDice() {
    count++;
    
    const randomIndex = Math.floor(Math.random() * diceArr.length);
    const randomSymbol = diceArr[randomIndex];
    
    // Update main dice with animation
    dice.style.transform = 'scale(0.9)';
    setTimeout(() => {
        dice.innerHTML = randomSymbol;
        dice.style.transform = 'scale(1)';
    }, 100);
    
    // Create styled list item
    const diceRoll = document.createElement('li');
    diceRoll.innerHTML = `
        <span style="
            font-size: 18px; 
            font-weight: 500; 
            color: #333;
        ">
            Roll ${count}:
        </span>
        <span style="
            font-size: 40px;
            margin-left: 15px;
        ">
            ${randomSymbol}
        </span>
    `;
    
    diceRoll.style.display = 'flex';
    diceRoll.style.alignItems = 'center';
    diceRoll.style.padding = '15px 20px';
    diceRoll.style.margin = '10px 0';
    diceRoll.style.listStyle = 'none';
    diceRoll.style.borderRadius = '12px';
    diceRoll.style.backgroundColor = '#ffffff';
    diceRoll.style.border = '2px solid #e0e0e0';
    diceRoll.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.05)';
    diceRoll.style.transition = 'all 0.2s ease';
    diceRoll.style.fontFamily = 'Arial, sans-serif';
    
    // Add hover effect to list items
    diceRoll.addEventListener('mouseenter', () => {
        diceRoll.style.transform = 'translateX(5px)';
        diceRoll.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.1)';
    });
    
    diceRoll.addEventListener('mouseleave', () => {
        diceRoll.style.transform = 'translateX(0)';
        diceRoll.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.05)';
    });
    
    ul.appendChild(diceRoll);
    
    // Scroll to bottom smoothly
    ul.lastElementChild?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

btn.addEventListener('click', changeDice);

reset.addEventListener('click', () => {
    ul.innerHTML = '';
    dice.innerHTML = '🎲';
    dice.style.transform = 'rotate(360deg)';
    setTimeout(() => {
        dice.style.transform = 'rotate(0deg)';
    }, 300);
    count = 0;
});

// Set initial dice display
dice.innerHTML = '🎲';