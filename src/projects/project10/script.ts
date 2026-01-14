const myKey = '9c33218ec326c32521b9a43f76c95651'
const input = document.getElementById('cityInput') as HTMLInputElement;
const btnSearch = document.querySelector('.search-btn') as HTMLButtonElement;
const img = document.querySelector('.weather-icon') as HTMLImageElement;
const description = document.querySelector('.description') as HTMLDivElement;
const temperature = document.querySelector('.temperature') as HTMLDivElement;
const weatherParams = document.getElementById('weather-params') as HTMLDivElement;
const labelDetails = document.querySelectorAll<HTMLDivElement>('.label');
const alertMessage = document.getElementById('alert') as HTMLParagraphElement;

weatherParams.style.display = 'none';

function getCountry (city: string): any{

    const fetchCountry = async () => {
        try{
            const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${myKey}&units=metric`);
            const data = await response.json();
            console.log(data);
            // check if the API response alright - handling the input value
            if(!response.ok){
                console.log('City Not Found!');
                alertMessage.style.color = 'red'
                alertMessage.innerText = 'City Not Found! Try Again';
                weatherParams.style.display = 'none';
                return; //Stop here if city doesnt exist
            }
            alertMessage.innerText = '';

            let descriptionWeather = data.weather[0].description;
            if(descriptionWeather){
                description.innerText = descriptionWeather;
            }
            let temp = Math.floor(data.main.temp);
            temperature.innerText = `${temp}°C`

            let feelLike = Math.floor(data.main.feels_like);
            labelDetails[0].innerText = `Feels Like ${feelLike}°C`;

            let humidity = Math.floor(data.main.humidity);
            labelDetails[1].innerText = `Feels Like ${humidity}%`;

            let windSpeed = data.wind.speed;
            labelDetails[2].innerText = `Wind Speed ${windSpeed} m/s`;
            
            let cityName = data.name; 
            console.log(cityName);

            if(temp <= 10){
                img.src = 'https://www.svgrepo.com/show/479299/weather-symbol-18.svg'
            } else if (temp > 10 && temp < 25){
                img.src = 'https://www.svgrepo.com/show/479007/weather-sunny-and-cloudy.svg'
            } else if(temp > 25){
                img.src = 'https://www.svgrepo.com/show/494028/weather-2.svg'

            }

            // if everting ok - show the div with the weather parameters
            weatherParams.style.display = 'block';
        }
        catch (error: any){
            console.error('Fetch Error: ', error.message);
        }
    }
    fetchCountry();
}

btnSearch.addEventListener('click', () => {
    if(input.value === ''){
        alertMessage.style.color = 'red'
        alertMessage.innerText = 'Type Something!';
        weatherParams.style.display = 'none';
        console.log('type something');
        return;
    }
    else if(!/^[A-Za-z\s]+$/.test(input.value)){
        alertMessage.style.color = 'red'
        alertMessage.innerText = 'Not Valid Caracter! Try Again';
        weatherParams.style.display = 'none';
        console.log('not valid character');
        return
    } 
    else {
        alertMessage.innerText = '';
        // weatherParams.style.display = 'block'; // <- wrong place!
        getCountry(input.value);
    }
})