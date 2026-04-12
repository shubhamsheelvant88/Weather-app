let url = "https://api.openweathermap.org/data/2.5/weather?q=";

// let temp = document.querySelector("#temp");
let humid = document.querySelector("#humid");
// let desc = document.querySelector("#desc");
// let name = document.querySelector("#name");

let btn = document.querySelector("button");

btn.addEventListener("click" , () => {
    let state = document.querySelector("input").value;
    document.querySelector("input").value = "";
    weather(state);
})

async function weather(state) {
    let res = await fetch(url + state + "&appid=f354ce41bf40e2c4af4a08ab636e6cfe");
    let data = await res.json();
    console.log(data);
    
    let p = document.querySelector("p");
    // name.innerText = data.name;
    let ans = (data.main.temp - 273.15).toFixed(2);
    p.innerHTML = `<b>${ans} ℃</b>`;

    let div = document.querySelector("div");

    if (ans > 30.00) {
        div.classList.add("backgound-img-sunlight");
    }else {
        div.classList.add("backgound-img-night");
    }

    
    humid.innerHTML = `<b>Humidity : </b>${data.main.humidity}`;
    // desc.innerText = data.weather[0].description;

}