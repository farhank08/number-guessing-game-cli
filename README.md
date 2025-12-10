# 🎯 Number Guessing Game CLI

A simple **Node.js command-line game** where the user guesses a randomly generated number. The game includes multiple difficulty levels, input validation, replay options, and a clean interactive terminal experience.

---

<div align="center">

![Node.js](https://img.shields.io/badge/Node.js-25.x-green?style=for-the-badge&logo=node.js)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow?style=for-the-badge&logo=javascript)
![CLI](https://img.shields.io/badge/CLI-Application-blue?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

</div>

---

## 📚 Table of Contents

1. Quick Start  
2. Features  
3. Project Structure  
4. How It Works  
5. CLI Usage  
6. Tech Stack  
7. License  

---

## 🚀 Quick Start

Install dependencies:

```
npm install
```

Run the CLI:

```
node index.js
```

---

## ✨ Features

- Multiple difficulty levels (Easy, Medium, Hard)
- Random number generation within defined ranges  
- Input validation for non-numeric values  
- Unlimited guesses until correct  
- Replay option without restarting the program  
- Clean interactive terminal prompts  

---

## 📂 Project Structure

```
Number Guessing Game CLI/
├─ index.js
└─ package.json
```

---

## 🔧 How It Works

1. User selects a difficulty level.  
2. The program generates a random number within the corresponding range:  
   - Easy: 1–10  
   - Medium: 1–50  
   - Hard: 1–100  
3. User guesses until the number is matched.  
4. Feedback is displayed each time (too high / too low).  
5. When correct, user is asked if they want to play again.

Uses Node's built‑in `readline` module for terminal interaction.

---

# 📘 CLI Usage

| Command | Description |
|---------|-------------|
| `node index.js` | Starts the number guessing game |

Example Output:

```
Welcome to the Number Guessing Game!
Choose a difficulty:
1. Easy (1–10)
2. Medium (1–50)
3. Hard (1–100)

Enter your guess:
Too high!
Too low!
Correct! You guessed the number!
Play again? (yes/no)
```

---

## 🧱 Tech Stack

| Layer   | Technology |
|---------|------------|
| Runtime | Node.js (v25) |
| Input   | readline |
| Logic   | JavaScript |

---

## 📜 License

MIT License — free for educational and portfolio use.
