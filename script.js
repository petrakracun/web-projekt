async function searchRecipe() {

    const recipeName = document.getElementById("recipeInput").value.trim();
    const recipeContainer = document.getElementById("recipeContainer");

    if (recipeName === "") {
        recipeContainer.innerHTML = `<h2 class="message">Please enter a recipe name!</h2>`;
        return;
    }

    recipeContainer.innerHTML = `<h2 class="message">Loading recipes...</h2>`;

    const url = "https://www.themealdb.com/api/json/v1/1/search.php?s=" + encodeURIComponent(recipeName);

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.meals === null) {
            recipeContainer.innerHTML = `<h2 class="message">Recipe not found!</h2>`;
            return;
        }

        recipeContainer.innerHTML = "";

        data.meals.forEach(function(meal) {
            const ingredients = getIngredients(meal);
            const shortInstructions = meal.strInstructions.substring(0, 450) + "...";

            recipeContainer.innerHTML +=
                "<div class='recipe-card'>" +
                    "<img src='" + meal.strMealThumb + "' alt='Recipe Image'>" +

                    "<div class='recipe-info'>" +
                        "<h2>" + meal.strMeal + "</h2>" +
                        "<p><strong>Category:</strong> " + meal.strCategory + "</p>" +
                        "<p><strong>Area:</strong> " + meal.strArea + "</p>" +

                        "<div class='ingredients'>" +
                            "<strong>Ingredients:</strong>" +
                            "<ul>" + ingredients + "</ul>" +
                        "</div>" +

                        "<p><strong>Instructions:</strong> " + shortInstructions + "</p>" +
                        getYoutubeLink(meal.strYoutube) +
                    "</div>" +
                "</div>";
        });

    } catch (error) {
        recipeContainer.innerHTML = `<h2 class="message">Error loading recipes. Please try again.</h2>`;
    }
}

function getIngredients(meal) {
    let ingredients = "";

    for (let i = 1; i <= 20; i++) {
        const ingredient = meal["strIngredient" + i];
        const measure = meal["strMeasure" + i];

        if (ingredient && ingredient.trim() !== "") {
            ingredients += "<li>" + measure + " " + ingredient + "</li>";
        }
    }

    return ingredients;
}

function getYoutubeLink(link) {
    if (link && link.trim() !== "") {
        return "<a class='youtube-link' href='" + link + "' target='_blank'>Watch video</a>";
    }

    return "";
}

function quickSearch(recipe) {
    document.getElementById("recipeInput").value = recipe;
    searchRecipe();
}

document.getElementById("recipeInput").addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        searchRecipe();
    }
});
