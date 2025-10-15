// Improved Dice Game script
(() => {
    const rollBtn = document.getElementById('rollBtn');
    const resetBtn = document.getElementById('resetBtn');
    const p1DiceWrap = document.getElementById('p1Dice');
    const p2DiceWrap = document.getElementById('p2Dice');
    const p1DiceImg = p1DiceWrap.querySelector('img');
    const p2DiceImg = p2DiceWrap.querySelector('img');
    const resultText = document.getElementById('resultText');
    const historyList = document.getElementById('historyList');
    const p1ScoreEl = document.getElementById('p1Score');
    const p2ScoreEl = document.getElementById('p2Score');
    const drawScoreEl = document.getElementById('drawScore');
    const doubleDiceCheckbox = document.getElementById('doubleDice');
    const soundToggle = document.getElementById('soundToggle');

    let scores = { p1: 0, p2: 0, draw: 0 };
    let history = [];

    // Preload simple sound
    const rollSound = new Audio();
    // use an included sound if exists, otherwise silent fallback
    rollSound.src = 'sounds/roll.mp3';
    rollSound.volume = 0.6;
    rollSound.load();

    function randDie() { return Math.floor(Math.random() * 6) + 1 }

    function setDiceImage(imgEl, value) {
        imgEl.src = `images/Dice${value}.jpg`;
        imgEl.alt = `dice ${value}`;
    }

    function addHistory(entry) {
        history.unshift(entry);
        if (history.length > 20) history.pop();
        renderHistory();
    }

    function renderHistory() {
        historyList.innerHTML = '';
        history.forEach(h => {
            const li = document.createElement('li');
            li.textContent = h;
            historyList.appendChild(li);
        });
    }

    function updateScoresUI() {
        p1ScoreEl.textContent = scores.p1;
        p2ScoreEl.textContent = scores.p2;
        drawScoreEl.textContent = scores.draw;
    }

    function rollOnce() {
        // animate
        p1DiceImg.classList.add('rolling');
        p2DiceImg.classList.add('rolling');
        if (soundToggle.checked) {
            // try to play sound (may be blocked until user interacts)
            rollSound.currentTime = 0;
            rollSound.play().catch(()=>{});
        }

        setTimeout(() => {
            const a = randDie();
            const b = randDie();
            setDiceImage(p1DiceImg, a);
            setDiceImage(p2DiceImg, b);

            p1DiceImg.classList.remove('rolling');
            p2DiceImg.classList.remove('rolling');

            let message = `P1: ${a} — P2: ${b}`;
            if (a > b) { scores.p1++; message += ' → Player 1 Wins'; }
            else if (b > a) { scores.p2++; message += ' → Player 2 Wins'; }
            else { scores.draw++; message += ' → Draw'; }

            resultText.textContent = message;
            addHistory(message + ` (${new Date().toLocaleTimeString()})`);
            updateScoresUI();
        }, 360);
    }

    function rollDouble() {
        // If doubleDice enabled, roll two dice for each player and sum
        p1DiceImg.classList.add('rolling');
        p2DiceImg.classList.add('rolling');
        if (soundToggle.checked) { rollSound.currentTime = 0; rollSound.play().catch(()=>{}); }

        setTimeout(() => {
            const a1 = randDie(); const a2 = randDie();
            const b1 = randDie(); const b2 = randDie();
            const a = a1 + a2; const b = b1 + b2;
            // pick images for the first die (visual) — show combined as small overlay? keep simple: show max die
            setDiceImage(p1DiceImg, Math.max(a1, a2));
            setDiceImage(p2DiceImg, Math.max(b1, b2));

            p1DiceImg.classList.remove('rolling');
            p2DiceImg.classList.remove('rolling');

            let message = `P1: ${a1}+${a2}=${a} — P2: ${b1}+${b2}=${b}`;
            if (a > b) { scores.p1++; message += ' → Player 1 Wins'; }
            else if (b > a) { scores.p2++; message += ' → Player 2 Wins'; }
            else { scores.draw++; message += ' → Draw'; }

            resultText.textContent = message;
            addHistory(message + ` (${new Date().toLocaleTimeString()})`);
            updateScoresUI();
        }, 450);
    }

    function onRoll() {
        if (doubleDiceCheckbox.checked) rollDouble();
        else rollOnce();
    }

    rollBtn.addEventListener('click', onRoll);
    resetBtn.addEventListener('click', () => {
        scores = { p1:0, p2:0, draw:0 };
        history = [];
        updateScoresUI();
        renderHistory();
        setDiceImage(p1DiceImg, 6);
        setDiceImage(p2DiceImg, 6);
        resultText.textContent = 'Reset — press Roll to start';
    });

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
        if (e.code === 'Space' || e.key.toLowerCase() === 'r') {
            e.preventDefault();
            onRoll();
        }
        if (e.key.toLowerCase() === 'c') {
            e.preventDefault();
            resetBtn.click();
        }
    });

    // Initialize UI
    updateScoresUI();
    renderHistory();
    // Make sure images exist; if not, fall back gracefully
    p1DiceImg.onerror = () => p1DiceImg.style.opacity = 0.6;
    p2DiceImg.onerror = () => p2DiceImg.style.opacity = 0.6;

})();