const BASE_URL = "https://pixabay.com/api/"
const API_KEY = '55780203-b9342a3abc65fec10912162f5'
const btn = document.querySelector("button")
const container = document.querySelector(".js-container")
console.log(container);
let editors_choice = true
let page = 1

    fetchImages()
    
btn.addEventListener("click", onBtn)

function onBtn() {
    page += 1
    fetchImages()
}

function createMarkup(images) {
    const markup = images.map((item) => {
        return `<li>
            <img src="${item.webformatURL}" alt="${item.tags}" width="300"/>
      </li>`
    }).join("")

    container.insertAdjacentHTML("beforeend", markup);
}

function fetchImages() {
    return fetch(`${BASE_URL}?key=${API_KEY}&per_page=10&page=${page}&editors_choice=${editors_choice}`)
    .then((data) => data.json())
    .then((result) => {
      createMarkup(result.hits);
    })
    .catch((error) => {
   console.log(error);
});
}