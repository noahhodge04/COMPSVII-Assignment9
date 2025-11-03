console.log("script.js loaded");

/* Locates elements for editing or event listening */
const gifContainer = document.querySelector("#gif-container");
const submitButton = document.querySelector("#fetch-gif-btn");

/* Event listener for the submit button */
submitButton.addEventListener("click", function () {
    getGifs();
});

/* Function to retrieve and render gifts via Giphy API */
async function getGifs() {
    /* Encodes the search term into a URI for proper API request format */
    const searchTerm = encodeURI(document.querySelector("#search-input").value);
    /* Uses a literal to put the search term in the API call. TODO: Learn how to put API keys in .env */
    const endpoint = `https://api.giphy.com/v1/gifs/search?api_key=KtcPEYEkrNQYIVWPjBftSDdMgFuBxvq6&q=${searchTerm}&limit=25&offset=0&rating=g&lang=en&bundle=messaging_non_clips`;
    /* Fetches and extracts image data */
    const response = await fetch(endpoint);
    const data = await response.json();
    let images = data.data;

    /* Selects the gif-container for editing */
    const output = document.getElementById("gif-container");
    /* Resets the HTML in the block */
    output.innerHTML = "";
    
    /* Loops through the images and adds their URLs to image objects */
    for(let i = 0; i < images.length; i++) {
        output.innerHTML += `<img src='${images[i].url}' class = "col-3 mb-3"/>`;
    }
}