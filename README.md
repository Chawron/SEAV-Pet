# 🌴 SEA Monster V-Pet - Digivice Edition 🌴

A retro LCD-style virtual pet game featuring mythological creatures from Southeast Asian folklore. Inspired by classic Digivice devices, this browser-based game combines nostalgic pixel aesthetics with rich cultural storytelling.

## 🎮 About the Game

SEA Monster V-Pet reimagines the classic Digivice experience with Southeast Asian mythology. Raise mythical creatures, battle wild spirits, train your pet, and watch them evolve through different life stages - all rendered in nostalgic LCD screen style!

## 🎨 Digivice Features

### Authentic Retro Aesthetic
- **LCD Screen Effect**: Green-tinted monochrome display with scan lines
- **Pixel-Perfect Graphics**: Retro sprite-style rendering
- **Device Shell Design**: Red Digivice-inspired housing with power LED
- **3-Button Navigation**: Classic left/center/right button control
- **8-bit Style**: Press Start 2P retro font

### Classic Gameplay
- **Button Navigation**: Use ◄ and ► to select actions, ● to execute
- **Multiple Actions**: 9 different interactions including battle mode
- **Evolution System**: Baby → Adult → Elder progression
- **Battle System**: Fight wild spirits to gain EXP and level up
- **Training Mode**: Build strength and earn experience

## 🐉 Available Creatures

### Pontianak (Malaysia/Indonesia) 👻
A vampiric ghost from Malay folklore. Thrives in darkness with offerings of flowers.

**Stats Decay:**
- Hunger: 0.5/min
- Happiness: 0.3/min
- Energy: 0.4/min

### Naga (Regional - Southeast Asia) 🐉
Divine serpent deity from Buddhist/Hindu mythology. Associated with water and prosperity.

**Stats Decay:**
- Hunger: 0.3/min
- Happiness: 0.4/min
- Energy: 0.3/min

### Krasue (Thailand) 💫
Floating head spirit from Thai folklore. Active at night, mysterious and tragic.

**Stats Decay:**
- Hunger: 0.4/min
- Happiness: 0.5/min
- Energy: 0.6/min

## ✨ Game Features

### Core Mechanics
- **Stats Management**: HP, Hunger, Happiness, Strength (Energy)
- **Evolution Stages**: Baby (0 EXP) → Adult (500 EXP) → Elder (1500 EXP)
- **Level System**: Gain levels through evolution and battles
- **Win Tracking**: Count your battle victories

### Interactions (9 Actions)
1. **🍖 Feed**: Restore hunger (+25), gain happiness (+5), earn EXP (+5)
2. **💪 Train**: Build strength, lose energy (-25), earn EXP (+20), boost HP (+5)
3. **🎮 Play**: Increase happiness (+25), lose energy (-15), earn EXP (+10)
4. **🧹 Clean**: Boost happiness (+10) and health (+10), earn EXP (+5)
5. **😴 Sleep**: Toggle sleep mode, restore energy to 100%
6. **⚔️ Battle**: Fight wild spirits for major EXP (requires 30+ HP, 30+ Energy)
7. **📊 Status**: View detailed pet statistics
8. **📱 Call**: Interact with your pet for fun responses
9. **🔄 Reset**: Start over with a new pet

### Battle System
- **Enemy Scaling**: Stronger enemies as you level up
- **4 Battle Actions**:
  - **Attack**: Standard damage (15 + level×3)
  - **Defend**: Reduce incoming damage by 50%
  - **Special**: Powerful attack (25 + level×5) costs 20 energy
  - **Run**: 70% chance to escape
- **Rewards**: +30-50 EXP per victory
- **Consequences**: Lost battles reduce HP and happiness

### Progression System
- **Experience Points**: Earned through all activities
- **Level Up**: Happens during evolution
- **Win Counter**: Tracks battle victories
- **Age Tracker**: Measures pet lifespan in days

### Time Management
- **Real-Time Day/Night Cycle**: Visual changes at 6 AM/6 PM
- **Auto-Save**: Every minute + on page close
- **Offline Progress**: Stats decay even when you're away
- **Time-Based Decay**: Stats decrease gradually while active

## 🎯 How to Play

### Getting Started
1. Open `index.html` in your web browser
2. Select a creature from the LCD screen
3. Watch your pet hatch on the retro display!

### Navigation
- **◄ Left Button**: Navigate left through actions
- **► Right Button**: Navigate right through actions
- **● Center Button**: Execute selected action
- **Click Actions**: Alternatively, click action icons directly

### Tips for Success
1. **Balance is Key**: Keep all stats above 20% for optimal health
2. **Train Before Battle**: Build EXP through training first
3. **Manage Energy**: Don't let your pet get exhausted
4. **Sleep Strategically**: Use sleep mode to restore energy quickly
5. **Battle Wisely**: Ensure HP > 30 and Energy > 30 before fighting

### Winning Strategies
- **Early Game**: Focus on feeding and playing to build happiness
- **Mid Game**: Start training and battling to gain EXP
- **Late Game**: Balance all stats while pursuing evolution

## 🔧 Technical Details

### Built With
- **HTML5**: Semantic structure
- **CSS3**: LCD screen effects, scan lines, pixel rendering
- **Vanilla JavaScript**: All game logic and interactions
- **Local Storage API**: Persistent data
- **Google Fonts**: Press Start 2P retro font

### File Structure
```
SEAV-Pet/
├── index.html          # Digivice UI structure
├── styles.css          # LCD screen aesthetic & animations
├── game.js            # Core game logic with battle system
├── monsters.js        # Monster data & cultural info
├── storage.js         # Save/load system
└── README.md          # Documentation
```

### Key Components

**index.html**
- Digivice device shell with power LED
- LCD screen with scan lines
- 3-button navigation system
- Battle screen interface
- Status menu overlay

**styles.css**
- LCD green screen effect
- Pixel-perfect rendering
- Retro button design
- Scan line animations
- Responsive Digivice layout

**game.js**
- Button navigation system
- Battle mechanics with turns
- Training system
- Evolution tracking
- Real-time stat updates

**monsters.js**
- 3 SEA creatures with lore
- Evolution stages
- Cultural information
- Stat decay rates

**storage.js**
- Auto-save every minute
- Time-based progression
- Data persistence
- Save/load functionality

## 🌏 Cultural Authenticity

Each creature represents authentic Southeast Asian folklore:

### Pontianak
- Origin: Malay/Indonesian mythology
- Lore: Spirit of woman who died in childbirth
- Cultural Notes: Associated with banana trees, deterred by sharp objects

### Naga
- Origin: Regional (Buddhist/Hindu)
- Lore: Divine serpent protector
- Cultural Notes: Guards temples and water sources across SEA

### Krasue
- Origin: Thai folklore
- Lore: Cursed floating head spirit
- Cultural Notes: People use thorny barriers for protection

## 📊 Game Statistics

### Evolution Requirements
- **Baby**: 0 EXP (starting stage)
- **Adult**: 500 EXP
- **Elder**: 1500 EXP

### Action Benefits
| Action | Energy | Hunger | Happiness | HP | EXP |
|--------|--------|--------|-----------|-----|-----|
| Feed | - | +25 | +5 | - | +5 |
| Train | -25 | -10 | - | +5 | +20 |
| Play | -15 | - | +25 | - | +10 |
| Clean | - | - | +10 | +10 | +5 |
| Sleep | +100 | - | - | - | - |
| Battle Win | -20 | - | - | - | +30-50 |

### Battle Formulas
- **Enemy HP**: 50 + (level × 10)
- **Enemy Attack**: 10 + (level × 2)
- **Attack Damage**: 15 + (level × 3) + random(0-10)
- **Special Damage**: 25 + (level × 5) + random(0-15)

## 🎲 Gameplay Depth

### Stat Interactions
- **Health**: Drops if Hunger or Happiness < 20%
- **Health Regen**: Slowly recovers when stats are healthy
- **Sleep Mode**: Pauses stat decay while active
- **Battle Requirements**: Min 30 HP and 30 Energy to enter

### Risk vs Reward
- **Training**: High EXP but drains energy fast
- **Battle**: Highest EXP but risks HP loss
- **Playing**: Moderate EXP, great for happiness
- **Feeding**: Low EXP but essential for survival

## 📱 Browser Compatibility

- ✅ Chrome/Chromium (Recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ⚠️ Mobile browsers (playable, better on tablet)

## 🎨 Customization

The Digivice color scheme can be changed by modifying:
- `styles.css` line 26-27: Device shell gradient
- `styles.css` line 86-87: LCD screen color
- `styles.css` line 386-388: Button colors

## 🚀 Future Enhancements

### Planned Features
- [ ] Sound effects for actions
- [ ] Additional SEA creatures (Aswang, Phi Pop, Bunian)
- [ ] Item system and inventory
- [ ] Multiple save slots
- [ ] Achievement badges
- [ ] Multiplayer battles
- [ ] Evolution branching paths

## 📖 Development

### Running Locally
1. Clone/download the repository
2. Open `index.html` in any modern browser
3. No build process required!

### Save Data Location
- Stored in browser's localStorage
- Key: `seaMonsterVPet`
- Persists between sessions
- Clear browser data to reset

## 🎓 Educational Value

Learn about Southeast Asian folklore while playing:
- Creature origins and mythology
- Cultural practices and beliefs
- Regional diversity across SEA
- Traditional storytelling

## 📝 License

Open source project for educational purposes.

## 🙏 Acknowledgments

- Digimon/Tamagotchi for virtual pet inspiration
- Southeast Asian folklore and mythology
- Retro gaming aesthetics
- Press Start 2P font by CodeMan38

---

**Experience the nostalgia of Digivice with the magic of Southeast Asian mythology!** 🎮✨
