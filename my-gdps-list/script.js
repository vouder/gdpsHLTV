

const levels = [
{
    name: "HPLaDa",
    creator: "HPfails",
    verifier: "WiseNeek",
    difficulty: "Extreme Demon",
    image: "images/hpLada.jpg",
    video: "#"
},

{
    name: "Silent End",
    creator: "Hep",
    verifier: "WiseNeek",
    difficulty: "Insane Demon",
    image: "images/silentend.jpg",
    video: "#"
},

{
    name: "YingYang",
    creator: "Sanek",
    verifier: "Sanek",
    difficulty: "Hard Demon",
    image: "images/ya.jpg",
    video: "#"
},

{
    name: "Pobeg s lotos Plaza",
    creator: "vouder",
    verifier: "vouder",
    difficulty: "Hard Demon",
    image: "images/L.jpg",
    video: "#"
},

{
    name: "Ying Yang X",
    creator: "HPfails",
    verifier: "HPfails",
    difficulty: "Medium Demon",
    image: "images/Y.jpg",
    video: "https://youtube.com/..."
},
];

const list = document.getElementById("levels");

function renderLevels(searchText = "") {

    list.innerHTML = "";

    levels.forEach((level, index) => {

        if (
            level.name.toLowerCase()
            .includes(searchText.toLowerCase())
        ) {

            let difficultyColor = "white";

            if (level.difficulty === "Extreme Demon") {
                difficultyColor = "red";
            }
            else if (level.difficulty === "Insane Demon") {
                difficultyColor = "orange";
            }
            else if (level.difficulty === "Hard Demon") {
                difficultyColor = "gold";
            }
            else if (level.difficulty === "Medium Demon") {
                difficultyColor = "lime";
            }

            list.innerHTML += `
            <div class="level">

                <img src="${level.image}" alt="${level.name}">

                <div class="info">

                    <h2>#${index + 1} — ${level.name}</h2>

                    <p>Опубликован ${level.creator}</p>

                    <p>Верификатор ${level.verifier}</p>

                    <p style="color:${difficultyColor}; font-weight:bold;">
                        ${level.difficulty}
                    </p>

                    <a href="${level.video}">
                        Видео
                    </a>

                </div>

            </div>
            `;
        }
    });
}
renderLevels();
const search = document.getElementById("search");

search.addEventListener("input", () => {

    renderLevels(search.value);

});
const playersDiv = document.getElementById("players");

const playerStats = {};

levels.forEach(level => {

    const verifier = level.verifier;

    if (playerStats[verifier]) {
        playerStats[verifier]++;
    } else {
        playerStats[verifier] = 1;
    }

});

const sortedPlayers = Object.entries(playerStats)
.sort((a, b) => b[1] - a[1]);

sortedPlayers.forEach((player, index) => {

    playersDiv.innerHTML += `
        <p>#${index + 1} — ${player[0]} (${player[1]} verifications)</p>
    `;

});