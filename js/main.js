const weatherUrl = "https://api.open-meteo.com/v1/forecast?latitude=51.0447&longitude=-114.0719&current=temperature_2m";

const temperature = document.querySelector("#temperature");
const weatherStatus = document.querySelector("#weather-status");
const refreshButton = document.querySelector("#refresh-weather");
const contactForm = document.querySelector("#contact-form");

async function loadWeather() {
    refreshButton.disabled = true;
    weatherStatus.textContent = "checking the latest conditions...";

    try {
        const response = await fetch(weatherUrl);

        if (!response.ok) {
            throw new Error(" request failed");
        }

        const data = await response.json();
        const currentTemp = data.current.temperature_2m;

        if (typeof currentTemp !== "number") {
            throw new Error("Weather information is missing");
        }

        temperature.textContent = Math.round(currentTemp) + "°C";
        weatherStatus.textContent = "Latest available reading for Calgary.";
    } catch (error) {
        temperature.textContent = "--°C";
        weatherStatus.textContent = "Weather is unavailable right now. Try again later.";
        console.error(error);
    }

    refreshButton.disabled = false;
}

function showFieldError(fieldId, message) {
    const errorElement = document.querySelector("#" + fieldId + "-error");
    errorElement.textContent = message;
}

function validateForm() {
    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let formIsValid = true;

    if (name.length < 2) {
        showFieldError("name", "Enter a name with at least 2 characters.");
        formIsValid = false;
    } else {
        showFieldError("name", "");
    }

    if (!emailPattern.test(email)) {
        showFieldError("email", "Enter a valid email address.");
        formIsValid = false;
    } else {
        showFieldError("email", "");
    }

    return formIsValid;
}

refreshButton.addEventListener("click", loadWeather);

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const formMessage = document.querySelector("#form-message");

    if (validateForm()) {
        formMessage.textContent = "Your details passed validation. This is a demonstration and does not send the form.";
        contactForm.reset();
    } else {
        formMessage.textContent = "Please correct the highlighted fields.";
    }
});

loadWeather();
