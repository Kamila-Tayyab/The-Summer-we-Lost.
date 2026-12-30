
// ==========================================
// THE SUMMER WE LOST
// Updated JavaScript - Loop Navigation
// ==========================================

// AUDIO SETTINGS

let currentAudio = null;
let soundEnabled = true;

const soundFiles = {
    bedroom: "sounds/bedroom.mp3",
    playground: "sounds/playground.mp3",
    shop: "sounds/shop.mp3",
    garden: "sounds/garden.mp3"
};

function startLocationSound(place) {
    stopLocationSound();

    if (!soundEnabled || !soundFiles[place]) return;

    currentAudio = new Audio(soundFiles[place]);
    currentAudio.loop = true;
    currentAudio.volume = 0.65;

    currentAudio.play().catch(error => {
        console.log("Sound could not play:", error);
    });
}

function stopLocationSound() {
    if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
        currentAudio = null;
    }
}

function toggleSound() {
    soundEnabled = !soundEnabled;

    if (currentAudio) {
        if (soundEnabled) {
            currentAudio.play().catch(() => {});
        } else {
            currentAudio.pause();
        }
    }

    addSoundButton();
}

function addSoundButton() {
    let button = document.getElementById("sound-toggle");

    if (!button) {
        button = document.createElement("button");
        button.id = "sound-toggle";
        button.onclick = toggleSound;
        document.body.appendChild(button);
    }

    button.textContent = soundEnabled ? "🔊 Sound On" : "🔇 Sound Off";
}


// ==========================================
// WELCOME SCREEN
// ==========================================

function showWelcome() {
    stopLocationSound();

    const content = document.querySelector(".content");
    document.querySelector(".welcome-screen")?.classList.add("show-welcome");

    content.innerHTML = `
        <p class="small-heading">A STORY OF FRIENDSHIP & MEMORIES</p>

        <h1>The Summer We Lost</h1>

        <p class="tagline">
            Some memories never really disappear.
            They just wait to be found.
        </p>

        <p class="introduction">
            A forgotten letter, an old neighbourhood,
            and a summer you thought you had forgotten.
            Are you ready to discover what happened?
        </p>

        <p class="project-credit">
            Designed and Developed by Kamila Tayyab<br>
            Digital Literature Project
        </p>

        <button onclick="showOpeningLetter()">
            Begin Your Adventure
        </button>
    `;
}


// ==========================================
// OPENING LETTER
// ==========================================

function showOpeningLetter() {
    stopLocationSound();

    const content = document.querySelector(".content");

    content.innerHTML = `
        <div class="scene letter-theme">

            <p class="small-heading">✦ A MESSAGE FROM THE PAST ✦</p>

            <h1>The Hidden Letter</h1>

            <p class="introduction">
                Someone has left a letter for you.
                Perhaps it's time to find out what's inside.
            </p>

            <div class="letter-stage" id="letter-stage">

                <div class="letter-paper">

                    <div class="letter-decoration">✦ ❦ ✦</div>

                    <p class="letter-date">A summer long ago...</p>

                    <h2>A Letter for You</h2>

                    <div class="letter-divider">❧</div>

                    <p>Dear Friend,</p>

                    <p>
                        Do you remember the summer when we promised
                        that we would never forget each other?
                    </p>

                    <p>
                        Time has passed, and things have changed.
                        But there is something waiting for you
                        in our old neighbourhood.
                    </p>

                    <p>
                        Visit the places where we made our memories.
                        You might discover that some things are
                        never truly lost.
                    </p>

                    <p class="letter-signature">
                        With love,<br>
                        Your Old Friend
                    </p>

                    <div class="letter-decoration">✦ ✧ ✦</div>

                    <button class="storybook-primary"
                        onclick="showIntroduction()">
                        Follow the Letter →
                    </button>

                    <button class="storybook-secondary"
                        onclick="showWelcome()">
                        ← Back to Cover
                    </button>

                </div>

                <div class="envelope">

                    <div class="envelope-back"></div>

                    <div class="envelope-flap"></div>

                    <div class="envelope-front"></div>

                    <div class="wax-seal">✉</div>

                </div>

            </div>

            <button id="open-letter-button"
                class="storybook-primary"
                onclick="openLetter()">
                💌 Open Your Letter
            </button>

        </div>
    `;
}
function openLetter() {

    const stage = document.getElementById("letter-stage");

    if (!stage || stage.classList.contains("opened")) {
        return;
    }

    stage.classList.add("opened");

    // Play the envelope-opening sound
    if (soundEnabled) {
        const openingSound = new Audio("sounds/letter-open.mp3");

        openingSound.volume = 0.75;

        openingSound.play().catch(error => {
            console.log("Letter sound could not play:", error);
        });
    }

    // Hide the open button after clicking
    const button = document.getElementById("open-letter-button");

    if (button) {
        button.style.display = "none";
    }
}


// ==========================================
// INTRODUCTION
// ==========================================

function showIntroduction() {

    const content = document.querySelector(".content");

    content.innerHTML = `
        <div class="scene intro-theme">

            <p class="small-heading">
                ✦ A JOURNEY THROUGH OLD MEMORIES ✦
            </p>

            <div class="intro-card">

                <div class="intro-decoration">🌼 ✧ 🌼</div>

                <h1>Back to Where It All Began</h1>

                <div class="intro-divider">❦</div>

                <p class="introduction">
                    The letter brings back memories you thought
                    you had forgotten.
                </p>

                <p>
                    You decide to return to your childhood
                    neighbourhood. The streets look familiar,
                    although everything seems a little different
                    now.
                </p>

                <p>
                    Four familiar places are waiting for you.
                    Each one holds a small piece of your past.
                </p>

                <p>
                    Perhaps exploring them will help you remember
                    the summer that changed everything.
                </p>

                <div class="intro-decoration">✧ 🌷 ✧</div>

                <button class="storybook-primary"
                    onclick="showMap()">
                    Let's Explore! →
                </button>

                <button class="storybook-secondary"
                    onclick="showOpeningLetter()">
                    ← Back to Letter
                </button>

            </div>

        </div>
    `;
}


// ==========================================
// NEIGHBOURHOOD MAP
// ==========================================

function showMap() {
    stopLocationSound();

    const content = document.querySelector(".content");
    document.querySelector(".welcome-screen")?.classList.remove("show-welcome");

    content.innerHTML = `
        <div class="map-container">

            <p class="small-heading">YOUR CHILDHOOD NEIGHBOURHOOD</p>

            <h1>Where Memories Live</h1>

            <p class="introduction">
                Choose a place to explore and discover
                the memories hidden within it.
            </p>

            <div class="map-image-container">

                <img
                    src="images/neighbourhood-map.png"
                    alt="Illustrated childhood neighbourhood map"
                    class="neighbourhood-map-image"
                >

                <button class="map-hotspot bedroom-pin"
                    onclick="visitLocation('bedroom')">
                    🛏️ Old Bedroom
                </button>

                <button class="map-hotspot playground-pin"
                    onclick="visitLocation('playground')">
                    ⚽ Playground
                </button>

                <button class="map-hotspot shop-pin"
                    onclick="visitLocation('shop')">
                    🍬 Corner Shop
                </button>

                <button class="map-hotspot garden-pin"
                    onclick="visitLocation('garden')">
                    🌷 Forgotten Garden
                </button>

            </div>

            <button class="back-story-button"
                onclick="showIntroduction()">
                ← Back to Story
            </button>

        </div>
    `;

    addSoundButton();
}


// ==========================================
// LOCATION INFORMATION
// ==========================================

const locations = {

    bedroom: {
        title: "The Old Bedroom",
        heading: "A Room Full of Memories",
        description:
            "You step into your old bedroom. Everything feels familiar. The little things around the room remind you of a time when life was simple."
    },

    playground: {
        title: "The School Playground",
        heading: "Those Carefree Days",
        description:
            "The old playground is still there. You remember the laughter, the games and the afternoons that never seemed to end."
    },

    shop: {
        title: "The Corner Shop",
        heading: "A Little Taste of Childhood",
        description:
            "The familiar little shop brings back memories of sweets, pocket money and the simple happiness of childhood."
    },

    garden: {
        title: "The Forgotten Garden",
        heading: "Something Is Waiting",
        description:
            "You reach the forgotten garden. This place holds another special memory. Something important is waiting to be discovered."
    }

};


// ==========================================
// LOOP NAVIGATION
// ==========================================

function exploreLinks(currentPlace) {

    const placeNames = {
        bedroom: "🛏️ Old Bedroom",
        playground: "⚽ Playground",
        shop: "🍬 Corner Shop",
        garden: "🌷 Forgotten Garden"
    };

    return `
        <div class="explore-section">

           <h2>✨ Off to Another Adventure! 🌈</h2>

<p>
    More memories are waiting around the corner.
    Where shall we wander next?
</p>

            <div class="memory-buttons">

                ${Object.entries(placeNames)
                    .filter(([place]) => place !== currentPlace)
                    .map(([place, label]) => `
                        <button onclick="visitLocation('${place}')">
                            ${label}
                        </button>
                    `).join("")}

            </div>

            <button class="back-story-button" onclick="showMap()">
                View Neighbourhood Map
            </button>

        </div>
    `;
}


// ==========================================
// VISIT A LOCATION
// ==========================================

function visitLocation(place) {

    const content = document.querySelector(".content");
    const location = locations[place];

    if (!location) return;

    startLocationSound(place);
    addSoundButton();

    // OLD BEDROOM

    if (place === "bedroom") {

        content.innerHTML = `
            <div class="scene bedroom-theme">

                <p class="small-heading">A PLACE FROM YOUR PAST</p>

                <h1>${location.heading}</h1>

                <p class="introduction">${location.description}</p>

                <h2>Look Around the Room</h2>

                <div class="memory-buttons">

                    <button onclick="showBedroomMemory('photo')">
                        Old Photograph
                    </button>

                    <button onclick="showBedroomMemory('teddy')">
                        Teddy Bear
                    </button>

                    <button onclick="showBedroomMemory('camera')">
                        Old Camera
                    </button>

                </div>

                <div id="bedroom-memory"></div>

                ${exploreLinks("bedroom")}

            </div>
        `;
    }

    // SCHOOL PLAYGROUND

    else if (place === "playground") {

        content.innerHTML = `
            <div class="scene playground-theme">

                <p class="small-heading">CHILDHOOD MEMORIES</p>

                <h1>${location.heading}</h1>

                <p class="introduction">${location.description}</p>

                <h2>What Would You Like to Play?</h2>

                <div class="memory-buttons">

                    <button onclick="playGame('football')">
                        ⚽ Football
                    </button>

                    <button onclick="playGame('hide')">
                        Hide and Seek
                    </button>

                    <button onclick="playGame('swing')">
                        Swings
                    </button>

                </div>

                <div id="playground-memory"></div>

                ${exploreLinks("playground")}

            </div>
        `;
    }

    // CORNER SHOP

    else if (place === "shop") {

        content.innerHTML = `
            <div class="scene shop-theme">

                <p class="small-heading">SWEET MEMORIES</p>

                <h1>${location.heading}</h1>

                <p class="introduction">${location.description}</p>

                <h2>Choose Your Favourite Treat</h2>

                <div class="memory-buttons">

                    <button onclick="shopMemory('chocolate')">
                        🍫 Chocolate
                    </button>

                    <button onclick="shopMemory('lollipop')">
                        🍭 Lollipop
                    </button>

                    <button onclick="shopMemory('candy')">
                        🍬 Candy
                    </button>

                </div>

                <div id="shop-memory"></div>

                ${exploreLinks("shop")}

            </div>
        `;
    }

    // FORGOTTEN GARDEN

    else if (place === "garden") {

        content.innerHTML = `
            <div class="scene garden-theme">

                <p class="small-heading">ANOTHER PIECE OF YOUR PAST</p>

                <h1>${location.heading}</h1>

                <p class="introduction">${location.description}</p>

                <p>
                    In the middle of the garden, you notice
                    a familiar little box.
                </p>

                <button onclick="openMemoryBox()">
                    Open the Memory Box
                </button>

                <div id="garden-memory"></div>

                ${exploreLinks("garden")}

            </div>
        `;
    }
}


// ==========================================
// BEDROOM MEMORIES
// ==========================================

function showBedroomMemory(object) {

    const memory = document.getElementById("bedroom-memory");

    const memories = {

        photo: `
            <h2>The Old Photograph</h2>
            <p>
                You find an old photograph of yourself and
                your childhood friends. Everyone is smiling.
                You remember how you believed those days
                would last forever.
            </p>
        `,

        teddy: `
            <h2>The Teddy Bear</h2>
            <p>
                Your old teddy bear is still sitting in
                the corner. You remember carrying it
                everywhere and imagining wonderful adventures.
            </p>
        `,

        camera: `
            <h2>The Old Camera</h2>
            <p>
                You remember taking pictures of everything.
                You wanted to save every little moment,
                never knowing how important those memories
                would become.
            </p>
        `

    };

    memory.innerHTML = memories[object];
}


// ==========================================
// PLAYGROUND ACTIVITIES
// ==========================================

function playGame(game) {

    const memory = document.getElementById("playground-memory");

    const memories = {

        football: `
            <h2>The Football Game</h2>
            <p>
                You remember running across the playground
                with your friends. Nobody cared who won.
                The best part was playing together.
            </p>
        `,

        hide: `
            <h2>Hide and Seek</h2>
            <p>
                You remember hiding behind the old tree
                while your friends searched everywhere.
                Those little moments made childhood special.
            </p>
        `,

        swing: `
            <h2>The Swings</h2>
            <p>
                You remember swinging higher and higher,
                laughing with your friends and imagining
                that you could touch the sky.
            </p>
        `

    };

    memory.innerHTML = memories[game];
}


// ==========================================
// CORNER SHOP MEMORIES
// ==========================================

function shopMemory(treat) {

    const memory = document.getElementById("shop-memory");

    const memories = {

        chocolate: `
            <h2>Your Favourite Chocolate</h2>
            <p>
                You remember saving your pocket money
                to buy chocolate and sharing it with
                your closest friends.
            </p>
        `,

        lollipop: `
            <h2>The Colourful Lollipop</h2>
            <p>
                You remember standing outside the shop,
                choosing your favourite flavour and
                taking your time to enjoy it.
            </p>
        `,

        candy: `
            <h2>A Handful of Candy</h2>
            <p>
                You remember buying sweets with your friends.
                It was such a small thing, but it made
                every afternoon feel special.
            </p>
        `

    };

    memory.innerHTML = memories[treat];
}


// ==========================================
// MEMORY BOX
// ==========================================

function openMemoryBox() {

    const memory = document.getElementById("garden-memory");

    memory.innerHTML = `
        <div class="memory-box">

            <h2>The Memory Box</h2>

            <p>
                Inside the box, you discover old photographs,
                folded letters and little things you had
                collected with your friends.
            </p>

            <p>
                At the bottom, there is one final letter.
                You slowly open it.
            </p>

            <h2>A Final Letter</h2>

            <p>Dear Friend,</p>

            <p>
                We may have grown up, moved away and
                followed different paths, but the memories
                we made will always belong to us.
            </p>

            <p>
                Growing up does not mean forgetting.
                It simply means carrying those beautiful
                moments with us wherever we go.
            </p>

            <p>
                Thank you for making that summer unforgettable.
            </p>

            <p>Your childhood friend.</p>

            <p>
                Your memories are still here. You can keep exploring
                the neighbourhood and revisit any place you choose.
            </p>

        </div>
    `;
}


// ==========================================
// START BUTTON
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    const startButton = document.getElementById("start-button");

    if (startButton) {
        startButton.onclick = showOpeningLetter;
    }

});




