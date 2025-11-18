let apiKey = "a53dcb73098654d70de0376a8b950da2";

async function checkWeather() {
  let lat = document.getElementById("text1").value;
  let lon = document.getElementById("text2").value;
  let weatherEndpoint = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}`;

  try {
    let response = await fetch(weatherEndpoint);

    if (!response.ok) {
      console.log("Weather API Request not successful");
      return;
    }

    let result = await response.json();

    console.log( result);
     let explain=document.querySelector("p").innerHTML=(`The Weather in ${result.name} is ${result.weather[0].description}`)


  } catch (error) {
    console.log(error);
  }

}
checkWeather();
