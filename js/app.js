// Select the Pokemon container
const pokemonList = document.getElementById("pokemon-list");

// Display all three Pokemon
pokemon.forEach(function (item, index) {
    pokemonList.insertAdjacentHTML("beforeend", `
        <article class="pokemon-card">
            <img src="${item.image_url}" alt="${item.name}">
            <h2>${item.name}</h2>
            <p>Health: ${item.health} HP</p>
            <button onclick="selectPokemon(${index})">
                Choose ${item.name}
            </button>
        </article>
    `);
});

// Start a new battle
function selectPokemon(index) {

    const userPokemon = pokemon[index];

    // Select a different Pokemon for the computer
    const enemies = pokemon.filter(function (item) {
        return item.name !== userPokemon.name;
    });

    const randomIndex = Math.floor(
        Math.random() * enemies.length
    );

    const computerPokemon = enemies[randomIndex];

    // Save Pokemon objects as JSON strings
    Cookies.set(
        "userPokemonSelection",
        JSON.stringify(userPokemon),
        { expires: 7 }
    );

    Cookies.set(
        "computerPokemonSelection",
        JSON.stringify(computerPokemon),
        { expires: 7 }
    );

    // Save starting health points
    Cookies.set("userCurrentHealth", userPokemon.health, {
        expires: 7
    });

    Cookies.set("computerCurrentHealth", computerPokemon.health, {
        expires: 7
    });

    // Navigate to the battle page
    window.location.href = "battle.html";
}

// Show resume link if a saved battle exists
if (
    Cookies.get("userPokemonSelection") &&
    Cookies.get("computerPokemonSelection") &&
    Cookies.get("userCurrentHealth") !== undefined &&
    Cookies.get("computerCurrentHealth") !== undefined
) {
    document.getElementById("resume-battle").hidden = false;
}