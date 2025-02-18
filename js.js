const weatherimg=document.querySelector(".status");
const degree=document.querySelector(".degree");
const city=document.querySelector(".city");
const humidity_percent=document.querySelector(".humidity_percent");
const Wind_Speed=document.querySelector(".Wind_Speed");
const search=document.querySelector(".search");
const searchbtn=document.querySelector(".search-icon")
const MSgErr=document.querySelector(".error")

const apikey="5e49bfb1d03ab8f2145adeff24f47c62";
const urlkey="https://api.openweathermap.org/data/2.5/weather?&units=matric&q="
async function checkweather(City) 
{
    var response =await fetch(urlkey+City+`&appid=${apikey}`);
    if(response.status==404)
    {MSgErr.style.display = "block"; 
    }
   
    else{
    var data =await response.json();
    console.log("datahereee",data);
    degree.innerHTML=Math.round(data.main.temp)+"°C";
    city.innerHTML=data.name;
    humidity_percent.innerHTML=data.main.humidity+"%";
    Wind_Speed.innerHTML=data.wind.speed+"Km\h";
    if(data.weather[0].main=="Clear")
    {
        weatherimg.src="images/clear.png"
    }
    else if(data.weather[0].main=="Clouds")
    {
        weatherimg.src="images/clouds.png"
    }
    else if(data.weather[0].main=="Drizzle")
    {
        weatherimg.src="images/drizzle.png"
    }
    else if(data.weather[0].main=="Mist")
    {
        weatherimg.src="images/mist.png"
    }
    else if(data.weather[0].main=="Rain")
    {
        weatherimg.src="images/rain.png"
    }
    else if(data.weather[0].main=="Snow")
    {
        weatherimg.src="images/snow.png"
    }
document.querySelector(".weather").style.display = "block";
MSgErr.style.opacity = 0; 

}}
searchbtn.addEventListener("click",()=>{
    checkweather(search.value) ;
    
})
