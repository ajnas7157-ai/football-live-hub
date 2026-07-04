const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        alert("This page is under development.");
    });
});
const cards = document.querySelectorAll(".match-card");

cards.forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.background = "#166534";
    });

    card.addEventListener("mouseleave", () => {
        card.style.background = "#14532d";
    });
});
const newsCards = document.querySelectorAll(".news-card");

newsCards.forEach(card => {
    card.addEventListener("click", () => {
        alert("News page coming soon!");
    });
});
const teamCards = document.querySelectorAll(".team-card");

teamCards.forEach(card => {
    card.addEventListener("click", () => {
        alert("Team details coming soon!");
    });
});
const form = document.querySelector("form");

if(form){
    form.addEventListener("submit", function(e){
        e.preventDefault();
        alert("Message sent successfully!");
    });
}
console.log("Football Live Hub - Day 7 Completed!");
function searchTeam(){

    let team = document.getElementById("searchInput").value;

    if(team==""){
        alert("Please enter a team name.");
    }else{
        alert("Searching for: " + team);
    }

}
console.log("Schedule Loaded Successfully!");
console.log("Standings section loaded successfully!");
console.log("Football Statistics Loaded!");
const images = [
    "images/football5.jpg",
    "images/football6.jpg",
    "images/football7.jpg",
    "images/football8.jpg"
];

let index = 0;

function changeImage(){

    index++;

    if(index >= images.length){
        index = 0;
    }

    document.getElementById("slider").src = images[index];

}

setInterval(changeImage,3000);
function updateClock(){

    const now = new Date();

    document.getElementById("clock").innerHTML =
        now.toLocaleTimeString();

    document.getElementById("date").innerHTML =
        now.toDateString();

}

setInterval(updateClock,1000);

updateClock();
function toggleTheme(){

    document.body.classList.toggle("light-mode");

    let btn = document.getElementById("themeBtn");

    if(document.body.classList.contains("light-mode")){
        btn.innerHTML = "🌞 Light Mode";
    }else{
        btn.innerHTML = "🌙 Dark Mode";
    }
// Load saved theme
if(localStorage.getItem("theme")=="light"){
    document.body.classList.add("light-mode");
}

// Save theme
function toggleTheme(){

    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")){
        localStorage.setItem("theme","light");
    }else{
        localStorage.setItem("theme","dark");
    }
}
}
console.log("Standings Loaded Successfully!");
document.getElementById("liveMatches").innerHTML = `
<div class="loading">
⚽ Live Match API Coming Soon...
</div>
`;
function subscribe(){

    let email = document.getElementById("email").value;

    if(email === ""){
        alert("Please enter your email!");
    }else{
        alert("Thank you for subscribing!");
        document.getElementById("email").value = "";
    }

}
function toggleTheme(){

    document.body.classList.toggle("light-mode");

    let btn = document.getElementById("themeBtn");

    if(document.body.classList.contains("light-mode")){
        btn.innerHTML = "🌙 Dark Mode";
    }else{
        btn.innerHTML = "☀️ Light Mode";
    }

}
let topBtn = document.getElementById("topBtn");

window.onscroll = function () {
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
}

function topFunction() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
function searchTeam(){

    let input = document.getElementById("searchInput").value.toLowerCase();

    let cards = document.querySelectorAll(".team-card");

    cards.forEach(function(card){

        let team = card.innerText.toLowerCase();

        if(team.includes(input)){
            card.style.display = "block";
        }else{
            card.style.display = "none";
        }

    });

}
function saveTeam(team) {
    localStorage.setItem("favoriteTeam", team);
    alert(team + " saved as your favorite team!");
}
window.onload = function () {
    let team = localStorage.getItem("favoriteTeam");

    if (team) {
        document.getElementById("favoriteTeam").innerHTML =
            "⭐ Favorite Team: " + team;
    }
}
function clearFavorite() {
    localStorage.removeItem("favoriteTeam");
    document.getElementById("favoriteTeam").innerHTML = "";
}