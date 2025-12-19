# Cyber-Snake: Reviving the Classic with an AI Twist

**Challenge:** Kiro Week 4 - Retro Revival
**Theme:** Retro Game with Modern AI Twist

## The Problem
The challenge was to take a classic "Retro" game or UI and reinvent it with a modern twist, specifically incorporating "Complex Logic" or AI elements. I chose the classic **Snake** game, a staple of early mobile gaming, but I wanted to move away from the simple "eat and grow" mechanic. I wanted the environment to fight back.

## The Solution: Cyber-Snake
I built **Cyber-Snake**, a Cyberpunk-themed survival game where the player acts as a Firewall protecting a system.
- **The Retro Element:** The core movement and grid-based gameplay are faithful to the original Snake.
- **The AI Twist:** Instead of static walls or random obstacles, I introduced **"Virus" enemies**. These aren't just moving obstacles; they use a **Manhattan Distance tracking algorithm** to actively hunt the player. This adds a layer of strategy—you can't just avoid them; you have to outmaneuver them.

## How Kiro Accelerated Development
Using Kiro (powered by GitHub Copilot/OpenAI models) allowed me to focus on the *design* and *logic* rather than the syntax.

### 1. Instant Prototyping
I prompted Kiro: *"Create a Snake game where the snake is a firewall collecting data packets. Add 'Virus' enemies that slowly follow the player coordinates."*
Within seconds, I had a working HTML5 Canvas prototype. This would have taken me hours to set up manually.

### 2. Solving Complex Logic
The most critical part was the enemy AI. I needed the viruses to follow the player but not be impossible to beat. Kiro generated this heuristic tracking function:

```javascript
moveViruses() {
    const head = this.snake[0];
    this.viruses.forEach(virus => {
        // Simple tracking AI - Manhattan movement (one axis at a time)
        const dx = head.x - virus.x;
        const dy = head.y - virus.y;

        if (Math.abs(dx) > Math.abs(dy)) {
            // Move horizontally
            if (dx > 0) virus.x++;
            else virus.x--;
        } else {
            // Move vertically
            if (dy > 0) virus.y++;
            else virus.y--;
        }
    });
}
```
This code snippet demonstrates the "Complex Logic" requirement. It calculates the distance to the player and moves the enemy one step closer on the axis with the largest gap, creating a relentless "chasing" behavior.

### 3. Aesthetic Polish
I wanted a "Neon/Cyberpunk" look. Kiro generated the CSS for the glowing grid background and the neon text effects, transforming a basic canvas game into a visually striking retro-revival piece.

## Conclusion
This project demonstrates how AI tools like Kiro can transform a simple idea into a polished, complex application in record time. By handling the boilerplate and algorithmic implementation, Kiro freed me to focus on the creative direction and game mechanics.

**[Link to GitHub Repository]**
