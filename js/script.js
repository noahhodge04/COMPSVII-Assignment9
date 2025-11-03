console.log("script.js loaded");

const gifContainer = document.querySelector("#gif-container");
const searchInput = document.querySelector("#search-input");
const submitButton = document.querySelector("#fetch-gif-btn");
const endpoint = "https://api.giphy.com/v1/gifs/search?api_key=KtcPEYEkrNQYIVWPjBftSDdMgFuBxvq6&q=searchTerm&limit=25&offset=0&rating=g&lang=en&bundle=messaging_non_clips";

submitButton.addEventListener("click", function () {
    getGifs();
});

async function getGifs() {
    const response = await fetch(endpoint);
    const data = await response.json();
    let images = data.data;

    const output = document.getElementById("gif-container");
    output.innerHTML = ""
    for(let i = 0; i < images.length; i++) {
        output.innerHTML += `<img src='${images[i].url}' class = "col-3 mb-3">`;
    }
}

