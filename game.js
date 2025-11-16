// Digivice-Style Game Logic for SEA Monster V-Pet

// Game State
let gameState = {
    pet: null,
    level: 1,
    wins: 0,
    isPlaying: false,
    selectedAction: 0,
    currentScreen: 'game',
    gameTime: 'day',
    lastUpdate: Date.now(),
    battleState: null
};

let gameLoop = null;
const actions = ['feed', 'train', 'play', 'clean', 'sleep', 'battle', 'status', 'call', 'reset'];

// Initialize game on page load
window.addEventListener('DOMContentLoaded', () => {
    initGame();
});

// Initialize game
function initGame() {
    const savedGame = loadGame();

    if (savedGame && savedGame.pet) {
        gameState.pet = savedGame.pet;
        gameState.level = savedGame.pet.level || 1;
        gameState.wins = savedGame.pet.wins || 0;

        const minutesElapsed = getTimeElapsed(savedGame.timestamp);
        updateStatsForTimeElapsed(minutesElapsed);

        showGameScreen();
        startGameLoop();
        startAutoSave(gameState.pet);
    } else {
        showSelectionScreen();
    }

    updateTimeDisplay();
    setInterval(updateTimeDisplay, 60000);
    highlightSelectedAction();
}

// Show selection screen
function showSelectionScreen() {
    document.getElementById('selection-screen').classList.remove('hidden');
    document.getElementById('game-screen').classList.add('hidden');
    document.getElementById('battle-screen').classList.add('hidden');
}

// Show game screen
function showGameScreen() {
    gameState.currentScreen = 'game';
    document.getElementById('selection-screen').classList.add('hidden');
    document.getElementById('game-screen').classList.remove('hidden');
    document.getElementById('battle-screen').classList.add('hidden');
    updateUI();
}

// Show battle screen
function showBattleScreen() {
    gameState.currentScreen = 'battle';
    document.getElementById('selection-screen').classList.add('hidden');
    document.getElementById('game-screen').classList.add('hidden');
    document.getElementById('battle-screen').classList.remove('hidden');
}

// Select monster
function selectMonster(monsterType) {
    const monster = MONSTERS[monsterType];

    gameState.pet = {
        type: monsterType,
        name: monster.name,
        stage: 'baby',
        stats: {
            hunger: 80,
            happiness: 80,
            energy: 80,
            health: 100
        },
        experience: 0,
        age: 0,
        level: 1,
        wins: 0,
        lastFed: Date.now(),
        lastPlayed: Date.now(),
        lastCleaned: Date.now(),
        lastTrained: Date.now(),
        isSleeping: false,
        createdAt: Date.now()
    };

    gameState.level = 1;
    gameState.wins = 0;
    gameState.isPlaying = true;

    saveGame(gameState.pet);
    showGameScreen();
    startGameLoop();
    startAutoSave(gameState.pet);

    showNotification(`${monster.name} joined you!`);
}

// Navigation functions
function navigateLeft() {
    if (gameState.currentScreen !== 'game') return;

    gameState.selectedAction = (gameState.selectedAction - 1 + actions.length) % actions.length;
    highlightSelectedAction();
    playSound('beep');
}

function navigateRight() {
    if (gameState.currentScreen !== 'game') return;

    gameState.selectedAction = (gameState.selectedAction + 1) % actions.length;
    highlightSelectedAction();
    playSound('beep');
}

function executeAction() {
    if (gameState.currentScreen !== 'game') return;

    const action = actions[gameState.selectedAction];
    selectAction(action);
    playSound('select');
}

function highlightSelectedAction() {
    const items = document.querySelectorAll('.action-item');
    items.forEach((item, index) => {
        if (index === gameState.selectedAction) {
            item.classList.add('selected');
        } else {
            item.classList.remove('selected');
        }
    });
}

function selectAction(action) {
    gameState.selectedAction = actions.indexOf(action);
    highlightSelectedAction();

    switch(action) {
        case 'feed':
            feedPet();
            break;
        case 'train':
            trainPet();
            break;
        case 'play':
            playWithPet();
            break;
        case 'clean':
            cleanPet();
            break;
        case 'sleep':
            toggleSleep();
            break;
        case 'battle':
            startBattle();
            break;
        case 'status':
            showStatus();
            break;
        case 'call':
            callPet();
            break;
        case 'reset':
            resetGame();
            break;
    }
}

// Update stats for time elapsed
function updateStatsForTimeElapsed(minutesElapsed) {
    if (!gameState.pet || minutesElapsed <= 0) return;

    const monster = MONSTERS[gameState.pet.type];
    const decay = monster.baseStats;
    const cappedMinutes = Math.min(minutesElapsed, 1440);

    gameState.pet.stats.hunger = Math.max(0, gameState.pet.stats.hunger - (decay.hungerDecay * cappedMinutes));
    gameState.pet.stats.happiness = Math.max(0, gameState.pet.stats.happiness - (decay.happinessDecay * cappedMinutes));
    gameState.pet.stats.energy = Math.max(0, gameState.pet.stats.energy - (decay.energyDecay * cappedMinutes));

    if (gameState.pet.stats.hunger < 20 || gameState.pet.stats.happiness < 20) {
        gameState.pet.stats.health = Math.max(0, gameState.pet.stats.health - (0.1 * cappedMinutes));
    }

    saveGame(gameState.pet);
}

// Start game loop
function startGameLoop() {
    if (gameLoop) clearInterval(gameLoop);

    gameLoop = setInterval(() => {
        updateStats();
        updateUI();
        saveGame(gameState.pet);
    }, TIME_CONFIG.tickInterval);
}

// Update stats over time
function updateStats() {
    if (!gameState.pet || gameState.pet.isSleeping) return;

    const monster = MONSTERS[gameState.pet.type];
    const decay = monster.baseStats;

    gameState.pet.stats.hunger = Math.max(0, gameState.pet.stats.hunger - decay.hungerDecay);
    gameState.pet.stats.happiness = Math.max(0, gameState.pet.stats.happiness - decay.happinessDecay);
    gameState.pet.stats.energy = Math.max(0, gameState.pet.stats.energy - decay.energyDecay);

    if (gameState.pet.stats.hunger < 20 || gameState.pet.stats.happiness < 20) {
        gameState.pet.stats.health = Math.max(0, gameState.pet.stats.health - 0.5);
    } else if (gameState.pet.stats.health < 100) {
        gameState.pet.stats.health = Math.min(100, gameState.pet.stats.health + 0.2);
    }

    gameState.pet.age += 1;
    checkEvolution();

    if (gameState.pet.stats.hunger < 20) showNotification('Hungry!');
    if (gameState.pet.stats.happiness < 20) showNotification('Unhappy!');
    if (gameState.pet.stats.energy < 20) showNotification('Tired!');
}

// Check for evolution
function checkEvolution() {
    const currentStage = gameState.pet.stage;
    let newStage = currentStage;

    if (gameState.pet.experience >= GROWTH_STAGES.elder.expRequired && currentStage !== 'elder') {
        newStage = 'elder';
    } else if (gameState.pet.experience >= GROWTH_STAGES.adult.expRequired && currentStage === 'baby') {
        newStage = 'adult';
    }

    if (newStage !== currentStage) {
        gameState.pet.stage = newStage;
        showNotification(`Evolved to ${GROWTH_STAGES[newStage].name}!`);
        createParticleEffect('⭐');
        gameState.level = Math.min(99, gameState.level + 1);
    }
}

// Pet interactions
function feedPet() {
    if (!gameState.pet) return;

    if (gameState.pet.stats.hunger >= 95) {
        showNotification('Already full!');
        return;
    }

    gameState.pet.stats.hunger = Math.min(100, gameState.pet.stats.hunger + 25);
    gameState.pet.stats.happiness = Math.min(100, gameState.pet.stats.happiness + 5);
    gameState.pet.experience += 5;

    showNotification('Fed!');
    addPetExpression('😋');
    createParticleEffect('🍖');
    updateUI();
    saveGame(gameState.pet);
}

function trainPet() {
    if (!gameState.pet) return;

    if (gameState.pet.stats.energy < 20) {
        showNotification('Too tired!');
        return;
    }

    gameState.pet.stats.energy = Math.max(0, gameState.pet.stats.energy - 25);
    gameState.pet.stats.hunger = Math.max(0, gameState.pet.stats.hunger - 10);
    gameState.pet.experience += 20;
    gameState.pet.stats.health = Math.min(100, gameState.pet.stats.health + 5);

    showNotification('Training!');
    addPetExpression('💪');
    createParticleEffect('💥');
    updateUI();
    saveGame(gameState.pet);
}

function playWithPet() {
    if (!gameState.pet) return;

    if (gameState.pet.stats.energy < 15) {
        showNotification('Too tired!');
        return;
    }

    gameState.pet.stats.happiness = Math.min(100, gameState.pet.stats.happiness + 25);
    gameState.pet.stats.energy = Math.max(0, gameState.pet.stats.energy - 15);
    gameState.pet.experience += 10;

    showNotification('Playing!');
    addPetExpression('😄');
    createParticleEffect('✨');

    document.getElementById('pet-sprite').classList.add('happy');
    setTimeout(() => {
        document.getElementById('pet-sprite').classList.remove('happy');
    }, 800);

    updateUI();
    saveGame(gameState.pet);
}

function cleanPet() {
    if (!gameState.pet) return;

    gameState.pet.stats.happiness = Math.min(100, gameState.pet.stats.happiness + 10);
    gameState.pet.stats.health = Math.min(100, gameState.pet.stats.health + 10);
    gameState.pet.experience += 5;

    showNotification('Cleaned!');
    addPetExpression('✨');
    createParticleEffect('💧');
    updateUI();
    saveGame(gameState.pet);
}

function toggleSleep() {
    if (!gameState.pet) return;

    if (gameState.pet.isSleeping) {
        gameState.pet.isSleeping = false;
        gameState.pet.stats.energy = 100;
        showNotification('Woke up!');
        document.getElementById('pet-sprite').classList.remove('sleeping');
    } else {
        gameState.pet.isSleeping = true;
        showNotification('Sleeping...');
        addPetExpression('💤');
        document.getElementById('pet-sprite').classList.add('sleeping');
    }

    updateUI();
    saveGame(gameState.pet);
}

function callPet() {
    if (!gameState.pet) return;

    const responses = [
        '!',
        '?',
        '♪',
        '♥',
        '★'
    ];

    const response = responses[Math.floor(Math.random() * responses.length)];
    addPetExpression(response);
    showNotification('Called pet!');

    document.getElementById('pet-sprite').classList.add('happy');
    setTimeout(() => {
        document.getElementById('pet-sprite').classList.remove('happy');
    }, 500);
}

function showStatus() {
    if (!gameState.pet) return;

    const monster = MONSTERS[gameState.pet.type];
    const menu = document.getElementById('menu-overlay');
    const content = document.getElementById('menu-content');
    const title = document.getElementById('menu-title');

    title.textContent = 'STATUS';

    content.innerHTML = `
        <div class="menu-item">
            <strong>Name:</strong> ${gameState.pet.name}
        </div>
        <div class="menu-item">
            <strong>Type:</strong> ${monster.origin}
        </div>
        <div class="menu-item">
            <strong>Stage:</strong> ${GROWTH_STAGES[gameState.pet.stage].name}
        </div>
        <div class="menu-item">
            <strong>Level:</strong> ${gameState.level}
        </div>
        <div class="menu-item">
            <strong>Age:</strong> ${Math.floor(gameState.pet.age / 60)} days
        </div>
        <div class="menu-item">
            <strong>Wins:</strong> ${gameState.wins}
        </div>
        <div class="menu-item">
            <strong>EXP:</strong> ${gameState.pet.experience}
        </div>
    `;

    menu.classList.remove('hidden');
}

function closeMenu() {
    document.getElementById('menu-overlay').classList.add('hidden');
}

// Battle System
function startBattle() {
    if (!gameState.pet) return;

    if (gameState.pet.stats.health < 30) {
        showNotification('Too weak!');
        return;
    }

    if (gameState.pet.stats.energy < 30) {
        showNotification('Too tired!');
        return;
    }

    const enemyTypes = ['👹', '👺', '💀', '👽', '🤖'];
    const enemy = {
        sprite: enemyTypes[Math.floor(Math.random() * enemyTypes.length)],
        hp: 50 + (gameState.level * 10),
        maxHp: 50 + (gameState.level * 10),
        attack: 10 + (gameState.level * 2)
    };

    gameState.battleState = {
        enemy: enemy,
        petHp: gameState.pet.stats.health,
        turn: 'player',
        defending: false
    };

    updateBattleUI();
    showBattleScreen();
    addBattleLog('Battle start!');
}

function updateBattleUI() {
    if (!gameState.battleState) return;

    const monster = MONSTERS[gameState.pet.type];
    document.getElementById('battle-pet-sprite').textContent = monster.stages[gameState.pet.stage];
    document.getElementById('battle-pet-hp').textContent = Math.round(gameState.battleState.petHp);
    document.getElementById('battle-enemy-sprite').textContent = gameState.battleState.enemy.sprite;
    document.getElementById('battle-enemy-hp').textContent = Math.round(gameState.battleState.enemy.hp);
}

function addBattleLog(message) {
    const log = document.getElementById('battle-log');
    log.textContent = message;
}

function battleAttack() {
    if (!gameState.battleState || gameState.battleState.turn !== 'player') return;

    const damage = 15 + (gameState.level * 3) + Math.floor(Math.random() * 10);
    gameState.battleState.enemy.hp -= damage;

    addBattleLog(`Attack! ${damage} damage!`);

    if (gameState.battleState.enemy.hp <= 0) {
        battleWin();
        return;
    }

    setTimeout(enemyTurn, 1000);
}

function battleDefend() {
    if (!gameState.battleState || gameState.battleState.turn !== 'player') return;

    gameState.battleState.defending = true;
    addBattleLog('Defending...');
    setTimeout(enemyTurn, 1000);
}

function battleSpecial() {
    if (!gameState.battleState || gameState.battleState.turn !== 'player') return;

    if (gameState.pet.stats.energy < 20) {
        addBattleLog('Not enough energy!');
        return;
    }

    const damage = 25 + (gameState.level * 5) + Math.floor(Math.random() * 15);
    gameState.battleState.enemy.hp -= damage;
    gameState.pet.stats.energy -= 20;

    addBattleLog(`Special! ${damage} damage!`);

    if (gameState.battleState.enemy.hp <= 0) {
        battleWin();
        return;
    }

    setTimeout(enemyTurn, 1000);
}

function battleRun() {
    if (!gameState.battleState) return;

    if (Math.random() < 0.7) {
        addBattleLog('Escaped!');
        setTimeout(() => {
            gameState.battleState = null;
            showGameScreen();
        }, 1500);
    } else {
        addBattleLog('Could not escape!');
        setTimeout(enemyTurn, 1000);
    }
}

function enemyTurn() {
    if (!gameState.battleState) return;

    gameState.battleState.turn = 'enemy';

    let damage = gameState.battleState.enemy.attack + Math.floor(Math.random() * 5);
    if (gameState.battleState.defending) {
        damage = Math.floor(damage / 2);
        gameState.battleState.defending = false;
    }

    gameState.battleState.petHp -= damage;
    addBattleLog(`Enemy attacks! ${damage} damage!`);
    updateBattleUI();

    if (gameState.battleState.petHp <= 0) {
        battleLose();
        return;
    }

    gameState.battleState.turn = 'player';
}

function battleWin() {
    gameState.wins += 1;
    gameState.pet.wins = gameState.wins;
    gameState.pet.experience += 30 + (gameState.level * 5);
    gameState.pet.stats.energy = Math.max(0, gameState.pet.stats.energy - 20);

    addBattleLog('Victory!');
    createParticleEffect('🎉');

    setTimeout(() => {
        gameState.battleState = null;
        showGameScreen();
        showNotification('Won battle!');
        updateUI();
        saveGame(gameState.pet);
    }, 2000);
}

function battleLose() {
    gameState.pet.stats.health = Math.max(1, gameState.battleState.petHp);
    gameState.pet.stats.happiness = Math.max(0, gameState.pet.stats.happiness - 20);

    addBattleLog('Defeated...');

    setTimeout(() => {
        gameState.battleState = null;
        showGameScreen();
        showNotification('Lost battle...');
        updateUI();
        saveGame(gameState.pet);
    }, 2000);
}

// Update UI
function updateUI() {
    if (!gameState.pet) return;

    const monster = MONSTERS[gameState.pet.type];
    const stage = gameState.pet.stage;

    document.getElementById('pet-icon').textContent = monster.stages[stage];
    document.getElementById('pet-name-label').textContent = gameState.pet.name;
    document.getElementById('pet-stage').textContent = GROWTH_STAGES[stage].name;

    updateStatBar('health', gameState.pet.stats.health);
    updateStatBar('hunger', gameState.pet.stats.hunger);
    updateStatBar('happiness', gameState.pet.stats.happiness);
    updateStatBar('energy', gameState.pet.stats.energy);

    const nextStage = getNextStage(stage);
    const expRequired = nextStage ? GROWTH_STAGES[nextStage].expRequired : gameState.pet.experience;
    const expPercent = (gameState.pet.experience / expRequired) * 100;
    document.getElementById('exp-bar').style.width = Math.min(100, expPercent) + '%';
    document.getElementById('exp-value').textContent = gameState.pet.experience;

    document.getElementById('pet-age').textContent = Math.floor(gameState.pet.age / 60);
    document.getElementById('wins').textContent = gameState.wins;
    document.getElementById('level').textContent = gameState.level;

    updatePetMood();
}

function updateStatBar(stat, value) {
    const bar = document.getElementById(stat + '-bar');
    const valueLabel = document.getElementById(stat + '-value');

    bar.style.width = value + '%';
    valueLabel.textContent = Math.round(value);
}

function updatePetMood() {
    const sprite = document.getElementById('pet-sprite');
    const avgStats = (gameState.pet.stats.happiness + gameState.pet.stats.health) / 2;

    sprite.classList.remove('happy', 'sad');

    if (avgStats >= 70) {
        sprite.classList.add('happy');
    } else if (avgStats < 40) {
        sprite.classList.add('sad');
    }
}

function getNextStage(currentStage) {
    const stages = ['egg', 'baby', 'adult', 'elder'];
    const currentIndex = stages.indexOf(currentStage);
    return currentIndex < stages.length - 1 ? stages[currentIndex + 1] : null;
}

function addPetExpression(emoji) {
    const expression = document.getElementById('pet-expression');
    expression.textContent = emoji;
    expression.style.opacity = '1';

    setTimeout(() => {
        expression.style.opacity = '0';
    }, 2000);
}

function createParticleEffect(emoji) {
    const environment = document.getElementById('environment');
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.textContent = emoji;
    particle.style.left = (Math.random() * 60 + 20) + '%';
    particle.style.top = '50%';

    environment.appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, 1500);
}

function showNotification(message) {
    const notification = document.getElementById('notification');
    const text = document.getElementById('notification-text');

    text.textContent = message;
    notification.classList.remove('hidden');

    setTimeout(() => {
        notification.classList.add('hidden');
    }, 2500);
}

function updateTimeDisplay() {
    const now = new Date();
    const hour = now.getHours();

    if (hour >= TIME_CONFIG.nightStart || hour < TIME_CONFIG.dayStart) {
        gameState.gameTime = 'night';
        document.getElementById('game-time').textContent = 'NIGHT';
        document.getElementById('environment').classList.add('night');
    } else {
        gameState.gameTime = 'day';
        document.getElementById('game-time').textContent = 'DAY';
        document.getElementById('environment').classList.remove('night');
    }
}

function resetGame() {
    if (confirm('Reset game?')) {
        stopAutoSave();
        deleteSave();
        gameState.pet = null;
        gameState.level = 1;
        gameState.wins = 0;

        if (gameLoop) clearInterval(gameLoop);

        showSelectionScreen();
        showNotification('Game reset!');
    }
}

function playSound(type) {
    // Placeholder for sound effects
    // In a full implementation, this would play actual sounds
}

// Handle page visibility
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        if (gameState.pet) saveGame(gameState.pet);
    } else {
        const savedGame = loadGame();
        if (savedGame && gameState.pet) {
            const minutesElapsed = getTimeElapsed(savedGame.timestamp);
            if (minutesElapsed > 0) {
                updateStatsForTimeElapsed(minutesElapsed);
                updateUI();
            }
        }
    }
});

// Save before unload
window.addEventListener('beforeunload', () => {
    if (gameState.pet) saveGame(gameState.pet);
});
