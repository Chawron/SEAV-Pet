// Main Game Logic for SEA Monster V-Pet

// Game State
let gameState = {
    pet: null,
    coins: 100,
    isPlaying: false,
    achievements: [...ACHIEVEMENTS],
    gameTime: 'day',
    lastUpdate: Date.now()
};

let gameLoop = null;

// Initialize game on page load
window.addEventListener('DOMContentLoaded', () => {
    initGame();
});

// Initialize game
function initGame() {
    // Try to load saved game
    const savedGame = loadGame();

    if (savedGame && savedGame.pet) {
        // Load existing pet
        gameState.pet = savedGame.pet;
        gameState.coins = savedGame.pet.coins || 100;

        // Load achievements
        const savedAchievements = loadAchievements();
        if (savedAchievements) {
            gameState.achievements = savedAchievements;
        }

        // Calculate time elapsed and update stats
        const minutesElapsed = getTimeElapsed(savedGame.timestamp);
        updateStatsForTimeElapsed(minutesElapsed);

        // Show game screen
        showGameScreen();
        startGameLoop();
        startAutoSave(gameState.pet);
    } else {
        // Show monster selection
        showSelectionScreen();
    }

    updateTimeDisplay();
    setInterval(updateTimeDisplay, 60000); // Update time every minute
}

// Show selection screen
function showSelectionScreen() {
    document.getElementById('selection-screen').classList.remove('hidden');
    document.getElementById('game-screen').classList.add('hidden');
}

// Show game screen
function showGameScreen() {
    document.getElementById('selection-screen').classList.add('hidden');
    document.getElementById('game-screen').classList.remove('hidden');
    updateUI();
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
        lastFed: Date.now(),
        lastPlayed: Date.now(),
        lastCleaned: Date.now(),
        coins: 100,
        isSleeping: false,
        createdAt: Date.now()
    };

    gameState.coins = 100;
    gameState.isPlaying = true;

    // Save initial state
    saveGame(gameState.pet);
    saveAchievements(gameState.achievements);

    // Start game
    showGameScreen();
    startGameLoop();
    startAutoSave(gameState.pet);

    showNotification(`You've adopted a ${monster.name}! Take good care of it!`);
}

// Update stats based on time elapsed
function updateStatsForTimeElapsed(minutesElapsed) {
    if (!gameState.pet || minutesElapsed <= 0) return;

    const monster = MONSTERS[gameState.pet.type];
    const decay = monster.baseStats;

    // Cap at reasonable amount (max 24 hours)
    const cappedMinutes = Math.min(minutesElapsed, 1440);

    // Update stats
    gameState.pet.stats.hunger = Math.max(0, gameState.pet.stats.hunger - (decay.hungerDecay * cappedMinutes));
    gameState.pet.stats.happiness = Math.max(0, gameState.pet.stats.happiness - (decay.happinessDecay * cappedMinutes));
    gameState.pet.stats.energy = Math.max(0, gameState.pet.stats.energy - (decay.energyDecay * cappedMinutes));

    // Health decreases if other stats are low
    if (gameState.pet.stats.hunger < 20 || gameState.pet.stats.happiness < 20) {
        gameState.pet.stats.health = Math.max(0, gameState.pet.stats.health - (0.1 * cappedMinutes));
    }

    saveGame(gameState.pet);
}

// Start game loop
function startGameLoop() {
    if (gameLoop) {
        clearInterval(gameLoop);
    }

    gameLoop = setInterval(() => {
        updateStats();
        updateUI();
        checkAchievements();
        saveGame(gameState.pet);
    }, TIME_CONFIG.tickInterval);
}

// Update stats over time
function updateStats() {
    if (!gameState.pet || gameState.pet.isSleeping) return;

    const monster = MONSTERS[gameState.pet.type];
    const decay = monster.baseStats;

    // Decay stats
    gameState.pet.stats.hunger = Math.max(0, gameState.pet.stats.hunger - decay.hungerDecay);
    gameState.pet.stats.happiness = Math.max(0, gameState.pet.stats.happiness - decay.happinessDecay);
    gameState.pet.stats.energy = Math.max(0, gameState.pet.stats.energy - decay.energyDecay);

    // Health decreases if stats are low
    if (gameState.pet.stats.hunger < 20 || gameState.pet.stats.happiness < 20) {
        gameState.pet.stats.health = Math.max(0, gameState.pet.stats.health - 0.5);
    } else if (gameState.pet.stats.health < 100) {
        // Slowly regenerate health if stats are good
        gameState.pet.stats.health = Math.min(100, gameState.pet.stats.health + 0.2);
    }

    // Age increases
    gameState.pet.age += 1;

    // Check for evolution
    checkEvolution();

    // Warning notifications
    if (gameState.pet.stats.hunger < 20) {
        showNotification('Your pet is very hungry!');
    }
    if (gameState.pet.stats.happiness < 20) {
        showNotification('Your pet is unhappy!');
    }
    if (gameState.pet.stats.energy < 20) {
        showNotification('Your pet is exhausted!');
    }
}

// Check for evolution
function checkEvolution() {
    const currentStage = gameState.pet.stage;
    let newStage = currentStage;

    if (gameState.pet.experience >= GROWTH_STAGES.elder.expRequired && currentStage !== 'elder') {
        newStage = 'elder';
    } else if (gameState.pet.experience >= GROWTH_STAGES.adult.expRequired && currentStage === 'baby') {
        newStage = 'adult';
        unlockAchievement('evolve_adult');
    } else if (gameState.pet.experience >= GROWTH_STAGES.baby.expRequired && currentStage === 'egg') {
        newStage = 'baby';
        unlockAchievement('evolve_baby');
    }

    if (newStage !== currentStage) {
        gameState.pet.stage = newStage;
        const stageName = GROWTH_STAGES[newStage].name;
        showNotification(`🎉 Your pet evolved to ${stageName} stage! 🎉`);
        createParticleEffect('⭐');
    }
}

// Feed pet
function feedPet() {
    if (!gameState.pet) return;

    if (gameState.pet.stats.hunger >= 95) {
        showNotification('Your pet is already full!');
        return;
    }

    // Use basic food
    gameState.pet.stats.hunger = Math.min(100, gameState.pet.stats.hunger + 20);
    gameState.pet.stats.happiness = Math.min(100, gameState.pet.stats.happiness + 5);
    gameState.pet.experience += 5;
    gameState.pet.lastFed = Date.now();

    unlockAchievement('first_feed');

    showNotification('🍖 Your pet enjoyed the meal!');
    addPetExpression('😋');
    createParticleEffect('🍖');
    updateUI();
    saveGame(gameState.pet);
}

// Play with pet
function playWithPet() {
    if (!gameState.pet) return;

    if (gameState.pet.stats.energy < 20) {
        showNotification('Your pet is too tired to play!');
        return;
    }

    gameState.pet.stats.happiness = Math.min(100, gameState.pet.stats.happiness + 20);
    gameState.pet.stats.energy = Math.max(0, gameState.pet.stats.energy - 15);
    gameState.pet.experience += 10;
    gameState.coins += 5;
    gameState.pet.lastPlayed = Date.now();

    unlockAchievement('first_play');

    showNotification('🎮 Your pet had fun playing!');
    addPetExpression('😄');
    createParticleEffect('✨');

    // Add happy animation
    document.getElementById('pet-sprite').classList.add('happy');
    setTimeout(() => {
        document.getElementById('pet-sprite').classList.remove('happy');
    }, 1000);

    updateUI();
    saveGame(gameState.pet);
}

// Clean pet
function cleanPet() {
    if (!gameState.pet) return;

    gameState.pet.stats.happiness = Math.min(100, gameState.pet.stats.happiness + 10);
    gameState.pet.stats.health = Math.min(100, gameState.pet.stats.health + 5);
    gameState.pet.experience += 5;
    gameState.pet.lastCleaned = Date.now();

    showNotification('🧹 Your pet is now clean and fresh!');
    addPetExpression('✨');
    createParticleEffect('💧');
    updateUI();
    saveGame(gameState.pet);
}

// Put pet to sleep
function putToSleep() {
    if (!gameState.pet) return;

    if (gameState.pet.isSleeping) {
        // Wake up
        gameState.pet.isSleeping = false;
        gameState.pet.stats.energy = 100;
        showNotification('😊 Your pet woke up feeling refreshed!');
        document.getElementById('pet-sprite').classList.remove('sleeping');
    } else {
        // Go to sleep
        if (gameState.pet.stats.energy > 80) {
            showNotification('Your pet is not tired yet!');
            return;
        }

        gameState.pet.isSleeping = true;
        showNotification('😴 Your pet is sleeping peacefully...');
        addPetExpression('💤');
        document.getElementById('pet-sprite').classList.add('sleeping');
    }

    updateUI();
    saveGame(gameState.pet);
}

// Give offering
function giveOffering() {
    if (!gameState.pet) return;

    if (gameState.coins < 30) {
        showNotification('Not enough coins for an offering!');
        return;
    }

    gameState.coins -= 30;
    gameState.pet.stats.happiness = Math.min(100, gameState.pet.stats.happiness + 30);
    gameState.pet.stats.health = Math.min(100, gameState.pet.stats.health + 10);
    gameState.pet.experience += 15;

    showNotification('🌺 Your pet is blessed by the offering!');
    addPetExpression('✨');
    createParticleEffect('🌺');
    updateUI();
    saveGame(gameState.pet);
}

// Update UI
function updateUI() {
    if (!gameState.pet) return;

    const monster = MONSTERS[gameState.pet.type];
    const stage = gameState.pet.stage;

    // Update pet display
    document.getElementById('pet-icon').textContent = monster.stages[stage];
    document.getElementById('pet-name-label').textContent = gameState.pet.name;
    document.getElementById('pet-stage').textContent = GROWTH_STAGES[stage].name;

    // Update stats
    updateStatBar('health', gameState.pet.stats.health);
    updateStatBar('hunger', gameState.pet.stats.hunger);
    updateStatBar('happiness', gameState.pet.stats.happiness);
    updateStatBar('energy', gameState.pet.stats.energy);

    // Update experience
    const nextStage = getNextStage(stage);
    const expRequired = nextStage ? GROWTH_STAGES[nextStage].expRequired : gameState.pet.experience;
    const expPercent = (gameState.pet.experience / expRequired) * 100;
    document.getElementById('exp-bar').style.width = Math.min(100, expPercent) + '%';
    document.getElementById('exp-value').textContent = gameState.pet.experience;

    // Update info panel
    document.getElementById('monster-type').textContent = monster.name;
    document.getElementById('pet-age').textContent = Math.floor(gameState.pet.age / 60) + ' days';
    document.getElementById('coins').textContent = gameState.coins;

    // Update pet mood
    updatePetMood();
}

// Update stat bar
function updateStatBar(stat, value) {
    const bar = document.getElementById(stat + '-bar');
    const valueLabel = document.getElementById(stat + '-value');

    bar.style.width = value + '%';
    valueLabel.textContent = Math.round(value);

    // Add warning color if low
    if (value < 20) {
        bar.style.opacity = '0.5';
    } else {
        bar.style.opacity = '1';
    }
}

// Update pet mood based on stats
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

// Get next evolution stage
function getNextStage(currentStage) {
    const stages = ['egg', 'baby', 'adult', 'elder'];
    const currentIndex = stages.indexOf(currentStage);
    return currentIndex < stages.length - 1 ? stages[currentIndex + 1] : null;
}

// Add temporary expression to pet
function addPetExpression(emoji) {
    const expression = document.getElementById('pet-expression');
    expression.textContent = emoji;
    expression.style.opacity = '1';

    setTimeout(() => {
        expression.style.opacity = '0';
    }, 2000);
}

// Create particle effect
function createParticleEffect(emoji) {
    const environment = document.getElementById('environment');
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.textContent = emoji;
    particle.style.fontSize = '2em';
    particle.style.left = (Math.random() * 80 + 10) + '%';
    particle.style.top = '50%';

    environment.appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, 2000);
}

// Show notification
function showNotification(message) {
    const notification = document.getElementById('notification');
    const text = document.getElementById('notification-text');

    text.textContent = message;
    notification.classList.remove('hidden');

    setTimeout(() => {
        notification.classList.add('hidden');
    }, 3000);
}

// Update time display
function updateTimeDisplay() {
    const now = new Date();
    const hour = now.getHours();

    if (hour >= TIME_CONFIG.nightStart || hour < TIME_CONFIG.dayStart) {
        gameState.gameTime = 'night';
        document.getElementById('game-time').textContent = 'Night 🌙';
        document.getElementById('environment').classList.add('night');
    } else {
        gameState.gameTime = 'day';
        document.getElementById('game-time').textContent = 'Day ☀️';
        document.getElementById('environment').classList.remove('night');
    }
}

// Check and unlock achievements
function checkAchievements() {
    if (!gameState.pet) return;

    // Check max happiness
    if (gameState.pet.stats.happiness >= 100) {
        unlockAchievement('max_happiness');
    }

    // Check coins
    if (gameState.coins >= 500) {
        unlockAchievement('rich');
    }

    // Check age (one week)
    const daysOld = Math.floor(gameState.pet.age / 60 / 24);
    if (daysOld >= 7) {
        unlockAchievement('week_old');
    }
}

// Unlock achievement
function unlockAchievement(achievementId) {
    const achievement = gameState.achievements.find(a => a.id === achievementId);

    if (achievement && !achievement.unlocked) {
        achievement.unlocked = true;
        saveAchievements(gameState.achievements);
        showNotification(`🏆 Achievement Unlocked: ${achievement.name}!`);
        gameState.coins += 50;
    }
}

// Show shop (placeholder)
function showShop() {
    showNotification('🏪 Shop coming soon! Earn coins by playing with your pet.');
}

// Show achievements
function showAchievements() {
    const unlockedCount = gameState.achievements.filter(a => a.unlocked).length;
    const totalCount = gameState.achievements.length;

    let message = `Achievements: ${unlockedCount}/${totalCount} unlocked\n`;
    gameState.achievements.forEach(a => {
        if (a.unlocked) {
            message += `\n${a.icon} ${a.name}`;
        }
    });

    showNotification(message);
}

// Reset game
function resetGame() {
    if (confirm('Are you sure you want to reset? This will delete your current pet!')) {
        stopAutoSave();
        deleteSave();
        gameState.pet = null;
        gameState.coins = 100;
        gameState.achievements = [...ACHIEVEMENTS];

        if (gameLoop) {
            clearInterval(gameLoop);
        }

        showSelectionScreen();
        showNotification('Game reset successfully!');
    }
}

// Handle page visibility for performance
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Save when tab is hidden
        if (gameState.pet) {
            saveGame(gameState.pet);
        }
    } else {
        // Update when tab becomes visible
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
    if (gameState.pet) {
        saveGame(gameState.pet);
    }
});
