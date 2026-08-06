const form = document.getElementById("game-form");
const library = document.getElementById("library");


form.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = document.getElementById("game-title").value;
    const consoleName = document.getElementById("console").value;
    const ranking = document.getElementById("ranking").value;
    const review = document.getElementById("review").value;

    console.log("Form submitted!");

    console.log(title);
    console.log(consoleName);
    console.log(ranking);
    console.log(review);

    const card = document.createElement("div");

    card.innerHTML = 
`
    <h2>${title}</h2>
    <p>Console: ${consoleName}</p>
    <p>Ranking: ${ranking}</p>
    <p>Review: ${review}</p>
`;

    library.appendChild(card);

    document.getElementById("placeholder").style.display = "none";  
});