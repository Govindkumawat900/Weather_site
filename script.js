const API_KEY = "f21af88c16174917998113118250108"; // Replace with your OpenWeatherMap API key

document.getElementById("themeToggle").addEventListener("click", () => {
  const theme = document.documentElement.getAttribute("data-theme");
  document.documentElement.setAttribute(
    "data-theme",
    theme === "dark" ? "light" : "dark"
  );
});

async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  if (!city) {
    alert("Please enter a city name.");
    return;
  }

  const url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${encodeURIComponent(
    city
  )}`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");
    const data = await response.json();
    const { name, country } = data?.location;
    const { condition, temp_c, humidity, wind_kph } = data?.current;
    // console.log(data, name , country)

    document.getElementById("cityName").innerText = name + ", " + country;
    document.getElementById("description").innerText = condition.text;
    document.getElementById("temp").innerText = Math.round(temp_c);
    document.getElementById("humidity").innerText = humidity;
    document.getElementById("wind").innerText = wind_kph.toFixed(1); // m/s to km/h

    document.getElementById("weatherCard").style.display = "block";
  } catch (error) {
    // console.log(error)
    alert("Could not get weather data. Please check the city name.");
    document.getElementById("weatherCard").style.display = "none";
  }
}
