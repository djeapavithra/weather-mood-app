const apiKey = "b5edc5cb29494d9ab30151522260107";

const searchBtn = document.getElementById("searchBtn");
const locationBtn = document.getElementById("locationBtn");
locationBtn.addEventListener("click", getCurrentLocation);

searchBtn.addEventListener("click", getWeather);
document.getElementById("city").addEventListener("keypress", function(event){

    if(event.key === "Enter"){

        getWeather();

    }

});

async function getWeather() {

    const city = document.getElementById("city").value.trim();

    if(city === ""){
        alert("Please enter a city name");
        return;
    }

    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`;

    try{

        document.getElementById("loading").style.display = "block";

        const response = await fetch(url);

        const data = await response.json();
        document.getElementById("loading").style.display = "none";

        if(data.error){
            alert(data.error.message);
            return;
        }

        document.getElementById("temperature").innerHTML =
        Math.round(data.current.temp_c) + "°C";

        document.getElementById("cityName").innerHTML =
        data.location.name + ", " + data.location.country;
        saveRecentSearch(data.location.name);

        document.getElementById("description").innerHTML =
        data.current.condition.text;

        document.getElementById("humidity").innerHTML =
        data.current.humidity;

        document.getElementById("wind").innerHTML =
        data.current.wind_kph;

        document.getElementById("pressure").innerHTML =
        data.current.pressure_mb;

        // Mood Logic
        const condition = data.current.condition.text.toLowerCase();
        let weatherIcon = "🌤";

if (condition.includes("sunny") || condition.includes("clear")) {
    weatherIcon = "☀️";
}
else if (condition.includes("cloud")) {
    weatherIcon = "☁️";
}
else if (condition.includes("rain")) {
    weatherIcon = "🌧️";
}
else if (condition.includes("thunder")) {
    weatherIcon = "⛈️";
}
else if (condition.includes("snow")) {
    weatherIcon = "❄️";
}
else if (condition.includes("mist") || condition.includes("fog")) {
    weatherIcon = "🌫️";
}

document.getElementById("weatherIcon").innerHTML = weatherIcon;
// Dynamic Background

if (condition.includes("sunny") || condition.includes("clear")) {
    document.body.style.background =
    "linear-gradient(135deg,#f6d365,#fda085)";
}

else if (condition.includes("cloud")) {
    document.body.style.background =
    "linear-gradient(135deg,#bdc3c7,#2c3e50)";
}

else if (condition.includes("rain")) {
    document.body.style.background =
    "linear-gradient(135deg,#4facfe,#00f2fe)";
}

else if (condition.includes("thunder")) {
    document.body.style.background =
    "linear-gradient(135deg,#232526,#414345)";
}

else if (condition.includes("snow")) {
    document.body.style.background =
    "linear-gradient(135deg,#e6dada,#274046)";
}

else if (condition.includes("mist") || condition.includes("fog")) {
    document.body.style.background =
    "linear-gradient(135deg,#757f9a,#d7dde8)";
}

        let moodIcon = "😊";
        let moodText = "Have a wonderful day!";

        if(condition.includes("sunny") || condition.includes("clear")){
            moodIcon = "😎";
            moodText = "Perfect day to go outside!";
        }
        else if(condition.includes("cloud")){
            moodIcon = "😌";
            moodText = "Enjoy the calm weather.";
        }
        else if(condition.includes("rain")){
            moodIcon = "☔";
            moodText = "Take an umbrella and relax.";
        }
        else if(condition.includes("thunder")){
            moodIcon = "⚡";
            moodText = "Stay safe indoors!";
        }
        else if(condition.includes("snow")){
            moodIcon = "❄";
            moodText = "Enjoy the cozy weather.";
        }

        document.getElementById("moodIcon").innerHTML = moodIcon;
        document.getElementById("moodText").innerHTML = moodText;

    }

    catch(error){
        console.error(error);
        document.getElementById("loading").style.display = "none";
        alert("Something went wrong!");
    }
}
async function getCurrentLocation(){

    if(!navigator.geolocation){
        alert("Geolocation is not supported.");
        return;
    }

    navigator.geolocation.getCurrentPosition(async(position)=>{

        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${latitude},${longitude}`;

        const response = await fetch(url);
        const data = await response.json();

        document.getElementById("temperature").innerHTML =
        Math.round(data.current.temp_c) + "°C";

        document.getElementById("cityName").innerHTML =
        data.location.name + ", " + data.location.country;

        document.getElementById("description").innerHTML =
        data.current.condition.text;

        document.getElementById("humidity").innerHTML =
        data.current.humidity;

        document.getElementById("wind").innerHTML =
        data.current.wind_kph;

        document.getElementById("pressure").innerHTML =
        data.current.pressure_mb;

    });

}
function updateDateTime(){

    const now = new Date();

    const options = {
        weekday:"long",
        year:"numeric",
        month:"long",
        day:"numeric"
    };

    const date = now.toLocaleDateString("en-IN", options);

    const time = now.toLocaleTimeString();

    document.getElementById("dateTime").innerHTML =
    `📅 ${date}<br>🕒 ${time}`;

}

setInterval(updateDateTime,1000);

updateDateTime();
function saveRecentSearch(city){

    let searches = JSON.parse(localStorage.getItem("recentSearches")) || [];

    if(!searches.includes(city)){
        searches.unshift(city);

        if(searches.length > 5){
            searches.pop();
        }

        localStorage.setItem("recentSearches", JSON.stringify(searches));
    }

    displayRecentSearches();

}

function displayRecentSearches(){

    const recentList = document.getElementById("recentList");

    recentList.innerHTML = "";

    const searches = JSON.parse(localStorage.getItem("recentSearches")) || [];

    searches.forEach(city=>{

        const li = document.createElement("li");

        li.textContent = "📍 " + city;

        li.onclick = function(){

            document.getElementById("city").value = city;

            getWeather();

        };

        recentList.appendChild(li);

    });

}

displayRecentSearches();
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")){

        themeBtn.innerHTML = "☀️ Light Mode";

    }
    else{

        themeBtn.innerHTML = "🌙 Dark Mode";

    }

});