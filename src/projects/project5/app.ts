let copy = document.querySelector('.copy-btn') as HTMLButtonElement;
let generate = document.querySelector('.generate-btn') as HTMLButtonElement;
let input = document.getElementById('input') as HTMLInputElement;
let toast = document.getElementById('toast') as HTMLDivElement;
let toastText = document.getElementById('toastText') as HTMLSpanElement;


function genratePassword(){

    // define character sets:
    const upperCase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowerCase = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';

    // combine all characters:
    const combine = upperCase + lowerCase + numbers + symbols;
    
    // set password length;
    let passwordlength = 20;

    let password = '';

    // generate rando password:
    for(let i = 0; i < passwordlength; i++){
        const randomIndex = Math.floor(Math.random() * combine.length);
        password += combine[randomIndex];
    }
    // console.log(password);
    input.value = password;
}


function showToast(message: string) {
    toastText.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2000)
}

generate.addEventListener('click', genratePassword)

copy.addEventListener('click', () => {
    if(input.value){
        navigator.clipboard.writeText(input.value);
        showToast(`${input.value} copied!`)
    } else {
        showToast('Generate a password first!')
    }
});

    // These are for TESTING passwords, not creating them:
    // const letters = /[a-z]/i;
    // const numbers = /\d/;
    // const symbols = /[^\p{L}\p{N}\s]/u;