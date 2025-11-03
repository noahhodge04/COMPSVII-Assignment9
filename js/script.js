console.log("script.js loaded");

const gifContainer = document.querySelector("#gif-container");
const submitButton = document.querySelector("#fetch-gif-btn");

submitButton.addEventListener("click", function () {
    getGifs();
});

async function getGifs() {
    const searchTerm = encodeURI(document.querySelector("#search-input").value);
    console.log(searchTerm);
    const endpoint = `https://api.giphy.com/v1/gifs/search?api_key=KtcPEYEkrNQYIVWPjBftSDdMgFuBxvq6&q=${searchTerm}&limit=25&offset=0&rating=g&lang=en&bundle=messaging_non_clips`;
    const response = await fetch(endpoint);
    const data = await response.json();
    let images = data.data;

    const output = document.getElementById("gif-container");
    output.innerHTML = ""
    for(let i = 0; i < images.length; i++) {
        output.innerHTML += `<img src='${images[i].url}', class = "col-3 mb-3">`;
    }
}

