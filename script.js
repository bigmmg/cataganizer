const form = document.getElementById("game-form");
const library = document.getElementById("library");

const shelf = [];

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

    if (title == "" || consoleName == "" || ranking == "" || review == "") {
        alert("You haven't filled out one of the required fields. Please fill out all fields.");
        return;
    }


    const game = {
        title: title,
        console: consoleName,
        ranking: ranking,
        review: review
    };
    
    shelf.push(game);

    createGameCard(game);

    saveShelf();

});



loadShelf();

function createGameCard(game) {

    const card = document.createElement("div");
    card.classList.add("game-card");

    card.innerHTML = 
`
    <h2>${game.title}</h2>
    <p>Console: ${game.console}</p>
    <p>Ranking: ${game.ranking}</p>
    <p>Review: ${game.review}</p>
    <button class="delete-button">Delete</button>
    <button class="edit-button">Edit</button>

`;

    const deleteButton = card.querySelector(".delete-button");
    const editButton = card.querySelector(".edit-button");

    deleteButton.addEventListener("click", function() {
        const index = shelf.indexOf(game);

        if (index !== -1) {
            shelf.splice(index, 1);
        }

        deleteGameCard(card);
        saveShelf();

        if (shelf.length === 0) {
            document.getElementById("placeholder").style.display = "block";
        }
    });

    editButton.addEventListener("click", function() {

        const newRanking = prompt("Enter new ranking:", game.ranking);
        const newReview = prompt("Enter new review:", game.review);

        if (newRanking !== null && newReview !== null) {
            game.ranking = newRanking;
            game.review = newReview;
        }

        game.ranking = newRanking;
        game.review = newReview;

        card.querySelector("p:nth-of-type(2)").textContent = `Ranking: ${game.ranking}`;
        card.querySelector("p:nth-of-type(3)").textContent = `Review: ${game.review}`;

        saveShelf();
    });
    
    library.appendChild(card);

    document.getElementById("placeholder").style.display = "none";  
    form.reset();
}



function deleteGameCard(card) {
    card.remove();
}

function saveShelf() {
    localStorage.setItem("shelf", JSON.stringify(shelf));
}

function loadShelf() {
    const savedShelf = localStorage.getItem("shelf");
    if (savedShelf) {
        const parsedShelf = JSON.parse(savedShelf);
        parsedShelf.forEach(game => {
            shelf.push(game);
            createGameCard(game);
        });
    }
}