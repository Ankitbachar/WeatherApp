let apiKey = "11d8f1d8f9b928f2cb81d6a8047e20cb";
let apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
let searchInput = document.querySelector(".search input");
let searchBtn = document.querySelector(".search button");
let icon = document.querySelector(".imgIcon");

async function weatherCheck(city) {
    let response = await fetch(apiUrl + city + `&appid=${apiKey}`);

    if(response.status == 404) {
        document.querySelector(".error").style.opacity = "1";
        document.querySelector(".img").style.opacity = "0";
        document.querySelector(".weather").style.opacity = "0";
        document.querySelector(".details").style.opacity = "0";
    }
    let data = await response.json();

    console.log(data);

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = data.main.temp + "°C";
    document.querySelector("#humidity").innerHTML = data.main.humidity + "%";
    document.querySelector("#winds").innerHTML = data.wind.speed + " km/h";

    if(data.weather[0].main == "Clouds") {
        icon.src = "images/clouds.png";
    }
    else if(data.weather[0].main == "Clear") {
        icon.src = "images/clear.png";
    }
    else if(data.weather[0].main == "Drizzle") {
        icon.src = "images/drizzle.png";
    }
    else if(data.weather[0].main == "Rain") {
        icon.src = "images/rain.png";
    }
    else if(data.weather[0].main == "Mist") {
        icon.src = "images/mist.png";
    }
    else if(data.weather[0].main == "Snow") {
        icon.src = "images/snow.png";
    }

    document.querySelector(".error").style.opacity = "0";
    document.querySelector(".img").style.opacity = "1";
    document.querySelector(".weather").style.opacity = "1";
    document.querySelector(".details").style.opacity = "1";
}

searchBtn.addEventListener("click",()=> {
    weatherCheck(searchInput.value);
});

