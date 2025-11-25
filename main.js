// 要素取得
const timeButtons = document.querySelectorAll(".time-btn");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");
const autoLoop = document.getElementById("autoLoop");
const effectOn = document.getElementById("effectOn");

const plantImg = document.getElementById("plantImage");
const statusText = document.getElementById("statusText");

// 成長画像（flower00.png は初期画像として別管理）
const plantImages = [
    "images/flower01.png",
    "images/flower02.png",
    "images/flower03.png",
    "images/flower04.png",
    "images/flower05.png"
];

// 成長テキスト
const plantTexts = [
    "種をまこう！",
    "お水をあげよう！",
    "芽が出たよ",
    "つぼみがでたよ！",
    "お花が咲いた！"
];

const seGrow = new Audio("sound/sound01.mp3"); 

function playSE(audio) {
    if (!effectOn.checked) return;
    audio.currentTime = 0;
    audio.play();
}

let selectedMinutes = 0;
let durationMs = 0;
let timerId = null;
let startTime = 0;
let elapsedTimeOnStop = 0;

// 時間ボタン
timeButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        selectedMinutes = Number(btn.dataset.min);
        durationMs = selectedMinutes * 60 * 1000;
        resetTimer();
        statusText.textContent = `選んだのは ${selectedMinutes} 分だよ`;
    });
});

// 成長更新
function updateGrowth() {
    const now = Date.now();
    let currentElapsed = (now - startTime) + elapsedTimeOnStop;

    if (currentElapsed > durationMs) currentElapsed = durationMs;

    const progress = currentElapsed / durationMs;

    const step = Math.min(
        Math.floor(progress * plantImages.length),
        plantImages.length - 1
    );

    plantImg.src = plantImages[step];
    statusText.textContent = plantTexts[step];

    if (step === plantImages.length - 1 && lastStep !== step) {
        playSE(seGrow);
    }

    lastStep = step;

    if (currentElapsed >= durationMs) {
        clearInterval(timerId);
        timerId = null;
    }
}


// スタート
function startTimer() {
    if (!selectedMinutes) {
        alert("時間を選んでね！");
        return;
    }
    if (timerId !== null) return;

    startTime = Date.now();
    timerId = setInterval(updateGrowth, 200);
}

// ストップ
function stopTimer() {
    if (timerId) {
        clearInterval(timerId);
        timerId = null;
        elapsedTimeOnStop += Date.now() - startTime;
        statusText.textContent += "（一時停止）";
    }
}

// リセット
function resetTimer() {
    clearInterval(timerId);
    timerId = null;
    startTime = 0;
    elapsedTimeOnStop = 0;

    plantImg.src = "images/flower00.png";
    statusText.textContent = "成長待ちだよ";
}

// イベント設定
startBtn.onclick = startTimer;
stopBtn.onclick = stopTimer;
resetBtn.onclick = resetTimer;

document.addEventListener("DOMContentLoaded", () => {
    resetTimer();
});
