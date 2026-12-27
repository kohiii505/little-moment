
const girlBubble = document.getElementById("girlBubble");
const boyBubble = document.getElementById("boyBubble");

const girl = document.getElementById("girl");
const boy = document.getElementById("boy");

const chocolate = document.getElementById("chocolate");
const scene = document.querySelector(".scene");

const wait = ms =>
    new Promise(resolve => setTimeout(resolve, ms));

/* DIALOGUE */

function hideBubble(bubble) {
    bubble.style.opacity = "0";
    bubble.style.transform = "translateY(8px)";
}

function showBubble(bubble, message) {
    bubble.textContent = message;
    bubble.style.opacity = "1";
    bubble.style.transform = "translateY(0)";
}

async function dialogue(character, message, duration = 2200) {
    const current = character === "girl"
        ? girlBubble
        : boyBubble;

    const other = character === "girl"
        ? boyBubble
        : girlBubble;

    hideBubble(other);
    await wait(350);

    showBubble(current, message);
    await wait(duration);
}

/* CHOCOLATE */

function shrinkChocolate(amount) {
    chocolate.style.transform = `scaleX(${amount})`;
}

/* CHARACTER MOVEMENT */

function moveCharacters(girlPosition, boyPosition) {
    girl.style.transform = `translateX(${girlPosition}%)`;
    boy.style.transform = `translateX(${boyPosition}%)`;
}

/* FLOATING HEARTS */

function createHeart() {
    const heart = document.createElement("span");

    heart.textContent = "♥";
    heart.style.position = "absolute";
    heart.style.left = `${35 + Math.random() * 30}%`;
    heart.style.top = "55%";
    heart.style.fontSize = "24px";
    heart.style.color = "#c83250";
    heart.style.zIndex = "7";
    heart.style.pointerEvents = "none";
    heart.style.transition = "all 2s ease";

    scene.appendChild(heart);

    requestAnimationFrame(() => {
        heart.style.transform =
            `translate(${Math.random() * 70 - 35}px, -100px) scale(1.5)`;
        heart.style.opacity = "0";
    });

    setTimeout(() => heart.remove(), 2200);
}

/* COMPLETE SCENE */

async function startScene() {

    await wait(1200);

    await dialogue("girl", "nanuuu");
    await dialogue("boy", "yes, baby? ♡");

    await dialogue("girl", "you're eating all of ittt");
    shrinkChocolate(0.82);

    await dialogue("boy", "good girl, share with me.");

    shrinkChocolate(0.65);
    moveCharacters(8, -8);

    await dialogue("girl", "you're impossible.");

    await dialogue("boy", "but youuu love mee.");

    shrinkChocolate(0.45);

    await dialogue("girl", "hm. i want a mwah.");

    await dialogue("boy", "oh? just one, kohinoor?");

    await dialogue("girl", "maybe two.");

    await dialogue("boy", "anything for you, kali ♡");

    shrinkChocolate(0.15);

    await wait(600);

    hideBubble(girlBubble);
    hideBubble(boyBubble);

    moveCharacters(35, -35);

    await wait(1800);

    for (let i = 0; i < 10; i++) {
        createHeart();
        await wait(250);
    }

    await wait(1200);

    scene.classList.add("finished");
}

/* START */

window.addEventListener("load", () => {
    girlBubble.style.transition = "all 0.4s ease";
    boyBubble.style.transition = "all 0.4s ease";

    startScene();
});
