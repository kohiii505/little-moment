
/* =================================
   A LITTLE MOMENT ♡
   Complete animation sequence
================================= */

const girlBubble = document.getElementById("girlBubble");
const boyBubble = document.getElementById("boyBubble");

const girl = document.getElementById("girl");
const boy = document.getElementById("boy");

const chocolate = document.getElementById("chocolate");
const ending = document.getElementById("ending");
const scene = document.querySelector(".scene");

const wait = (milliseconds) =>
    new Promise(resolve => setTimeout(resolve, milliseconds));

/* SPEECH BUBBLE CONTROL */

function showBubble(bubble, message) {
    bubble.textContent = message;
    bubble.style.opacity = "1";
    bubble.style.transform = "translateY(0)";
}

function hideBubble(bubble) {
    bubble.style.opacity = "0";
    bubble.style.transform = "translateY(8px)";
}

async function dialogue(from, message, duration = 2200) {
    const bubble = from === "girl" ? girlBubble : boyBubble;
    const otherBubble = from === "girl" ? boyBubble : girlBubble;

    hideBubble(otherBubble);

    await wait(350);

    showBubble(bubble, message);

    await wait(duration);
}

/* CHOCOLATE ANIMATION */

function shrinkChocolate(amount) {
    chocolate.style.transition = "transform 1.2s ease";
    chocolate.style.transform = `scaleX(${amount})`;
}

/* CHARACTER MOVEMENT */

function moveCharacters(girlDistance, boyDistance) {
    girl.style.transition = "transform 1.5s ease";
    boy.style.transition = "transform 1.5s ease";

    girl.style.transform = `translateX(${girlDistance}%)`;
    boy.style.transform = `translateX(${boyDistance}%)`;
}

/* LITTLE HEART EFFECT */

function createHeart() {
    const heart = document.createElement("span");

    heart.textContent = "♥";
    heart.style.position = "absolute";
    heart.style.left = `${35 + Math.random() * 30}%`;
    heart.style.top = "55%";
    heart.style.fontSize = `${16 + Math.random() * 14}px`;
    heart.style.color = "#c83250";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "7";
    heart.style.transition = "all 2s ease";

    scene.appendChild(heart);

    requestAnimationFrame(() => {
        heart.style.transform =
            `translate(${Math.random() * 70 - 35}px, -100px) scale(1.5)`;
        heart.style.opacity = "0";
    });

    setTimeout(() => heart.remove(), 2200);
}

/* MAIN SCENE */

async function startScene() {

    await wait(1000);

    // First conversation
    await dialogue("girl", "nanuuu");
    await dialogue("boy", "yes, baby? ♡");

    // Sharing the chocolate
    await dialogue("girl", "you're eating all of ittt");
    shrinkChocolate(0.82);

    await dialogue("boy", "good girl, share with me.");

    // Getting closer
    shrinkChocolate(0.65);
    moveCharacters(8, -8);

    await dialogue("girl", "you're impossible.");

    await dialogue("boy", "but youuu love mee.");

    // The mwah conversation
    shrinkChocolate(0.45);

    await dialogue("girl", "hm. i want a mwah.");

    await dialogue("boy", "oh? just one, kohinoor?");

    await dialogue("girl", "maybe two.");

    await dialogue("boy", "anything for you, kali ♡");

    // The chocolate is almost gone
    shrinkChocolate(0.15);

    await wait(500);

    hideBubble(girlBubble);
    hideBubble(boyBubble);

    // They move towards each other
    moveCharacters(45, -45);

    await wait(1700);

    // Final kiss scene
    scene.classList.add("kiss");

    for (let i = 0; i < 8; i++) {
        createHeart();
        await wait(250);
    }

    await wait(1800);

    // Final message
    scene.classList.add("finished");

}

/* START WHEN PAGE LOADS */

window.addEventListener("load", () => {
    girlBubble.style.transition = "all 0.4s ease";
    boyBubble.style.transition = "all 0.4s ease";

    startScene();
});
