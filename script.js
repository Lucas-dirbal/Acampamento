const tabs = document.querySelectorAll(".message-tab");
const cards = document.querySelectorAll(".message-card");

tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
        const selectedMessage = tab.dataset.message;

        tabs.forEach((button) => {
            button.classList.toggle("active", button === tab);
        });

        cards.forEach((card) => {
            card.classList.toggle("active", card.dataset.messageCard === selectedMessage);
        });
    });
});
