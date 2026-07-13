/* ==========================================
   CRAFT MASTER v2.0
   PART 3A
========================================== */

let recipes = [];
let currentCategory = "all";

// =============================
// Elements
// =============================

const recipeGrid = document.getElementById("recipeGrid");
const search = document.getElementById("search");
const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");

const recipeName = document.getElementById("recipeName");
const recipeDescription = document.getElementById("recipeDescription");

const resultSlot = document.getElementById("resultSlot");

const favoriteBtn = document.getElementById("favoriteBtn");

// =============================
// Crafting Grid
// =============================

const cells = [

document.getElementById("c1"),
document.getElementById("c2"),
document.getElementById("c3"),

document.getElementById("c4"),
document.getElementById("c5"),
document.getElementById("c6"),

document.getElementById("c7"),
document.getElementById("c8"),
document.getElementById("c9")

];

// =============================
// Load JSON
// =============================

fetch("recipes.json")

.then(response => response.json())

.then(data => {

    recipes = data;

    displayRecipes(recipes);

})

.catch(error => {

    console.log(error);

});

// =============================
// Display Recipe Cards
// =============================

function displayRecipes(data){

    recipeGrid.innerHTML = "";

    data.forEach(recipe => {

        const card = document.createElement("div");

        card.className = "recipe-card";

        card.innerHTML = `

            <div class="recipe-image">

                <img src="${recipe.resultImage}" alt="${recipe.name}">

            </div>

            <div class="recipe-content">

                <span class="badge">

                    ${recipe.category}

                </span>

                <h3>

                    ${recipe.name}

                </h3>

                <p>

                    ${recipe.description}

                </p>

                <button class="view-btn">

                    View Recipe

                </button>

            </div>

        `;

        card.querySelector(".view-btn").onclick = () => {

            showRecipe(recipe);

        };

        recipeGrid.appendChild(card);

    });

}

// =============================
// Search
// =============================

search.addEventListener("input", () => {

    const value = search.value.toLowerCase();

    const filtered = recipes.filter(recipe =>

        recipe.name.toLowerCase().includes(value)

    );

    displayRecipes(filtered);

});
/* ==========================================
   CRAFT MASTER v2.0
   PART 3B
========================================== */

// =============================
// Category Filter
// =============================

const categoryButtons = document.querySelectorAll(".category");

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        categoryButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        currentCategory = button.dataset.category;

        let filtered = recipes;

        if(currentCategory !== "all"){

            filtered = recipes.filter(recipe =>
                recipe.category === currentCategory
            );

        }

        const searchText = search.value.toLowerCase();

        if(searchText){

            filtered = filtered.filter(recipe =>
                recipe.name.toLowerCase().includes(searchText)
            );

        }

        displayRecipes(filtered);

    });

});

// =============================
// Show Recipe Popup
// =============================

function showRecipe(recipe){

    recipeName.textContent = recipe.name;

    recipeDescription.textContent = recipe.description;

    // Clear crafting grid
    cells.forEach(cell => cell.innerHTML = "");

    // Fill crafting grid
    recipe.grid.forEach((item,index)=>{

        if(item){

            cells[index].innerHTML =
            `<img src="${item}" class="item-icon">`;

        }

    });

    // Result item
    resultSlot.innerHTML =
    `<img src="${recipe.resultImage}" class="item-icon">`;

    favoriteBtn.dataset.recipe = recipe.name;

    popup.classList.add("active");

}

// =============================
// Close Popup
// =============================

closePopup.onclick = () => {

    popup.classList.remove("active");

};

window.onclick = (e)=>{

    if(e.target === popup){

        popup.classList.remove("active");

    }

};

// =============================
// Favorites
// =============================

favoriteBtn.addEventListener("click",()=>{

    const recipe = favoriteBtn.dataset.recipe;

    let favorites =
        JSON.parse(localStorage.getItem("favorites")) || [];

    if(!favorites.includes(recipe)){

        favorites.push(recipe);

        localStorage.setItem(
            "favorites",
            JSON.stringify(favorites)
        );

        favoriteBtn.innerHTML = "❤️ Added!";

    }else{

        favoriteBtn.innerHTML = "✔ Already Favorite";

    }

});

// =============================
// Escape Key
// =============================

document.addEventListener("keydown",(e)=>{

    if(e.key==="Escape"){

        popup.classList.remove("active");

    }

});