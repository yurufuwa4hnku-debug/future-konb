const game = document.getElementById("game");

let amount = 0;
let tapCount = 0;
let playing = true;
let stackCount = 0;
let timers = [];

/* 画面どこでもタップで昆布を落とす */
game.addEventListener("click", dropKonbu);

function dropKonbu(){

    if (!playing) return;

    tapCount++;

    for (let i = 0; i < 2; i++) {

        let img = document.createElement("img");
        img.src = "konbu.png";
        img.className = "konbu";

        const center = game.clientWidth / 2;
        const spread = Math.max(60 - stackCount * 0.25, 25);
        const x = center + (Math.random() * spread * 2 - spread);

        img.style.left = x + "px";
        img.style.top = "40px";

        /* ★ 昆布のサイズを 2.5倍に拡大 ★ */
        const baseSize = 22 * 2.5;      // 22px → 55px
        const randomSize = 12 * 2.5;    // 12px → 30px
        img.style.width = (baseSize + Math.random() * randomSize) + "px";

        img.style.transform = "rotate(" + (Math.random() * 60 - 30) + "deg)";

        game.appendChild(img);

        fall(img);
    }
}

function fall(img){

    let y = 40;

    const screenH = window.innerHeight;

    let baseGoal;

    if (screenH < 700) {
        baseGoal = screenH * 0.55;
    } else if (screenH < 900) {
        baseGoal = screenH * 0.60;
    } else {
        baseGoal = screenH * 0.65;
    }

    const heightOffset = Math.min(stackCount * 1.2, 50);
    const goal = baseGoal - heightOffset;

    const timer = setInterval(() => {

        y += 6;
        img.style.top = y + "px";

        if (y >= goal) {
            clearInterval(timer);
            stackCount++;
            amount++;
        }

    }, 16);

    timers.push(timer);
}

document.getElementById("finish").addEventListener("click", function (e) {
    e.stopPropagation();

    playing = false;

    let text = "";

    if (tapCount <= 10) {
        text = "控えめだね";
    } else if (tapCount <= 30) {
        text = "おいしそうだね";
    } else if (tapCount <= 50) {
        text = "疲れた日はこれぐらいいっちゃおう";
    } else {
        text = "塩分取りすぎだよ～";
    }

    document.getElementById("result").textContent = text;
    document.getElementById("retry").style.display = "inline-block";
});

document.getElementById("retry").addEventListener("click", function () {

    timers.forEach(t => clearInterval(t));
    timers = [];

    document.querySelectorAll(".konbu").forEach(k => k.remove());

    amount = 0;
    tapCount = 0;
    stackCount = 0;
    playing = true;

    document.getElementById("result").textContent = "";
    document.getElementById("retry").style.display = "none";
});
