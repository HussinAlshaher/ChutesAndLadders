# 🎲 Chutes & Ladders Game | سلالم وحلزونيات

A fun, colorful, and interactive board game for kids! Play solo against the computer or with friends in multiplayer mode. Fully bilingual (English/Arabic) with responsive design for all devices.

![Game Preview](https://img.shields.io/badge/Version-1.0.0-blue)
![License](https://img.shields.io/badge/License-MIT-green)
![Players](https://img.shields.io/badge/Players-1--4-orange)

## ✨ Features

- 🌐 **Bilingual Support**: Switch between English and Arabic instantly
- 🤖 **AI Opponent**: Play against the computer in single-player mode
- 👥 **Multiplayer**: Support for 2-4 players on the same device
- 💾 **Auto-Save**: Game progress is automatically saved
- 🔊 **Sound Effects**: Engaging audio for all game actions
- 📱 **Responsive Design**: Works on desktop, tablet, and mobile
- 🎨 **Kid-Friendly**: Bright colors, fun animations, and cute characters
- 🎲 **Classic Rules**: Traditional Chutes & Ladders gameplay

## 🎮 How to Play

### Starting a New Game

1. **Open the Game**: Open `game.html` in any modern web browser
2. **Choose Players**: Select the number of players (1-4)
   - For **1 Player**: You'll play against the computer
   - For **2-4 Players**: Pass the device between turns
3. **Select Game Type**:
   - 🤖 **vs Computer**: AI opponent (only available for 1 player)
   - 👫 **Multiplayer**: Hot-seat mode for multiple humans
4. **Click "Start Game"** to begin!

### Gameplay Instructions

#### On Your Turn:

1. **Roll the Dice**: Click the dice button or press `Space`/`Enter`
2. **Watch Your Token Move**: Your character will automatically move forward
3. **Land on a Square**:
   - **Normal Square**: Stay there and wait for your next turn
   - **🪜 Ladder Bottom**: Climb up to a higher square! (Good luck!)
   - **🔴 Chute Top**: Slide down to a lower square! (Oh no!)
4. **Next Player**: Turn automatically passes to the next player

#### Winning the Game:

- **Goal**: Be the first to reach **Square 100**
- **Exact Roll Required**: You must roll the exact number to land on 100
  - Example: If you're on 97, you need a 3 to win
  - If you roll higher, you stay in place and lose your turn

### Game Controls

| Action | Mouse/Touch | Keyboard |
|--------|-------------|----------|
| Roll Dice | Click dice or button | `Space` or `Enter` |
| Toggle Sound | Click 🔊/🔇 icon | - |
| Change Language | Click "العربية"/"English" | - |
| Start New Game | Click "New Game" button | - |

## 📋 Game Rules

### Ladders (Good Luck!) 🪜
When you land on the bottom of a ladder, you automatically climb to the top:
- 1 → 38
- 4 → 14
- 9 → 31
- 21 → 42
- 28 → 84
- 36 → 44
- 51 → 67
- 71 → 91
- 80 → 100

### Chutes/Slides (Bad Luck!) 🔴
When you land on the top of a chute, you automatically slide down:
- 16 → 6
- 47 → 26
- 49 → 11
- 56 → 53
- 62 → 19
- 64 → 60
- 87 → 24
- 93 → 73
- 95 → 75
- 98 → 78

## 🎯 Player Characters

| Player | Icon | Color | Name (EN) | Name (AR) |
|--------|------|-------|-----------|-----------|
| 1 | 🦁 | Red | Lion | أسد |
| 2 | 🐸 | Teal | Frog | ضفدع |
| 3 | 🦊 | Yellow | Fox | ثعلب |
| 4 | 🐙 | Purple | Octopus | أخطبوط |

## 💾 Save & Load

- **Auto-Save**: Your game is automatically saved after every move
- **Resume Game**: If you close the browser and return, you'll be asked to continue
- **New Game**: Click "New Game" to start fresh (current progress will be lost)

## 🔧 Technical Requirements

- **Browser**: Chrome, Firefox, Safari, Edge (latest versions)
- **Internet**: Not required (works offline after download)
- **Storage**: LocalStorage enabled for save functionality
- **Audio**: Web Audio API support for sound effects

## 📱 Responsive Design

The game adapts to different screen sizes:
- **Desktop**: Full board view with large dice
- **Tablet**: Optimized touch controls
- **Mobile**: Compact layout, swipe-friendly

## 🎨 Color Scheme

The game uses vibrant, kid-friendly colors:
- Primary: Coral Red (#FF6B6B)
- Secondary: Teal (#4ECDC4)
- Accent: Yellow (#FFE66D)
- Background: Purple Gradient

## 🐛 Troubleshooting

### Game won't start?
- Make sure JavaScript is enabled in your browser
- Try clearing browser cache and reloading

### Sound not working?
- Click anywhere on the page first (browsers block auto-audio)
- Check if sound is toggled on (🔊 icon)
- Ensure device volume is up

### Game froze?
- Refresh the page (your progress is saved!)
- Try a different browser

### Can't roll dice?
- Wait for animations to finish
- Check if it's your turn (active player has glowing border)
- In vs-Computer mode, wait for AI to finish

## 📄 License

MIT License - Free to use, modify, and distribute

## 👨‍ Development

Built with pure HTML, CSS, and JavaScript - no frameworks or external dependencies!


## 🌟 Tips & Tricks

1. **Watch the ladders**: Plan your moves to land on ladder bottoms
2. **Avoid chutes**: Be careful near chute tops!
3. **Exact roll matters**: Don't overshoot 100
4. **Sound helps**: Keep sound on for better feedback
5. **Save often**: The game auto-saves, but you can close anytime

## 📞 Support

Found a bug or have suggestions? Feel free to report issues or contribute!

---

**Enjoy the game! 🎉**