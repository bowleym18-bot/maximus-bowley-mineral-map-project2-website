    let selectedImageBtn = null;
    let selectedInfoBtn = null;

    function selectButton(id) {
      const btn = document.querySelector(`button[data-id="${id}"]`);
      const parentBox = btn.parentElement;
      const isImage = parentBox.parentElement.classList.contains('right-column');
      const feedback = document.getElementById('feedback');

      // Clear previous 'wrong' highlights when clicking again
      document.querySelectorAll('.wrong').forEach(el => el.classList.remove('wrong'));

      if (isImage) {
        // Deselect previous image if a different one is clicked
        if (selectedImageBtn) selectedImageBtn.classList.remove('selected');
        selectedImageBtn = btn;
        btn.classList.add('selected');
      } else {
        // Deselect previous info box if a different one is clicked
        if (selectedInfoBtn) selectedInfoBtn.classList.remove('selected');
        selectedInfoBtn = btn;
        btn.classList.add('selected');
      }

      // Check for a match once one of each is selected
      if (selectedImageBtn && selectedInfoBtn) {
        const imageMatchValue = selectedImageBtn.parentElement.getAttribute('data-match');
        const infoMatchValue = selectedInfoBtn.parentElement.getAttribute('data-match');

        if (imageMatchValue === infoMatchValue) {
          // Correct Match (Bismuth is data-match="1")
          selectedImageBtn.classList.remove('selected');
          selectedInfoBtn.classList.remove('selected');
          
          selectedImageBtn.classList.add('correct');
          selectedInfoBtn.classList.add('correct');
          
          // Disable matched buttons
          selectedImageBtn.disabled = true;
          selectedInfoBtn.disabled = true;

          feedback.textContent = "✅ Correct! Bismuth is a metallic element.";
          feedback.style.color = "#28a745";
        } else {
          // Wrong Match (Benitoite is data-match="2")
          selectedImageBtn.classList.remove('selected');
          selectedInfoBtn.classList.remove('selected');
          
          selectedImageBtn.classList.add('wrong');
          selectedInfoBtn.classList.add('wrong');

          feedback.textContent = "❌ Incorrect. Try again!";
          feedback.style.color = "#dc3545";
        }

        // Reset selections for the next attempt
        selectedImageBtn = null;
        selectedInfoBtn = null;
      }
    }
function restartGame() {
      location.reload();
    }
/*
function selectButton(type) {

    if ('image1') {
      imageSelected = !imageSelected;
    }

    if (type === 'info') {
      infoSelected = !infoSelected;
    }

    const imageBtn = document.getElementById('imageBtn');
    const infoBtn = document.getElementById('infoBtn');

    {
      if (imageSelected) {
        imageBtn.classList.add('selected');
      }

      if (infoSelected) {
        infoBtn.classList.add('selected');
      }
    }
} 

let selectedImage = null;
let selectedInfo = null;
let score = 0;

const images = document.querySelectorAll(".image");
const infos = document.querySelectorAll(".info");

function selectItem(item, type) {

    if (item.classList.contains("correct")) return;

    if (type === "image") {

        images.forEach(img => {
            if (!img.classList.contains("correct")) {
                img.classList.remove("selected");
            }
        });

        selectedImage = item;
        item.classList.add("selected");

    } else {

        infos.forEach(info => {
            if (!info.classList.contains("correct")) {
                info.classList.remove("selected");
            }
        });

        selectedInfo = item;
        item.classList.add("selected");
    }

    checkMatch();
}

function checkMatch() {

    if (!selectedImage || !selectedInfo) return;

    const imageID = selectedImage.dataset.id;
    const infoID = selectedInfo.dataset.id;

    const message = document.getElementById("message");

    if (imageID === infoID) {

        selectedImage.classList.remove("selected");
        selectedInfo.classList.remove("selected");

        selectedImage.classList.add("correct");
        selectedInfo.classList.add("correct");

        message.style.color = "green";
        message.textContent = "✓ Correct! Great job!";

        score++;

        document.getElementById("score").textContent =
            "Correct Matches: " + score + " / 4";

        selectedImage = null;
        selectedInfo = null;

        if (score === 4) {
            message.textContent = "🎉 Congratulations! You matched everything!";
        }

    } else {

        selectedImage.classList.add("incorrect");
        selectedInfo.classList.add("incorrect");

        message.style.color = "red";
        message.textContent = "✗ Incorrect match! Try again.";

        setTimeout(() => {

            if (selectedImage) {
                selectedImage.classList.remove("incorrect", "selected");
            }

            if (selectedInfo) {
                selectedInfo.classList.remove("incorrect", "selected");
            }

            selectedImage = null;
            selectedInfo = null;

        }, 1000);
    }
}

images.forEach(img => {
    img.addEventListener("click", () => selectItem(img, "image"));
});

infos.forEach(info => {
    info.addEventListener("click", () => selectItem(info, "info"));
});

function resetGame() {

    score = 0;
    selectedImage = null;
    selectedInfo = null;

    document.querySelectorAll(".item").forEach(item => {
        item.classList.remove(
            "selected", "correct", "incorrect"
        );
    });

    document.getElementById("score").textContent =
        "Correct Matches: 0 / 4";

    const message = document.getElementById("message");
    message.style.color = "black";
    message.textContent = "Choose an image to begin!";
}

/*function checkAnswer(answer) {
  // Reset all boxes
  document.querySelectorAll(".info-box1")
    .forEach(box => {
      box.classList.remove("correct", "incorrect");
    });

  document.getElementById(answer)
    .classList.add("correct");
}

function checkAnswer(answer) {
  // Reset all boxes
  document.querySelectorAll(".info-box2")
    .forEach(box => {
      box.classList.remove("correct", "incorrect");
    });

  document.getElementById(answer)
    .classList.add("correct");
}

/*
const imageData = [
    {
        id: 1,
        name: "Gemstone Image 1.jpg",
        image: "file:///Users/maximusbowley/Documents/GitHub/maximus-bowley-mineral-map-project2-website/Gemstone%20Image%201.jpg",
        answer: "More of a metal than a crystal since it's a brittle, crystalline, white metal with a slight pink tinge."
    },
    {
        id: 2,
        name: "Gemstone Image 3.jpg",
        image: "file:///Users/maximusbowley/Documents/GitHub/maximus-bowley-mineral-map-project2-website/Gemstone%20Image%203.jpg",
        answer: "Can be mistaken for sapphire, but it is more valuable."
    },
    {
        id: 3,
        name: "Metal Image 1.jpg",
        image: "file:///Users/maximusbowley/Documents/GitHub/maximus-bowley-mineral-map-project2-website/Metal%20Image%201.jpg",
        answer: "There is an average of 0.2 milligrams in the human body."
    },
    {
        id: 4,
        name: "Metal Image 4.jpg",
        image: "file:///Users/maximusbowley/Documents/GitHub/maximus-bowley-mineral-map-project2-website/Metal%20Image%204.jpg",
        answer: "The go-to metal for artificial hip joints, dental implants, and bone pins."
    }
];

// 4 CORRECT ANSWERS + 16 INCORRECT ANSWERS

const correctAnswers = imageData.map(item => ({
    text: item.answer,
    correctId: item.id
}));

const incorrectAnswers = [
    "A busy city street",
    
];

let selectedImage = null;
let score = 0;
let matched = [];
let choices = [];

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

function startGame() {
    selectedImage = null;
    score = 0;
    matched = [];

    choices = shuffle([
        ...correctAnswers,
        ...incorrectAnswers.map(text => ({
            text,
            correctId: null
        }))
    ]);

    renderImages();
    renderAnswers();
    updateScore();

    document.getElementById("message").textContent =
        "Select an image to begin!";
}

function renderImages() {
    const container = document.getElementById("images");
    container.innerHTML = "";

    imageData.forEach(item => {
        const card = document.createElement("div");
        card.className = "image-card";

        if (matched.includes(item.id)) {
            card.classList.add("matched");
        }

        card.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <p>${item.name}</p>
        `;

        if (!matched.includes(item.id)) {
            card.style.cursor = "pointer";
            card.onclick = () => selectImage(item.id);
        }

        container.appendChild(card);
    });
}

function renderAnswers() {
    const container = document.getElementById("answers");
    container.innerHTML = "";

    choices.forEach((choice, index) => {
        const box = document.createElement("div");
        box.className = "answer";
        box.textContent = choice.text;

        if (choice.used) {
            box.classList.add("correct");
        } else {
            box.onclick = () => checkAnswer(index);
        }

        container.appendChild(box);
    });
}

function selectImage(id) {
    if (matched.includes(id)) return;

    selectedImage = id;

    document.getElementById("message").textContent =
        "Now select the matching information box.";

    renderImages();

    const cards = document.querySelectorAll(".image-card");
    const index = imageData.findIndex(item => item.id === id);

    cards[index].style.border = "4px solid #4285f4";
}

function checkAnswer(index) {
    if (selectedImage === null) {
        document.getElementById("message").textContent =
            "Please select an image first!";
        return;
    }

    const choice = choices[index];

    if (choice.used) return;

    if (choice.correctId === selectedImage) {
        score++;
        matched.push(selectedImage);
        choice.used = true;

        document.getElementById("message").style.color = "green";
        document.getElementById("message").textContent =
            "Correct! Well done!";

        selectedImage = null;
        renderImages();
        renderAnswers();
        updateScore();

        if (score === 4) {
            document.getElementById("message").textContent =
                "Congratulations! You matched all 4 images!";
        }

    } else {
        document.getElementById("message").style.color = "red";
        document.getElementById("message").textContent =
            "Incorrect! Try another information box.";

        const boxes = document.querySelectorAll(".answer");
        boxes[index].classList.add("wrong");

        setTimeout(() => {
            boxes[index]?.classList.remove("wrong");
        }, 700);
    }
}

function updateScore() {
    document.getElementById("score").textContent =
        "Score: " + score + " / 4";

    document.getElementById("progress").textContent =
        "Matches completed: " + score + " / 4";
}

function restartGame() {
    document.getElementById("message").style.color = "black";
    startGame();
}

startGame();

/*

</script>

const images = document.querySelectorAll('.clickable-img');
const infoBoxes = document.querySelectorAll('.info-box');

images.forEach(img => {
  img.addEventListener('click', () => {
    infoBoxes.forEach(box => box.classList.remove('active'));
    
    const targetId = img.getAttribute('data-info');
    
    const matchingBox = document.getElementById(targetId);
    if (matchingBox) {
      matchingBox.classList.add('active');
    }
}

function checkMatch() {
  if (selectedInfo && selectedImage) {
    const matchIdInfo = selectedInfo.getAttribute('data-match');
    const matchIdImage = selectedImage.getAttribute('data-match');

    if (matchIdInfo === matchIdImage) {
      // Correct Match
      selectedInfo.classList.add('matched');
      selectedImage.classList.add('matched');
      selectedInfo.classList.remove('selected');
      selectedImage.classList.remove('selected');
      
      feedback.textContent = 'Correct match!';
      selectedInfo = null;
      selectedImage = null;
    } else {
      // Wrong Match
      feedback.textContent = 'Not a match. Try again!';
      setTimeout(() => {
        selectedInfo.classList.remove('selected');
        selectedImage.classList.remove('selected');
        selectedInfo = null;
        selectedImage = null;
      }, 1000);
    }
  }
}

let selectedInfo = null;
let selectedImage = null;

const infoBoxes = document.querySelectorAll('.info-box');
const imageBoxes = document.querySelectorAll('.image-box');
const feedback = document.getElementById('feedback');

// Handle click on info boxes (left)
infoBoxes.forEach(box => {
  box.addEventListener('click', () => {
    if (box.classList.contains('matched')) return;

    infoBoxes.forEach(b => b.classList.remove('selected'));
    box.classList.add('selected');
    selectedInfo = box;

    checkMatch();
  });
});

// Handle click on image boxes (right)
imageBoxes.forEach(box => {
  box.addEventListener('click', () => {
    if (box.classList.contains('matched')) return;

    imageBoxes.forEach(b => b.classList.remove('selected'));
    box.classList.add('selected');
    selectedImage = box;

    checkMatch();
  });
});
