// first way

// let citiesData = {
//     tehran: {city: "Tehran", temp: 12, weather:"Sunny", humidity: 23, windSpeed: 32},
//     tabriz: {city: "Tabriz", temp: 9, weather:"Rainy", humidity: 32, windSpeed: 20},
//     isfahan: {city: "Isfahan", temp: 15, weather:"Cloudy", humidity: 35, windSpeed: 33},
//     shiraz: {city: "Shiraz", temp: 10, weather:"snowy", humidity: 19, windSpeed: 25},
//     mashhad: {city: "Mashhad", temp: 17, weather:"windy", humidity: 27, windSpeed: 2},
// }

// let $ = document
// let searchBtn = $.getElementById("search")
// let searchBar = $.querySelector(".search-bar")




//  searchBtn.addEventListener("click", () => {

//     let searchBarValue = searchBar.value
//     let mainCityData = citiesData[searchBarValue]
//     console.log(searchBar.value);


//     if (mainCityData) {
//         $.querySelector(".city").innerHTML ="Weather in" + " " + mainCityData.city
//         $.querySelector(".temp").innerHTML = mainCityData.temp + " " + "c"
//         $.querySelector(".description").innerHTML = mainCityData.weather
//         $.querySelector(".humidity").innerHTML ="Humidity:" + " " + mainCityData.humidity + " " + "%"
//         $.querySelector(".wind").innerHTML ="Wind Speed:" + " " + mainCityData.windSpeed + " " + "km/h"
//         $.querySelector(".weather").classList.remove("loading")
//     } else {
//          $.querySelector(".weather").classList.remove("loading")
//          $.querySelector(".weather").innerHTML = ""
//          searchBar.value = ""
//          alert("شهر مورد نظر را درست وارد کنید")

//     }
//  })

// second way 


let citiesData = [
    { city: "Tehran", temp: 12, weather: "Sunny", humidity: 23, windSpeed: 32 },
    { city: "Tabriz", temp: 9, weather: "Rainy", humidity: 32, windSpeed: 20 },
    { city: "Isfahan", temp: 15, weather: "Cloudy", humidity: 35, windSpeed: 33 },
    { city: "Shiraz", temp: 10, weather: "snowy", humidity: 19, windSpeed: 25 },
    { city: "Mashhad", temp: 17, weather: "windy", humidity: 27, windSpeed: 2 },
]

let $ = document
let searchBtn = $.getElementById("search")
let searchBar = $.querySelector(".search-bar")

searchBtn.addEventListener("click", () => {
    let searchBarValue = searchBar.value

    let mainCityData = citiesData.find((item) => {
        return item.city.toLowerCase() === searchBarValue
    })
    console.log(mainCityData)

    if (mainCityData) {
        $.querySelector(".city").innerHTML = "Weather in" + " " + mainCityData.city
        $.querySelector(".temp").innerHTML = mainCityData.temp + " " + "c"
        $.querySelector(".description").innerHTML = mainCityData.weather
        $.querySelector(".humidity").innerHTML = "Humidity:" + " " + mainCityData.humidity + " " + "%"
        $.querySelector(".wind").innerHTML = "Wind Speed:" + " " + mainCityData.windSpeed + " " + "km/h"
        $.querySelector(".weather").classList.remove("loading")
    } else {
        $.querySelector(".weather").classList.remove("loading")
        $.querySelector(".weather").innerHTML = ""
        searchBar.value = ""
        alert("شهر مورد نظر را درست وارد کنید")

    }
})


