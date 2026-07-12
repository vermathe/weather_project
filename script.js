document.addEventListener('DOMContentLoaded',()=>{
    const getWeatherBtn=document.getElementById('get-weather-btn');
    const cityInput=document.getElementById('city-input');
    const weatherInfo=document.getElementById('weather-info');
    const cityNameDisplay=document.getElementById('city-name');
     const errorMessage =document.getElementById('error-message');
     const temperatureDisplay=document.getElementById('temperature');
     const descreptionDisplay =document.getElementById('description');
    const API_KEY="6c09c8797c2471f1228c6bbce31e613e";

     getWeatherBtn.addEventListener('click',async()=>{
        const city=cityInput.value.trim()
        if(!city) return;

        //it may thorw some error
        //it is in other continent
        try {
            const weatherData= await fetchWeatherInfo(city);
            displayWeatherData(weatherData);

        }
                
        catch (error) {
        console.log(error);
        showError();
}



    })
    
    async function fetchWeatherInfo(city){
        
 const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

 const response= await fetch(url);
 console.log(typeof response);
 console.log("response", response);
 if(!response.ok){
    throw new Error("city not found");
 }
    const data=await response.json();
  return data
 
  }

    
    function displayWeatherData(Data){
        console.log(Data);
        const {name,main,weather}=Data;
        cityNameDisplay.textContent=name;
        temperatureDisplay.textContent=`Tempreature: ${main.temp}`;
        descreptionDisplay.textContent=`Description: ${weather[0].description}`;


        weatherInfo.classList.remove('hidden');
        errorMessage.classList.add('hidden')


        
    }
    function showError(){
        weatherInfo.classList.add('hidden');
        errorMessage.classList.remove('hidden');

    }
        
})