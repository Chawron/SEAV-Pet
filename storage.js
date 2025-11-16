// Local Storage Management for SEA Monster V-Pet

const STORAGE_KEY = 'seaMonsterVPet';

// Save game data to local storage
function saveGame(petData) {
    try {
        const saveData = {
            pet: petData,
            timestamp: Date.now(),
            version: '1.0'
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(saveData));
        return true;
    } catch (error) {
        console.error('Error saving game:', error);
        return false;
    }
}

// Load game data from local storage
function loadGame() {
    try {
        const saveData = localStorage.getItem(STORAGE_KEY);
        if (!saveData) {
            return null;
        }

        const parsed = JSON.parse(saveData);

        // Check if save data is valid
        if (!parsed.pet || !parsed.timestamp) {
            console.warn('Invalid save data found');
            return null;
        }

        return parsed;
    } catch (error) {
        console.error('Error loading game:', error);
        return null;
    }
}

// Delete saved game
function deleteSave() {
    try {
        localStorage.removeItem(STORAGE_KEY);
        return true;
    } catch (error) {
        console.error('Error deleting save:', error);
        return false;
    }
}

// Check if save exists
function hasSavedGame() {
    return localStorage.getItem(STORAGE_KEY) !== null;
}

// Calculate time elapsed since last save (in minutes)
function getTimeElapsed(lastTimestamp) {
    const now = Date.now();
    const elapsed = now - lastTimestamp;
    return Math.floor(elapsed / 60000); // Convert to minutes
}

// Auto-save functionality
let autoSaveInterval = null;

function startAutoSave(petData, intervalMinutes = 1) {
    // Clear existing interval if any
    if (autoSaveInterval) {
        clearInterval(autoSaveInterval);
    }

    // Set up new auto-save interval
    autoSaveInterval = setInterval(() => {
        saveGame(petData);
        console.log('Game auto-saved');
    }, intervalMinutes * 60000);
}

function stopAutoSave() {
    if (autoSaveInterval) {
        clearInterval(autoSaveInterval);
        autoSaveInterval = null;
    }
}

// Export save data as JSON (for backup/sharing)
function exportSave() {
    const saveData = loadGame();
    if (!saveData) {
        return null;
    }

    const dataStr = JSON.stringify(saveData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    return URL.createObjectURL(dataBlob);
}

// Import save data from JSON
function importSave(jsonString) {
    try {
        const saveData = JSON.parse(jsonString);

        // Validate the structure
        if (!saveData.pet || !saveData.timestamp) {
            throw new Error('Invalid save file structure');
        }

        localStorage.setItem(STORAGE_KEY, JSON.stringify(saveData));
        return true;
    } catch (error) {
        console.error('Error importing save:', error);
        return false;
    }
}

// Migration helper for future versions
function migrateSaveData(saveData) {
    // Add version-specific migrations here
    // Example:
    // if (saveData.version === '1.0') {
    //     // Migrate to 1.1
    //     saveData.version = '1.1';
    // }

    return saveData;
}

// Achievement storage
function saveAchievements(achievements) {
    try {
        localStorage.setItem('seaMonsterAchievements', JSON.stringify(achievements));
        return true;
    } catch (error) {
        console.error('Error saving achievements:', error);
        return false;
    }
}

function loadAchievements() {
    try {
        const achievements = localStorage.getItem('seaMonsterAchievements');
        return achievements ? JSON.parse(achievements) : null;
    } catch (error) {
        console.error('Error loading achievements:', error);
        return null;
    }
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        saveGame,
        loadGame,
        deleteSave,
        hasSavedGame,
        getTimeElapsed,
        startAutoSave,
        stopAutoSave,
        exportSave,
        importSave,
        saveAchievements,
        loadAchievements
    };
}
