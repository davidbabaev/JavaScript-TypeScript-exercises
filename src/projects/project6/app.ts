let galleryDiv = document.querySelector('.gallery') as HTMLDivElement;
let end = document.getElementById('end') as HTMLDivElement;
let loadMore = document.querySelector('.load-more-btn') as HTMLButtonElement;

let currentIndex = 6 // have to be outside the function
// if we will put it inside the function the current index will reset to 0 on each click

async function loadMoreImg(){
    console.log(currentIndex);
    const response = await fetch('https://picsum.photos/v2/list');
    const data = await response.json();    
    
    for(let i = 0; i < 6; i++){

        // stop it if no mor images
        if(currentIndex === (data.length -1)){
            loadMore.style.display = 'none'
            let par = document.createElement('p');
            let textO = document.createTextNode('end of results :)')
            par.appendChild(textO)
            end.appendChild(par)
        } else if (currentIndex >= data.length){
            break
        }

        // crate elements
        let mainDiv = document.createElement('div') as HTMLDivElement;
        mainDiv.classList.add('image-card')
        
        let img = document.createElement('img') as HTMLImageElement;
        
        // get the current image object and use download_url
        let imageObject = data[currentIndex];
        img.src = imageObject.download_url;
        img.alt = `Photo By ${imageObject.author}`;
        
        mainDiv.appendChild(img)
        galleryDiv.appendChild(mainDiv);
        galleryDiv.classList.add('gallery')

        currentIndex++
    }
}

loadMore.addEventListener('click', loadMoreImg)
