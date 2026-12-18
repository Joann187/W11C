// Check if the required cookies exist
if (
    !Cookies.get("userPokemonSelection") ||
    !Cookies.get("computerPokemonSelection") ||
    Cookies.get("userCurrentHealth") === undefined ||
    Cookies.get("computerCurrentHealth") === undefined
) {
    window.location.replace("index.html");
} else {
    initializeBattle();
}

function initializeBattle() {

    // Read Pokemon objects from cookies
    const userPokemon = JSON.parse(
        Cookies.get("userPokemonSelection")
    );

    const computerPokemon = JSON.parse(
        Cookies.get("computerPokemonSelection")
    );

    // Convert cookie strings into numbers
    let userCurrentHealth = Number(
        Cookies.get("userCurrentHealth")
    );

    let computerCurrentHealth = Number(
        Cookies.get("computerCurrentHealth")
    );

    const battleMessage = document.getElementById(
        "battle-message"
    );

    const attackButtons = document.getElementById(
        "attack-buttons"
    );

    // Display the selected Pokemon
    document.getElementById("user-name").innerText =
        userPokemon.name;

    document.getElementById("user-image").src =
        userPokemon.image_url;

    document.getElementById("computer-name").innerText =
        computerPokemon.name;

    document.getElementById("computer-image").src =
        computerPokemon.image_url;

    // Create the attack buttons
    userPokemon.attacks.forEach(function (attack) {

        const button = document.createElement("button");

        button.innerText =
            `${attack.name} (${attack.damage} Damage)`;

        button.addEventListener("click", function () {
            userAttack(attack);
        });

        attackButtons.appendChild(button);
    });

    // Update health points and health bars
    function updateHealth() {

        document.getElementById("user-health").innerText =
            `${userCurrentHealth} / ${userPokemon.health} HP`;

        document.getElementById("computer-health").innerText =
            `${computerCurrentHealth} / ${computerPokemon.health} HP`;

        document.getElementById("user-health-bar").style.width =
            `${userCurrentHealth / userPokemon.health * 100}%`;

        document.getElementById("computer-health-bar").style.width =
            `${computerCurrentHealth / computerPokemon.health * 100}%`;
    }

    // Save the current battle state
    function saveBattle() {

        Cookies.set("userCurrentHealth", userCurrentHealth, {
            expires: 7
        });

        Cookies.set("computerCurrentHealth", computerCurrentHealth, {
            expires: 7
        });
    }

    // Check if either Pokemon has lost
    function checkWinner() {

        if (computerCurrentHealth <= 0) {

            battleMessage.innerText =
                `${userPokemon.name} wins! You won the battle!`;

            disableAttacks();
            return true;

        } else if (userCurrentHealth <= 0) {

            battleMessage.innerText =
                `${computerPokemon.name} wins! You lost the battle!`;

            disableAttacks();
            return true;
        }

        return false;
    }

    // Handle the user's attack
    function userAttack(attack) {

        if (checkWinner()) {
            return;
        }

        // Decrease enemy health
        computerCurrentHealth = Math.max(
            0,
            computerCurrentHealth - attack.damage
        );

        updateHealth();
        saveBattle();

        // Stop if the user wins
        if (checkWinner()) {
            return;
        }

        // Computer automatically attacks
        computerAttack(attack);
    }

    // Handle the computer's attack
    function computerAttack(userMove) {

        const randomIndex = Math.floor(
            Math.random() * computerPokemon.attacks.length
        );

        const attack = computerPokemon.attacks[randomIndex];

        // Decrease user health
        userCurrentHealth = Math.max(
            0,
            userCurrentHealth - attack.damage
        );

        battleMessage.innerText =
            `${userPokemon.name} used ${userMove.name} ` +
            `and dealt ${userMove.damage} damage! ` +
            `${computerPokemon.name} used ${attack.name} ` +
            `and dealt ${attack.damage} damage!`;

        updateHealth();
        saveBattle();
        checkWinner();
    }

    // Disable attacks when the match ends
    function disableAttacks() {

        const buttons = document.querySelectorAll(
            "#attack-buttons button"
        );

        buttons.forEach(function (button) {
            button.disabled = true;
        });
    }

    // Remove cookies to start a new battle
    document.getElementById("restart-button")
        .addEventListener("click", function () {

            Cookies.remove("userPokemonSelection");
            Cookies.remove("computerPokemonSelection");
            Cookies.remove("userCurrentHealth");
            Cookies.remove("computerCurrentHealth");

            window.location.href = "index.html";
        });

    // Restore saved health when the page loads
    updateHealth();
    checkWinner();
}