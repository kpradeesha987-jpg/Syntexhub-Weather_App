const apiKey = "92305748f999ef39047eb875d82caea3";

const cityInput = document.getElementById("city");
const searchBtn = document.getElementById("searchBtn");

async function getWeather(city){

    if(city===""){

        alert("Please enter a city name!");

        return;

    }

    document.getElementById("cityName").textContent="Loading...";
    document.getElementById("temperature").textContent="--°C";
    document.getElementById("description").textContent="Fetching weather...";
    document.getElementById("humidity").textContent="--%";
    document.getElementById("wind").textContent="-- km/h";

    const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try{

        const response=await fetch(url);

        if(!response.ok){

            throw new Error("City not found!");

        }

        const data=await response.json();

        document.getElementById("cityName").textContent=data.name;

        document.getElementById("temperature").textContent=
        `${Math.round(data.main.temp)}°C`;

        document.getElementById("description").textContent=
        data.weather[0].description;

        document.getElementById("humidity").textContent=
        `${data.main.humidity}%`;

        document.getElementById("wind").textContent=
        `${data.wind.speed} km/h`;

        document.getElementById("weatherIcon").src=
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    }

    catch(error){

        alert(error.message);

    }

}

searchBtn.addEventListener("click",()=>{

    getWeather(cityInput.value.trim());

});

cityInput.addEventListener("keypress",(event)=>{

    if(event.key==="Enter"){

        getWeather(cityInput.value.trim());

    }

});

getWeather("Chennai");