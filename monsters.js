// Monster definitions with cultural information
const MONSTERS = {
    pontianak: {
        name: 'Pontianak',
        icon: '👻',
        origin: 'Malaysia/Indonesia',
        description: 'A vampiric ghost of a woman who died during childbirth. In folklore, she appears as a beautiful woman but can transform into a terrifying spirit.',
        culturalInfo: 'In Malay folklore, the Pontianak is said to be deterred by sharp objects and the smell of garlic. She is often associated with banana trees and appears during full moons.',
        preferences: {
            food: ['flowers', 'offerings', 'moonlight'],
            activities: ['nighttime', 'darkness', 'solitude'],
            dislikes: ['bright light', 'loud noises']
        },
        stages: {
            egg: '🥚',
            baby: '👶',
            adult: '👻',
            elder: '💀'
        },
        baseStats: {
            hungerDecay: 0.5,
            happinessDecay: 0.3,
            energyDecay: 0.4
        }
    },
    naga: {
        name: 'Naga',
        icon: '🐉',
        origin: 'Regional (Southeast Asia)',
        description: 'A divine serpent deity in Buddhist and Hindu mythology. Nagas are powerful beings associated with water, rain, and prosperity.',
        culturalInfo: 'Nagas are revered throughout Southeast Asia as protectors of water sources and treasures. They are often depicted guarding temples and sacred sites.',
        preferences: {
            food: ['water', 'sacred offerings', 'jewels'],
            activities: ['swimming', 'meditation', 'guarding'],
            dislikes: ['drought', 'disrespect', 'pollution']
        },
        stages: {
            egg: '🥚',
            baby: '🐍',
            adult: '🐉',
            elder: '🐲'
        },
        baseStats: {
            hungerDecay: 0.3,
            happinessDecay: 0.4,
            energyDecay: 0.3
        }
    },
    krasue: {
        name: 'Krasue',
        icon: '💫',
        origin: 'Thailand',
        description: 'A floating head spirit with trailing organs. Despite its fearsome appearance, it is often portrayed as a tragic figure cursed by dark magic.',
        culturalInfo: 'The Krasue is a well-known spirit in Thai folklore. It is believed to feed at night and hide during the day. People use thorny barriers to protect their homes.',
        preferences: {
            food: ['moonlight', 'darkness', 'freedom'],
            activities: ['floating', 'nighttime exploration', 'stargazing'],
            dislikes: ['daytime', 'thorns', 'barriers']
        },
        stages: {
            egg: '🥚',
            baby: '✨',
            adult: '💫',
            elder: '🌟'
        },
        baseStats: {
            hungerDecay: 0.4,
            happinessDecay: 0.5,
            energyDecay: 0.6
        }
    }
};

// Growth stages and requirements
const GROWTH_STAGES = {
    egg: {
        name: 'Egg',
        expRequired: 0,
        description: 'A mysterious egg waiting to hatch'
    },
    baby: {
        name: 'Baby',
        expRequired: 100,
        description: 'A young creature learning about the world'
    },
    adult: {
        name: 'Adult',
        expRequired: 500,
        description: 'A fully grown mythical being'
    },
    elder: {
        name: 'Elder',
        expRequired: 1500,
        description: 'An ancient and wise creature'
    }
};

// Food items and their effects
const FOOD_ITEMS = {
    rice: {
        name: 'Rice',
        icon: '🍚',
        hunger: 15,
        happiness: 5,
        cost: 10
    },
    meat: {
        name: 'Meat',
        icon: '🍖',
        hunger: 25,
        happiness: 10,
        cost: 20
    },
    fruit: {
        name: 'Fruit',
        icon: '🍇',
        hunger: 10,
        happiness: 15,
        cost: 15
    },
    flowers: {
        name: 'Flowers',
        icon: '🌺',
        hunger: 5,
        happiness: 25,
        cost: 25
    },
    offering: {
        name: 'Sacred Offering',
        icon: '🕯️',
        hunger: 0,
        happiness: 30,
        health: 10,
        cost: 50
    }
};

// Mini-games configuration
const MINI_GAMES = {
    catchSpirit: {
        name: 'Catch the Spirit',
        description: 'Catch floating spirits to earn points',
        energyCost: 20,
        expReward: 15,
        happinessReward: 20
    },
    meditation: {
        name: 'Meditation',
        description: 'Help your pet meditate for inner peace',
        energyCost: 10,
        expReward: 10,
        happinessReward: 25
    },
    treasureHunt: {
        name: 'Treasure Hunt',
        description: 'Search for hidden treasures',
        energyCost: 25,
        expReward: 20,
        happinessReward: 15,
        coinsReward: 30
    }
};

// Achievements
const ACHIEVEMENTS = [
    {
        id: 'first_feed',
        name: 'First Meal',
        description: 'Feed your pet for the first time',
        icon: '🍖',
        unlocked: false
    },
    {
        id: 'first_play',
        name: 'Playtime',
        description: 'Play with your pet for the first time',
        icon: '🎮',
        unlocked: false
    },
    {
        id: 'evolve_baby',
        name: 'Growing Up',
        description: 'Evolve your pet to baby stage',
        icon: '👶',
        unlocked: false
    },
    {
        id: 'evolve_adult',
        name: 'Maturity',
        description: 'Evolve your pet to adult stage',
        icon: '⭐',
        unlocked: false
    },
    {
        id: 'rich',
        name: 'Wealthy Guardian',
        description: 'Collect 500 coins',
        icon: '💰',
        unlocked: false
    },
    {
        id: 'week_old',
        name: 'One Week',
        description: 'Keep your pet alive for 7 days',
        icon: '📅',
        unlocked: false
    },
    {
        id: 'max_happiness',
        name: 'Pure Joy',
        description: 'Reach 100 happiness',
        icon: '😊',
        unlocked: false
    }
];

// Time management
const TIME_CONFIG = {
    dayStart: 6, // 6 AM
    nightStart: 18, // 6 PM
    tickInterval: 60000, // 1 minute in milliseconds (60000)
    dayDuration: 24 // hours in a game day
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        MONSTERS,
        GROWTH_STAGES,
        FOOD_ITEMS,
        MINI_GAMES,
        ACHIEVEMENTS,
        TIME_CONFIG
    };
}
