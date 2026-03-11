const mario = document.getElementById('mario');
const gameContainer = document.getElementById('game-container');
const btnLeft = document.getElementById('btn-left');
const btnRight = document.getElementById('btn-right');
const btnJump = document.getElementById('btn-jump');
const btnDown = document.getElementById('btn-down');

let isJumping = false;
let isEnteringPipe = false;
let gameEnded = false;
let marioPosition = 100; // Starting horizontal position
let maxLevelWidth = 15800; // Limit right scrolling

// Movement states
let moveLeft = false;
let moveRight = false;
let moveDown = false;
const speed = 10;

// Camera Tracking
function updateCamera() {
    let cameraOffset = marioPosition - (window.innerWidth / 2) + 25; // Center Mario
    
    // Bounds for camera
    if (cameraOffset < 0) cameraOffset = 0;
    if (cameraOffset > maxLevelWidth - window.innerWidth + 200) {
        cameraOffset = maxLevelWidth - window.innerWidth + 200;
    }

    gameContainer.style.transform = `translateX(${-cameraOffset}px)`;
}

// Map of all pipe warp zones
// [zoneMin, zoneMax] -> { mode: 'overworld' or 'underground', targetX: destination }
const pipeZones = [
    // Entrance Pipes (Overworld -> Underground)
    { hitZone: [1600, 1660], mode: 'underground', dest: 6100 }, // Education
    { hitZone: [2100, 2160], mode: 'underground', dest: 8100 }, // Skills
    { hitZone: [2600, 2660], mode: 'underground', dest: 10100 }, // Projects
    { hitZone: [3100, 3160], mode: 'underground', dest: 12100 }, // Papers
    { hitZone: [3600, 3660], mode: 'underground', dest: 14100 }, // Certificates

    // Exit Pipes (Underground -> Overworld)
    { hitZone: [6970, 7030], mode: 'overworld', dest: 1650 }, // Return from Education
    { hitZone: [8970, 9030], mode: 'overworld', dest: 2150 }, // Return from Skills
    { hitZone: [11170, 11230], mode: 'overworld', dest: 2650 }, // Return from Projects
    { hitZone: [13170, 13230], mode: 'overworld', dest: 3150 }, // Return from Papers
    { hitZone: [15170, 15230], mode: 'overworld', dest: 3650 }, // Return from Certificates
];

function checkPipeEnter() {
    if (isEnteringPipe) return;

    for (const pipe of pipeZones) {
        if (marioPosition >= pipe.hitZone[0] && marioPosition <= pipe.hitZone[1]) {
            enterPipeSequence(pipe.mode, pipe.dest);
            break;
        }
    }
}

function enterPipeSequence(targetMode, targetX) {
    isEnteringPipe = true;
    mario.style.transition = 'bottom 1s linear, left 0s';
    mario.style.bottom = '40px'; // slide down slowly into pipe
    mario.style.zIndex = '4'; // behind the pipe

    setTimeout(() => {
        if (targetMode === "underground") {
            document.body.classList.add('underground-mode');
        } else {
            document.body.classList.remove('underground-mode');
        }
        
        marioPosition = targetX;
        mario.style.left = marioPosition + 'px';
        mario.style.bottom = '100px'; 
        updateCamera();

        // Drop in effect
        setTimeout(() => {
            isEnteringPipe = false;
            mario.style.transition = 'bottom 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            mario.style.zIndex = '100';
            moveDown = false; // Reset down state
        }, 300);
    }, 1000);
}

// Game Loop
function gameLoop() {
    if (isEnteringPipe || gameEnded) {
        if (!gameEnded) {
            requestAnimationFrame(gameLoop);
        }
        return;
    }

    if (moveLeft && marioPosition > 0) {
        marioPosition -= speed;
        mario.classList.add('mario-run');
        mario.style.transform = "scaleX(-1)"; // Face left
    } else if (moveRight && marioPosition < maxLevelWidth) {
        marioPosition += speed;
        mario.classList.add('mario-run');
        mario.style.transform = "scaleX(1)"; // Face right
    } else {
        mario.classList.remove('mario-run');
    }

    if (moveDown) {
        checkPipeEnter();
    }

    mario.style.left = marioPosition + 'px';
    updateCamera();
    
    // Check End Game
    if (marioPosition >= 4650 && !document.body.classList.contains('underground-mode')) {
        triggerEndGame();
        return; // Stop loop
    }

    requestAnimationFrame(gameLoop);
}

function triggerEndGame() {
    if (gameEnded) return;
    gameEnded = true;

    // Slide down flag
    const poleFlag = document.getElementById('pole-flag');
    if (poleFlag) {
        poleFlag.classList.add('lower');
    }

    // Wait a bit, then walk Mario right automatically
    setTimeout(() => {
        mario.classList.add('mario-run');
        mario.style.transform = "scaleX(1)";

        let walkInterval = setInterval(() => {
            marioPosition += 5;
            mario.style.left = marioPosition + 'px';
            updateCamera();

            if (marioPosition >= 5050) { // Walk past castle boundary visually
                clearInterval(walkInterval);
                mario.style.display = 'none'; // Enter castle
                showCelebration();
            }
        }, 50);
    }, 1000);
}

function showCelebration() {
    // Raise castle flag
    const castleFlag = document.getElementById('castle-flag');
    if (castleFlag) {
        castleFlag.classList.add('raise');
    }

    // Confetti and Screen
    setTimeout(() => {
        document.getElementById('thank-you-screen').style.display = 'block';
        fireConfetti();
    }, 1000);
}

function fireConfetti() {
    const colors = ['#e52521', '#0058f8', '#ffd700', '#00e000', '#fff'];
    for(let i=0; i < 100; i++) {
        let confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
        confetti.style.animationDelay = (Math.random() * 2) + 's';
        document.body.appendChild(confetti);
    }
}

gameLoop(); // Start loop

// Jumping
function jump() {
    if (isJumping || isEnteringPipe) return;
    
    isJumping = true;
    mario.classList.add('mario-jump');
    
    setTimeout(() => {
        mario.classList.remove('mario-jump');
        isJumping = false;
    }, 400); // Jump duration
}

// Keyboard controls
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        jump();
        // Prevent default space scroll
        e.preventDefault();
        
        // Hide start hint if it exists
        const hint = document.querySelector('.coin-block.blink');
        if(hint) hint.classList.remove('blink');
    }
    if (e.code === 'ArrowLeft') moveLeft = true;
    if (e.code === 'ArrowRight') moveRight = true;
    if (e.code === 'ArrowDown') moveDown = true;
});

document.addEventListener('keyup', (e) => {
    if (e.code === 'ArrowLeft') moveLeft = false;
    if (e.code === 'ArrowRight') moveRight = false;
    if (e.code === 'ArrowDown') moveDown = false;
});

// Mobile Controls
btnLeft.addEventListener('touchstart', (e) => { e.preventDefault(); moveLeft = true; });
btnLeft.addEventListener('touchend', (e) => { e.preventDefault(); moveLeft = false; });

btnRight.addEventListener('touchstart', (e) => { e.preventDefault(); moveRight = true; });
btnRight.addEventListener('touchend', (e) => { e.preventDefault(); moveRight = false; });

btnDown.addEventListener('touchstart', (e) => { e.preventDefault(); moveDown = true; });
btnDown.addEventListener('touchend', (e) => { e.preventDefault(); moveDown = false; });

btnJump.addEventListener('touchstart', (e) => { e.preventDefault(); jump(); });

// Handle mouse events for desktop testing of mobile buttons
btnLeft.addEventListener('mousedown', () => moveLeft = true);
btnLeft.addEventListener('mouseup', () => moveLeft = false);
btnLeft.addEventListener('mouseleave', () => moveLeft = false);

btnRight.addEventListener('mousedown', () => moveRight = true);
btnRight.addEventListener('mouseup', () => moveRight = false);
btnRight.addEventListener('mouseleave', () => moveRight = false);

if(btnDown) {
    btnDown.addEventListener('mousedown', () => moveDown = true);
    btnDown.addEventListener('mouseup', () => moveDown = false);
    btnDown.addEventListener('mouseleave', () => moveDown = false);
}

btnJump.addEventListener('mousedown', () => jump());
