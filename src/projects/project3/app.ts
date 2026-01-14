let btn = document.getElementById('dogBtn') as HTMLButtonElement;
let img = document.getElementById('dogImage') as HTMLImageElement;

img.style.display = 'none'

async function fetchData() {
    const response = await fetch(`https://dog.ceo/api/breeds/image/random`)
    const data = await response.json();
    img.style.display = 'block';
    console.log(data.message);
    img.src = `${data.message}`
    img.style.objectFit = 'cover'
    img.style.width = '400px' 
    img.style.height = '400px' 
    img.style.borderRadius = '15px'

}
    // img.src = 'https://images.pexels.com/photos/1254140/pexels-photo-1254140.jpeg'
    // img.style.objectFit = 'cover'
    //     img.style.width = '400px' 
    //     img.style.height = '400px' 
    //     img.style.borderRadius = '15px'


btn.addEventListener('click', () => {
    fetchData()
})