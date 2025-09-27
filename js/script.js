const searchBar = document.getElementById("searchBar");
const videoCards = document.querySelectorAll(".video-card p");

searchBar.addEventListener("keyup", function() {
  let query = searchBar.value.toLowerCase();

  videoCards.forEach(card => {
    const text = card.textContent.toLowerCase();

    if (text.includes(query) && query !== "") {
      card.classList.add("highlight");
      card.parentElement.style.display = "block";
    } else {
      card.classList.remove("highlight");
      card.parentElement.style.display =
        text.includes(query) || query === "" ? "block" : "none";
    }
  });
});
