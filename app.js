
document.addEventListener("DOMContentLoaded", () => {
  let cards = document.querySelectorAll(".card");
  let selectedCards = [];
  let isChecking = false;
  let matchedCount = 0;
  const totalPairs = cards.length / 2;

  function shuffleCards() {
    // Collect image sources
    const imageSources = Array.from(cards).map(card =>
      card.querySelector("img").getAttribute("src")
    );

    // Shuffle image sources
    for (let i = imageSources.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [imageSources[i], imageSources[j]] = [imageSources[j], imageSources[i]];
    }

    // Reassign shuffled images
    cards.forEach((card, index) => {
      const img = card.querySelector("img");
      img.setAttribute("src", imageSources[index]);

      // Reset UI
      card.querySelector("img").classList.add("hide");
      card.querySelector(".text").classList.remove("hide");
      card.classList.remove("matched");
    });

    // Reset counters
    matchedCount = 0;
    selectedCards = [];
    isChecking = false;
  }

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      if (isChecking || selectedCards.includes(card) || card.classList.contains("matched")) return;
      if (selectedCards.length === 2) return;

      // Flip card
      const text = card.querySelector(".text");
      const img = card.querySelector("img");
      if (text) text.classList.add("hide");
      if (img) img.classList.remove("hide");

      selectedCards.push(card);

      if (selectedCards.length === 2) {
        isChecking = true;

        setTimeout(() => {
          const [card1, card2] = selectedCards;
          const src1 = card1.querySelector("img").getAttribute("src");
          const src2 = card2.querySelector("img").getAttribute("src");

          if (src1 === src2) {
            // Match found
            card1.classList.add("matched");
            card2.classList.add("matched");
            matchedCount++;
          } else {
            // Flip back
            card1.querySelector(".text").classList.remove("hide");
            card1.querySelector("img").classList.add("hide");

            card2.querySelector(".text").classList.remove("hide");
            card2.querySelector("img").classList.add("hide");
          }

          selectedCards = [];
          isChecking = false;

          // 🎯 If all pairs matched → shuffle
          if (matchedCount === totalPairs) {
            alert("🎉 You won the game!");
            setTimeout(() => {
              alert("All matched! Shuffling cards...");
              shuffleCards();
            }, 500);
          }
        }, 1000);
      }
    });
  });
});