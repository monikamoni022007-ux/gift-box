function openGift() {
    document.getElementById("message").classList.remove("hidden");

    let music = document.getElementById("music");
    music.play();

    startHearts();
}

function startHearts() {
    const container = document.getElementById("hearts-container");

    setInterval(() => {
        let heart = document.createElement("div");
       const hearts = ["💖", "💗", "💓", "💞", "💕"];
       heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];

        heart.style.position = "absolute";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.bottom = "0px";
        heart.style.fontSize = (Math.random() * 20 + 15) + "px";
        heart.style.fontSize = "24px";

        container.appendChild(heart);

        // simple animation
        let position = 0;
        let move = setInterval(() => {
            position += 1.2;
            heart.style.bottom = position + "px";
            heart.style.opacity = 1 - position / 300;
            
            if (position > 300) {
                clearInterval(move);
            }
        }, 30);

    }, 300);
}