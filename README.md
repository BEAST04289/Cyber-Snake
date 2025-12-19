# Cyber-Snake: Retro Revival Challenge

## Overview
**Cyber-Snake** is a modern, cyberpunk-themed twist on the classic Snake game, built for the **Kiro Week 4 Challenge: Retro Revival**.

In this version, you play as a **Firewall** (the snake) protecting the system. Your goal is to collect **Data Packets** (food) while avoiding **AI-Generated Viruses** (enemies) that actively track and hunt you down.

## Features
- **Retro Revival Theme:** Classic Snake gameplay with a Cyberpunk aesthetic.
- **AI Twist:** Enemies (Viruses) use a tracking algorithm to chase the player, adding a layer of complexity beyond simple obstacle avoidance.
- **Visuals:** Neon glow effects, CRT-style scanlines (simulated via CSS), and a dark grid background.

## How to Play
1. Open `index.html` in your web browser.
2. Use the **Arrow Keys** to control the Firewall.
3. Collect **Blue Data Packets** to increase your score and length.
4. Avoid **Red Viruses** and your own tail.
5. Survive as long as possible!

## Project Structure
- `index.html`: Main game entry point.
- `style.css`: Cyberpunk styling and animations.
- `script.js`: Game logic, including the Snake movement and Virus AI.
- `.kiro/`: Configuration directory for the challenge.

## Technologies Used
- HTML5 Canvas
- CSS3 (Flexbox, Shadows, Animations)
- JavaScript (ES6+)
- **Built with:** GitHub Copilot (Microsoft/OpenAI) - Used for game logic generation, CSS styling, and "Complex Logic" implementation for enemy tracking.

## AI Implementation Details
This project demonstrates the "Retro Revival" theme by reimagining Snake with a Cyberpunk aesthetic.
- **Game AI:** The "Virus" enemies utilize a heuristic tracking algorithm (Manhattan distance minimization) to actively hunt the player, fulfilling the "Complex Logic" requirement.
- **Development AI:** The entire codebase was accelerated using GitHub Copilot, demonstrating the velocity and capability of modern AI coding assistants.

