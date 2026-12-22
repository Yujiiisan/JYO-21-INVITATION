
// GET THE ENVELOPE AND PAGE ELEMENTS
const envelope = document.getElementById("envelope");
const invitation = document.getElementById("invitation");
const invitationImage = document.getElementById("invitationImage");
const saveButton = document.getElementById("saveButton");
const replayButton = document.getElementById("replayButton");
const message = document.getElementById("message");

// INVITATION CARD FILES
const invitationCards = {
    "blue-bills": "images/21 Blue Bills Invitation Card.png",
    "shots": "images/21 Shots Invitation Card.png",
    "candles": "images/21 Candles Invitation Card.png",
    "general": "images/Invitation Card.png"
};

// GET THE GUEST'S TICKET TYPE FROM THE URL
const urlParameters = new URLSearchParams(window.location.search);
const ticketType = urlParameters.get("type") || "general";

// SELECT THE CORRECT CARD
const selectedCard = invitationCards[ticketType] || invitationCards.general;

// SET THE INVITATION IMAGE
invitationImage.src = selectedCard;

// OPEN THE ENVELOPE
envelope.addEventListener("click", function () {

    envelope.classList.add("open");

    message.textContent = "Your invitation is ready!";

    // SHOW THE INVITATION AFTER THE ENVELOPE OPENS
    setTimeout(function () {
        invitation.style.display = "block";
    }, 700);

});

// SAVE THE INVITATION CARD
saveButton.addEventListener("click", function () {

    const downloadLink = document.createElement("a");

    downloadLink.href = selectedCard;
    downloadLink.download = "JYO-" + ticketType + "-Invitation.png";

    downloadLink.click();

});

// REPLAY THE ENVELOPE
replayButton.addEventListener("click", function () {

    invitation.style.display = "none";
    envelope.classList.remove("open");

    message.textContent = "Click the envelope to open your invitation.";

});
