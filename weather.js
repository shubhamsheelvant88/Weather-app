let url = "https://api.openweathermap.org/data/2.5/weather?q=";

let temp = document.querySelector("#temp");
let humid = document.querySelector("#humid");
let desc = document.querySelector("#desc");
let name = document.querySelector("#name");

let btn = document.querySelector("button");

btn.addEventListener("click" , () => {
    let state = document.querySelector("input").value;
    weather(state);
})

async function weather(state) {
    let res = await fetch(url + state + "&appid=f354ce41bf40e2c4af4a08ab636e6cfe");
    let data = await res.json();
    console.log(data);

    name.innerText = data.name;
    temp.innerText = data.main.temp + "" + "C";
    humid.innerText = data.main.humidity;
    desc.innerText = data.weather[0].description;

}