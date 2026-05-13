const accessKey = "eLG9475J6uieDKcAoxXlxI21nSbDyoOvWvAdBvsgSvU"; 

const formEl = document.querySelector('form'); 
const inputEl = document.getElementById('search-input'); 
const searchResultsEl = document.querySelector('.search-results'); 
const showMoreBtnEl = document.getElementById('show-more-button'); 

let inputdata = "";
let page = 1; 

async function searchImage() { 
    inputdata = inputEl.value;
    const url = `https://api.unsplash.com/search/photos?page=${page}&query=${inputdata}&client_id=${accessKey}`;
    const response = await fetch(url);  
    const data = await response.json(); 

    if (page === 1) { 
        searchResultsEl.innerHTML = "";

    } 

    const results = data.results;  
    results.map((result)=> { 
        const imagewrapper = document.createElement('div'); 
        imagewrapper.classList.add('search-result'); 
        const image  = document.createElement('img'); 
        image.src = result.urls.small; 
        image.alt = result.alt_description; 
        const imag_link = document.createElement('a'); 
        imag_link.href = result.links.html; 
        imag_link.target = "_blank"; 
        imag_link.textContent = result.alt_description;

        imagewrapper.appendChild(image); 
        imagewrapper.appendChild(imag_link); 
        searchResultsEl.appendChild(imagewrapper); 
        

    }); 

    page++; 
    if (page > 1){
        showMoreBtnEl.style.display = "block"; 
    }
      
} 

formEl.addEventListener('submit',(event) => { 
    event.preventDefault(); 
    page = 1; 
    searchImage(); 

}); 

showMoreBtnEl.addEventListener("click", ()=> { 
    searchImage(); 
}); 



