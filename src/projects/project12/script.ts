const createBtn = document.getElementById('createBtn') as HTMLButtonElement;
const container = document.getElementById('container') as HTMLDivElement;


let saved = localStorage.getItem('notes')
let arrSaved: string[];

if(saved){
    arrSaved = JSON.parse(saved);
} else{
    arrSaved = [];
}

arrSaved.forEach(noteText => {
    textAreaCreator(noteText)
})

function textAreaCreator(exitingText: string = ''){
    let textArea = document.createElement('textarea') as HTMLTextAreaElement;
    container.appendChild(textArea);
    textArea.placeholder= 'Put Your Text Here..'
    
    // if(saved){
    //     localStorage.setItem('inputValue', saved);
    // }

    let btnDelete = document.createElement('button');
    btnDelete.textContent = 'Delete'

    let showContentBtn = document.createElement('button');
    showContentBtn.textContent = 'Show Content';
    container.appendChild(btnDelete)
    container.appendChild(showContentBtn)

    showContentBtn.addEventListener('click', () => {
        alert(textArea.value)
        saveAllNotes();
    })

    
    btnDelete.addEventListener('click',function(){
        const isConfirmed = confirm('Are you sure you want to delete the item')

        if(isConfirmed){
            container.removeChild(textArea)
            container.removeChild(btnDelete)
            container.removeChild(showContentBtn)
        } else{
            console.log('Deleting Cancelled');
        }
    })

    textArea.addEventListener('input', () => {
        saveAllNotes();
    })
}

function saveAllNotes(){
    const allTextAreas = container.querySelectorAll('textarea');
    arrSaved = Array.from(allTextAreas).map(item => item.value);
    localStorage.setItem('notes', JSON.stringify(arrSaved));
}


createBtn.addEventListener('click', () => textAreaCreator())