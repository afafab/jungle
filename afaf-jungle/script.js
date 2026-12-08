/* =========================================================
   Afaf's Jungle - JavaScript
   Click an animal (or press its key) to hear its sound.
   Background music starts when the page loads.
   ========================================================= */


/* ===================== 1. Variables ===================== */

// all the animal cards and all the keys in the keyboard map
const cards = document.querySelectorAll(".animal-card");
const keycaps = document.querySelectorAll(".keycap");

// elements we change from JavaScript
const bgMusic = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-btn");
const soundBanner = document.getElementById("sound-banner");
const nowPlaying = document.getElementById("now-playing");

// does the user want the music? (changes when the music button is clicked)
let musicOn = true;

// object that connects every keyboard key to its animal card
// example: keyMap["l"] = the lion card
const keyMap = {};

// remembers the timer of the bottom message, so we can restart it
let messageTimer;


/* ===================== 2. Build the key map (loop) ===================== */

// go over every card and save it in keyMap under its key
for (let card of cards) {

    /* ⭐ NOT LEARNED IN CLASS: dataset
       dataset reads the custom "data-..." attributes we wrote in the HTML.
       card.dataset.key reads data-key="l" from the card, and returns "l". */
    const key = card.dataset.key;
    keyMap[key] = card;
}


/* ===================== 3. Functions ===================== */

// plays the sound of one animal and shows the animation
function playAnimal(card) {
    const sound = card.querySelector("audio");
    const animalName = card.querySelector("h3").innerHTML;
    const animalSays = card.querySelector(".bubble").innerHTML;

    /* ⭐ NOT LEARNED IN CLASS: currentTime and play()
       currentTime = 0 moves the sound back to the beginning,
       so it plays from the start even if we click many times fast.
       play() starts playing the audio file. */
    sound.currentTime = 0;
    sound.play();

    // the card wiggles and shows its speech bubble
    /* ⭐ NOT LEARNED IN CLASS: classList
       classList.add() adds a CSS class to an element,
       classList.remove() takes it away. Here it adds the class "playing",
       and the CSS makes the card wiggle when it has that class. */
    card.classList.add("playing");

    /* ⭐ NOT LEARNED IN CLASS: setTimeout
       setTimeout(function, time) runs a function ONE time, after a delay.
       The time is in milliseconds: 700 = 0.7 seconds.
       Here it removes the animation after 0.7 seconds. */
    setTimeout(function () {
        card.classList.remove("playing");
    }, 700);

    pressKeycap(card.dataset.key);
    showMessage(animalName + " says " + animalSays);

    // if the music did not start yet, try again now (the user just clicked)
    tryStartMusic();
}

// makes the matching key in the keyboard map look pressed
function pressKeycap(key) {
    for (let keycap of keycaps) {
        if (keycap.dataset.key === key) {
            keycap.classList.add("pressed");
            setTimeout(function () {
                keycap.classList.remove("pressed");
            }, 200);
        }
    }
}

// shows a short message at the bottom of the screen
function showMessage(text) {
    nowPlaying.innerHTML = text;
    nowPlaying.classList.add("show");

    // if a message is already showing, cancel its old timer
    clearTimeout(messageTimer);
    messageTimer = setTimeout(function () {
        nowPlaying.classList.remove("show");
    }, 1800);
}

// tries to start the background music
function tryStartMusic() {
    if (musicOn === true && bgMusic.paused) {
        bgMusic.volume = 0.35;

        // browsers sometimes block music before the user clicks on the page.
        // .catch() runs only if the music was blocked: then we show the banner.
        bgMusic.play().catch(function () {
            soundBanner.classList.add("show");
        });
    }
}

// turns the music on or off (music button)
function toggleMusic() {
    if (musicOn === true) {
        musicOn = false;
        bgMusic.pause();
        musicBtn.innerHTML = "🔇";
        showMessage("Music off");
    } else {
        musicOn = true;
        tryStartMusic();
        musicBtn.innerHTML = "🔊";
        showMessage("Music on");
    }
}

// creates many small moving dots (fireflies or bubbles) with a loop
function createParticles(container, className, count) {
    for (let i = 0; i < count; i++) {

        /* ⭐ NOT LEARNED IN CLASS: createElement and appendChild
           createElement("span") creates a brand new HTML element in JavaScript.
           appendChild() puts it inside another element, so it shows on the page. */
        const dot = document.createElement("span");
        dot.className = className;

        /* ⭐ NOT LEARNED IN CLASS: Math.random()
           Math.random() returns a random number between 0 and 1.
           We use it so every dot gets a different place, size and speed. */
        const size = 4 + Math.random() * 10;
        dot.style.width = size + "px";
        dot.style.height = size + "px";
        dot.style.left = Math.random() * 100 + "%";
        dot.style.animationDuration = 5 + Math.random() * 7 + "s";
        dot.style.animationDelay = Math.random() * 6 + "s";

        container.appendChild(dot);
    }
}


// colors for the small fish in the lagoon
const fishColors = ["#ff7f50", "#ffd166", "#ff6fae", "#b6e35a", "#ffffff"];

// creates small fish that swim in the lagoon (decoration only, no sound)
function createFish(container, count) {
    for (let i = 0; i < count; i++) {
        const fish = document.createElement("span");
        fish.className = "fish";

        // every second fish swims to the left
        if (i % 2 === 0) {
            fish.classList.add("to-left");
        }

        /* ⭐ NOT LEARNED IN CLASS: Math.floor()
           Math.floor() rounds a number down (3.7 becomes 3).
           Together with Math.random() it picks a random place in the colors array. */
        const randomIndex = Math.floor(Math.random() * fishColors.length);
        fish.style.color = fishColors[randomIndex];

        // random size, height in the sea and speed for every fish
        const length = 22 + Math.random() * 20;
        fish.style.width = length + "px";
        fish.style.height = length / 2 + "px";
        fish.style.top = 10 + Math.random() * 80 + "%";
        fish.style.animationDuration = 12 + Math.random() * 12 + "s";

        // a negative delay = the fish is already in the middle of its swim when the page opens
        fish.style.animationDelay = -Math.random() * 20 + "s";

        container.appendChild(fish);
    }
}


/* ===================== 4. Events (eventListeners) ===================== */

// click on an animal card -> play its sound
for (let card of cards) {
    card.addEventListener("click", function () {
        playAnimal(card);
    });
}

// click on a key in the keyboard map -> play the animal of that key
for (let keycap of keycaps) {
    keycap.addEventListener("click", function () {
        const key = keycap.dataset.key;
        playAnimal(keyMap[key]);
    });
}

// press a key on the keyboard -> play the animal of that key
document.addEventListener("keydown", function (event) {

    // event.repeat is true when the key is held down: we play only once
    if (event.repeat) {
        return;
    }

    // toLowerCase() so that "L" and "l" both work
    const key = event.key.toLowerCase();

    // play only if this key belongs to an animal
    if (keyMap[key] !== undefined) {
        playAnimal(keyMap[key]);
    } else {
        tryStartMusic();
    }
});

// music button
musicBtn.addEventListener("click", toggleMusic);

// first click anywhere on the page -> start the music if it was blocked
document.addEventListener("click", tryStartMusic);

// when the music really starts -> hide the banner
bgMusic.addEventListener("play", function () {
    soundBanner.classList.remove("show");
});

// when the page finished loading -> start the music and create the effects
window.addEventListener("load", function () {
    tryStartMusic();
    createParticles(document.querySelector(".fireflies"), "firefly", 25);
    createParticles(document.querySelector(".bubbles"), "bubble-dot", 20);
    createFish(document.querySelector(".fish-school"), 12);
});