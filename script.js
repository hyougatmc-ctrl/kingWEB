function updateHistory() {
    historyDiv.innerHTML = ''; // 一旦リセット
    history.forEach(name => {
        const span = document.createElement('span');
        span.textContent = name;
        span.style.animation = 'fadeInUp 0.4s ease';
        historyDiv.appendChild(span);
        historyDiv.appendChild(document.createTextNode(' → '));
    });
    if (historyDiv.lastChild) {
        historyDiv.removeChild(historyDiv.lastChild); // 最後の "→" を削除
    }
}

function flashBodyRed() {
    const body = document.getElementById('main-body');
    const original = body.style.backgroundColor;
    body.style.backgroundColor = 'red';
    setTimeout(() => {
        body.style.backgroundColor = original;
    }, 2000);
}

function handleInput() {
    flashBodyRed();
    // ...existing code...
}

function showWinEffect() {
    const effect = document.getElementById('win-effect');
    const winText = document.getElementById('win-text');
    effect.innerHTML = '';
    // 紙吹雪
    const colors = ['#ffd700', '#ff4081', '#40c4ff', '#69f0ae', '#fff176', '#ff8a65', '#b388ff'];
    const count = 60;
    for (let i = 0; i < count; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = (Math.random() * 0.7) + 's';
        confetti.style.width = confetti.style.height = (12 + Math.random() * 12) + 'px';
        effect.appendChild(confetti);
    }
    // 勝利テキスト
    const text = document.createElement('div');
    text.id = 'win-text';
    text.textContent = '🎉 勝利！🎉';
    effect.appendChild(text);

    effect.style.display = 'block';

    setTimeout(() => {
        effect.style.display = 'none';
        effect.innerHTML = '';
    }, 2500);
}

// 勝利判定部分でshowWinEffectを呼ぶ
function resetGame(msg) {
    if (msg && msg.includes('勝ち')) {
        showWinEffect();
    }
    // ...existing code...
}

// bot勝利判定部分
function botReply() {
    const botFirstChar = lastChar;
    const candidates = pokemonList.filter(name =>
        name[0] === botFirstChar && !alreadyUsed(name)
    );
    if (candidates.length === 0) {
        messageDiv.textContent = "あなたの勝ちです！botが返せません。";
        showWinEffect();
        return;
    }
    const botName = candidates[Math.floor(Math.random() * candidates.length)];
    history.push(botName);
    updateHistory();
    lastChar = getLastChar(botName);
    if (endsWithN(botName)) {
        messageDiv.textContent = `botの「${botName}」で「ン」で終わったのであなたの勝ち！`;
        showWinEffect();
        return;
    }
}

// 小さい文字→大きい文字変換マップ
const smallToLargeKana = {
    "ぁ": "あ",
    "ぃ": "い",
    "ぅ": "う",
    "ぇ": "え",
    "ぉ": "お",
    "ゃ": "や",
    "ゅ": "ゆ",
    "ょ": "よ",
    "ゎ": "わ",
    "ァ": "ア",
    "ィ": "イ",
    "ゥ": "ウ",
    "ェ": "エ",
    "ォ": "オ",
    "ャ": "ヤ",
    "ュ": "ユ",
    "ョ": "ヨ",
    "ヮ": "ワ",
    "っ": "つ",
    "ッ": "ツ"
};

function toLargeKana(ch) {
    return smallToLargeKana[ch] || ch;
}

function getLastChar(name) {
    // 促音や長音を除去して最後の文字を取得し、大きい文字に変換
    let ch = name[name.length - 1];
    if (ch === "ー" && name.length > 1) ch = name[name.length - 2];
    if ((ch === "ッ" || ch === "っ") && name.length > 1) ch = name[name.length - 2];
    ch = toLargeKana(ch);
    return ch;
}