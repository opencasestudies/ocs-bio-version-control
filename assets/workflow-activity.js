// create cards, each with an id and a relative path to an image
const cards = [
  { id: "receive-files", img: "img/receive-files.png", 
  url: "https://www.opencasestudies.org/ocs-bio-version-control/#motivation"},
  { id: "local-git", img: "img/local-git.png", 
  url: "https://www.opencasestudies.org/ocs-bio-version-control/#create-a-version-controlled-repository-for-your-project"},
  { id: "remote-github", img: "img/remote-github.png", 
  url: "https://www.opencasestudies.org/ocs-bio-version-control/#create-a-version-controlled-repository-for-your-project"},
  { id: "make-branch", img: "img/make-branch.png", 
  url: "https://www.opencasestudies.org/ocs-bio-version-control/#branches"},
  { id: "perform-analysis", img: "img/perform-analysis.png", 
  url: "https://www.opencasestudies.org/ocs-bio-version-control/#comparing-sample-sizes"},
  { id: "readme", img: "img/readme.png", 
  url: "https://www.opencasestudies.org/ocs-bio-version-control/#data-analysis"},
  { id: "push-remote", img: "img/push-remote.png", 
  url: "https://www.opencasestudies.org/ocs-bio-version-control/#data-analysis"},
  { id: "pull-request", img: "img/pull-request.png", 
  url: "https://www.opencasestudies.org/ocs-bio-version-control/#pull-requests"}
];

// function to shuffle the cards when they are put into the card bank 
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

// function to create card 
function createCard(card) {

  const div = document.createElement("div");

  div.className = "card";
  div.dataset.id = card.id;

  const img = document.createElement("img");

  img.src = card.img;
  img.alt = card.id;
  
  div.appendChild(img);
  
  const link = document.createElement("a");

  link.href = card.url;
  link.target = "_blank";
  link.className = "card-link";
  link.textContent = "ⓘ";
  
  div.appendChild(link);

  return div;
}

// function to reset all elements, shuffle cards in bank and clear dropzones 
function setupBoard() {

  const bank = document.getElementById("bank");

  bank.innerHTML = "";

  document
    .querySelectorAll(".dropzone")
    .forEach(z => {
      z.innerHTML = "";
      z.classList.remove(
        "correct",
        "incorrect"
      );
    });

  const shuffled = [...cards];

  shuffle(shuffled);

  shuffled.forEach(card => {
    bank.appendChild(createCard(card));
  });

}

// initialize drag-and-drop 
window.addEventListener("load", function() {

  setupBoard();

  Sortable.create(
    document.getElementById("bank"),
    {
      group: "workflow",
      animation: 150
    }
  );

  document
    .querySelectorAll(".dropzone")
    .forEach(zone => {

      Sortable.create(zone, {
        group: "workflow",
        animation: 150,
        
        onAdd(event) {

          const zone = event.to;
      
          if (zone.children.length > 1) {
      
            document
              .getElementById("bank")
              .appendChild(zone.firstElementChild);
      
          }
        }
      });
    });
});

// event handler, to check all dropzones to see if correct or incorrect 
document
.getElementById("check-btn")
.addEventListener("click", () => {

  let correct = 0;

  const zones =
    document.querySelectorAll(".dropzone");

  zones.forEach(zone => {

    zone.classList.remove(
      "correct",
      "incorrect"
    );

    const card =
      zone.querySelector(".card");

    if(!card) {

      zone.classList.add("incorrect");
      return;

    }

    if(
      card.dataset.id ===
      zone.dataset.correct
    ) {

      correct++;
      zone.classList.add("correct");

    } else {

      zone.classList.add("incorrect");

    }

  });

  const feedback =
    document.getElementById("feedback");

  const total = cards.length;
  
  if (correct === total) {
    feedback.innerHTML = "<p class='pass'>Perfect! All " + total +
      " positions are correct.</p>";
  } else {
    feedback.innerHTML =
      "<p class='fail'>" + correct + "/" + total +
      " positions are correct. Continue adjusting the workflow.</p>";
  }

});

// event handler, to reset the board 
document
.getElementById("reset-btn")
.addEventListener("click", () => {

  document
    .getElementById("feedback")
    .innerHTML = "";

  setupBoard();

});
