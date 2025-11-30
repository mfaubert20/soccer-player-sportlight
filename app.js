$(document).ready(function () {

    // Event: Add player to spotlight area
    $(".add-btn").on("click", function () {

        let card = $(this).closest(".player");
        let playerName = card.data("name");
        let playerImg = card.data("img");

        // Create spotlight card dynamically using jQuery
        let spotlightCard = $(`
            <div class="spot-card">
                <img src="${playerImg}" alt="${playerName}">
                <h3>${playerName}</h3>
                <button class="remove-btn">Remove</button>
            </div>
        `);

        // Add jQuery styling changes dynamically
        spotlightCard.css({
            "border": "2px solid #444",
            "background-color": "#dde8ff"
        });

        $("#spotlight-container").append(spotlightCard);

    });

    // Event: Remove player from spotlight
    $("#spotlight-container").on("click", ".remove-btn", function () {
        $(this).parent().remove();
    });

});
