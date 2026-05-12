const apiKey = "f23cad15880ea7dceb2d98e9571f8148";

const searchBtn = document.querySelector("button");
const input = document.querySelector("input");

const temperature = document.querySelector(".temperature");
const description = document.querySelector(".description");

const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");

searchBtn.addEventListener("click", () => {

    const city = input.value;

    if(city === ""){
        alert("Please enter city name");
        return;
    }

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`)

    .then(response => response.json())

    .then(data => {

        console.log(data);

        if(data.cod == "404"){
            alert("City not found");
            return;
        }

        temperature.innerHTML = `${Math.round(data.main.temp)}°C`;

        description.innerHTML = data.weather[0].description;

        humidity.innerHTML = `${data.main.humidity}%`;

        wind.innerHTML = `${data.wind.speed} Km/h`;

    })

    .catch(error => {
        console.log(error);
        alert("Something went wrong");
    });

});