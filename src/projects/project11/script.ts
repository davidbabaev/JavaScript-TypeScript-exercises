const input = document.getElementById('wordInput') as HTMLInputElement;
const audioPlay = document.getElementById('audioPlayer') as HTMLAudioElement;
const wordInfoDiv = document.querySelector('.word-info') as HTMLDivElement;
const audioDiv = document.querySelector('.audio-player') as HTMLDivElement;
const wordTitle = document.getElementById('wordTitle') as HTMLSpanElement;

wordInfoDiv.style.display = 'none'
audioDiv.style.display = 'none'

function getWord(word: string){

    const fetchWord = async () => {
        try{
            const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
            const data = await response.json();
            if(!response.ok){
                console.log('not valid word');
                alert('not valid word')
                return;
            }
            console.log(data);

            let wordMp = data[0].phonetics[0].audio;
            console.log(wordMp);


            if(wordMp){
                audioPlay.src = wordMp;
                audioPlay.load();
            }

            wordInfoDiv.style.display = 'block'
            audioDiv.style.display = 'block'
        }
        catch (error :any){
            console.error(error);
        }
    }
    fetchWord();
}

input.addEventListener('keydown', function(event) {
    if(event.key === 'Enter'){
        console.log(input.value);
        wordTitle.innerText = input.value;
        getWord(input.value);
    }
})