const themeToggleBtn = document.getElementById('theme-toggle');
const searchInput = document.querySelector('.search-input');
const searchButton = document.querySelector('.search-button');

const usernameText = document.querySelector('.username');
const reponameText = document.querySelector('.reponame');
const taglineText = document.querySelector('.tagline');
const followersCount = document.querySelector('.stats span:nth-child(1) b');
const followingCount = document.querySelector('.stats span:nth-child(2) b');
const reposCount = document.querySelector('.stats span:nth-child(3) b');
const userAvatar = document.querySelector('.avatar');
const icon = document.querySelector('.icon');
const toggle = document.getElementById('theme-toggle');
let value = null;


searchInput.addEventListener('input', function (e) {
    value = e.target.value;
    getData(value)
})

async function getData(val) {
    const api = await fetch(`https://api.github.com/users/${val}`);
    const data = await api.json();
    setData(data);
}



function setData(data) {
    reponameText.textContent = data.login||"Not-found";
    icon.href=data.html_url;
    taglineText.textContent = data.bio || "No bio available.";
    followersCount.textContent = data.followers || 0;
    followingCount.textContent = data.following || 0;
    reposCount.textContent = data.public_repos || 0;
    userAvatar.src = data.avatar_url||"https://comodosslstore.com/resources/wp-content/uploads/2025/05/website-page-found-error-robot-character-broken-chatbot-mascot-disabled-site-technical-work_502272-1888.jpg";
}


getData("N05P");


function setTheme(){
    if(localStorage.getItem("theme")!=="🌙 Dark Mode"){
         toggle.textContent = document.body.classList.contains('dark-theme')
        ? '🌙 Dark Mode'
        : '☀️ Light Mode';
        document.body.classList.toggle('dark-theme');
    }
    else{
        
    }
    
    }


setTheme(); 

toggle.addEventListener('click', () => {
        const toggle = document.getElementById('theme-toggle');
         toggle.textContent = document.body.classList.contains('dark-theme')
        ? '🌙 Dark Mode'
        : '☀️ Light Mode';
        document.body.classList.toggle('dark-theme');
        localStorage.setItem("theme",toggle.textContent)
})