var jsonDATA;

async function loadJSON() {
  try {
    response = await fetch("./config.json");
    if (!response.ok) {
      throw new Error(`Response status : ${response.status}`);
    }
    jsonDATA = await response.json();
  } catch (error) {
    console.error(error.message);
  }
  fetchData();
}

async function fetchData() {
  let city_name = jsonDATA.city_name;
  let api_key = jsonDATA.api_key;
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city_name}&appid=${api_key}&units=metric`;
  try {
    const response = await fetch(url);
    if (!response.ok) {
      document.getElementById("test").innerText = response.status;
      throw new Error(`Response status : ${response.status}`);
    }

    const result = await response.json();
    displayData(result);
    console.log(result.timezone);
  } catch (error) {
    console.error(error.message);
  }
}

function displayData(data) {
  console.log(data);
  const icon_weather = data.weather[0].icon + ".png";

  document.getElementById("City").innerText += " " + data.name;
  document.getElementById("degrees").innerText =
    Math.trunc(data.main.temp) + "°c";
  document.getElementById("weather_logo").src =
    "https://openweathermap.org/payload/api/media/file/" + icon_weather;

  setCurrentTime(data.timezone);
}

/*loadJSON();*/

function setCurrentTime(data) {
  let currentTime = new Date();

  let h = currentTime.getUTCHours();
  let m = currentTime.getMinutes();

  h += Math.round(data / 3600) % 24;

  if (h < 9) {
    h = "0" + h;
  }

  if (m < 9) {
    m = "0" + m;
  }

  document.getElementById("currentTime").innerText += " " + h + "h" + m;
}

loadJSON();

/*setCurrentTime();*/
