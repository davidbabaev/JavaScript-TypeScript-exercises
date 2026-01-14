const fruitInput = document.getElementById('fruitInput') as HTMLInputElement;
const addBtn = document.getElementById('addBtn') as HTMLButtonElement;
const fruitList = document.getElementById('fruitList') as HTMLUListElement;

// const shoppingList: string[] = [];

// if we want to save complicate code in the localStorage we need to make JSON.strigufy and save that as a json string code in the local it will looks like regular json code but it a string. 

// To use the data again, you must retrieve the stored string using localStorage.getItem() and convert it back into a JavaScript array using JSON.parse()
// const storedListString = localStorage.getItem('shoppingList') || '';
// is localStorage is empty, this tries to parse '' (empty string)
// JSON.parse('') -> ERROR!
// first time running localStorage is empty
// you get '' (empty string)
// JSON.parse('') throw an error!


const storedListString = localStorage.getItem('shoppingList');
let retrievedArray: string[];

if(storedListString){
    retrievedArray = JSON.parse(storedListString); // parse if exist
} else{
    retrievedArray = []; //use empty array if nothing saved
}

displayFruits();

function displayFruits(){
    console.log(retrievedArray);
    fruitList.innerHTML = '';

    retrievedArray.forEach((element: string) => {
        let li = document.createElement('li');
        let text = document.createTextNode(element);
        li.appendChild(text);
        fruitList.appendChild(li);
    });

    localStorage.setItem('shoppingList', JSON.stringify(retrievedArray));

        
        // you can now use the retrieve array as a normal array
    }
    
    // displayFruits();
    
    function addFruit(){
        let input = fruitInput.value;
        if(input){
            retrievedArray.push(input)
            localStorage.setItem('shoppingList', JSON.stringify(retrievedArray));
            fruitInput.value = ''; // clear the actual input field
        }
        displayFruits();
}

addBtn.addEventListener('click', addFruit)