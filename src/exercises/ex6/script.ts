const taskInput = document.getElementById('taskInput') as HTMLInputElement;
const addTaskBtn = document.getElementById('addTaskBtn') as HTMLButtonElement;
const taskList = document.getElementById('taskList') as HTMLUListElement;

// create an empty array for the tasks:
// const taskdArr: string[] = [];

// get from the localStorage task by key value 'task'
// and saving it in variable = taskGet
let taskGet = localStorage.getItem('taskList');

// declare variable by name retrieved with type:string and empty arr -> []
let retrieved: string[];

// we have to check if taskGet have something in it
// if it is we will convert it to javaScript code that we can use.
// else we will show an wmpty array by name retrieved
if(taskGet){
    retrieved = JSON.parse(taskGet);
    console.log('have');
} else{
    retrieved = [];
}

taskGenerator();

// we declaring function that we will use on clicking button
// also we will use it on page load to shoe the saved data on the screen
function taskGenerator(){
    // we are clearing the html to avoid showing list like += and making duplicates
    taskList.innerHTML = ''

    // loop trugth the tasks array
    retrieved.forEach((task) => {
        let li = document.createElement('li')
        let text = document.createTextNode(task)
        li.appendChild(text);
        taskList.appendChild(li);
    })

    // this function job is just display not save to the local storage:
    // localStorage.setItem('taskList', JSON.stringify(retrieved));
}

function addTask(){
    let input = taskInput.value;

    if(input){
        // push into the array that we save in the local the input.value
        // 1 - first me nust add it to the array
        retrieved.push(input);

        // 2 - save the updated array
        // saving the whole updated array to the local
        localStorage.setItem('taskList', JSON.stringify(retrieved));


        // clear the input value
        taskInput.value = ''

        // update display:
        taskGenerator();
    }
}

addTaskBtn.addEventListener('click', addTask)