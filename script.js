const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const statusElement = document.getElementById('status');
const restartBtn = document.getElementById('restartBtn');

const GRID_SIZE = 20;
const TILE_COUNT = canvas.width / GRID_SIZE;

class Game {
    constructor() {
        this.snake = [{x: 10, y: 10}];
        this.velocity = {x: 0, y: 0};
        this.food = this.generateFood();
        this.viruses = [];
        this.score = 0;
        this.gameOver = false;
        this.lastRenderTime = 0;
        this.snakeSpeed = 5; // Moves per second
        this.virusSpeed = 2; // Moves per second (slower than snake)
        this.lastVirusMoveTime = 0;
        
        // Input handling
        document.addEventListener('keydown', this.handleInput.bind(this));
        restartBtn.addEventListener('click', () => this.reset());
        
        // Start loop
        requestAnimationFrame(this.gameLoop.bind(this));
    }

    reset() {
        this.snake = [{x: 10, y: 10}];
        this.velocity = {x: 0, y: 0};
        this.food = this.generateFood();
        this.viruses = [];
        this.score = 0;
        this.gameOver = false;
        this.snakeSpeed = 5;
        scoreElement.innerText = this.score;
        statusElement.innerText = "ONLINE";
        statusElement.style.color = "#0ff";
        restartBtn.style.display = "none";
        
        // Clear existing loop if any (though requestAnimationFrame handles itself usually, logic reset is enough)
    }

    generateFood() {
        let newFood;
        while (true) {
            newFood = {
                x: Math.floor(Math.random() * TILE_COUNT),
                y: Math.floor(Math.random() * TILE_COUNT)
            };
            // Check if food spawns on snake
            let onSnake = this.snake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
            if (!onSnake) break;
        }
        return newFood;
    }

    spawnVirus() {
        // Spawn a virus away from the snake
        let newVirus;
        while (true) {
            newVirus = {
                x: Math.floor(Math.random() * TILE_COUNT),
                y: Math.floor(Math.random() * TILE_COUNT)
            };
            // Ensure distance from snake head
            const dx = newVirus.x - this.snake[0].x;
            const dy = newVirus.y - this.snake[0].y;
            const distance = Math.sqrt(dx*dx + dy*dy);
            
            if (distance > 5) break; 
        }
        this.viruses.push(newVirus);
    }

    handleInput(e) {
        if (this.gameOver) return;

        switch(e.key) {
            case 'ArrowUp':
                if (this.velocity.y === 0) this.velocity = {x: 0, y: -1};
                break;
            case 'ArrowDown':
                if (this.velocity.y === 0) this.velocity = {x: 0, y: 1};
                break;
            case 'ArrowLeft':
                if (this.velocity.x === 0) this.velocity = {x: -1, y: 0};
                break;
            case 'ArrowRight':
                if (this.velocity.x === 0) this.velocity = {x: 1, y: 0};
                break;
        }
    }

    update(currentTime) {
        if (this.gameOver) return;

        const secondsSinceLastRender = (currentTime - this.lastRenderTime) / 1000;
        if (secondsSinceLastRender < 1 / this.snakeSpeed) return;
        
        this.lastRenderTime = currentTime;

        // Skip update if snake is not moving
        if (this.velocity.x === 0 && this.velocity.y === 0) return;

        // Move Snake
        const head = {x: this.snake[0].x + this.velocity.x, y: this.snake[0].y + this.velocity.y};

        // Wall Collision (Wrap around or Die? Let's Die for "Firewall" integrity)
        if (head.x < 0 || head.x >= TILE_COUNT || head.y < 0 || head.y >= TILE_COUNT) {
            this.endGame();
            return;
        }

        // Self Collision
        if (this.snake.some(segment => segment.x === head.x && segment.y === head.y)) {
            this.endGame();
            return;
        }

        this.snake.unshift(head);

        // Check Food
        if (head.x === this.food.x && head.y === this.food.y) {
            this.score += 10;
            scoreElement.innerText = this.score;
            this.food = this.generateFood();
            // Increase speed slightly
            this.snakeSpeed += 0.2;
            // Spawn virus every 50 points
            if (this.score % 30 === 0) {
                this.spawnVirus();
            }
        } else {
            this.snake.pop();
        }

        // Move Viruses (AI Twist)
        // Viruses move slower than snake, but track it
        if (currentTime - this.lastVirusMoveTime > (1000 / this.virusSpeed)) {
            this.moveViruses();
            this.lastVirusMoveTime = currentTime;
        }

        // Check Virus Collision
        if (this.viruses.some(v => v.x === head.x && v.y === head.y)) {
            this.endGame();
            return;
        }
    }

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

    endGame() {
        this.gameOver = true;
        statusElement.innerText = "BREACHED";
        statusElement.style.color = "#f00";
        restartBtn.style.display = "block";
    }

    draw() {
        // Clear
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw Grid (Subtle)
        ctx.strokeStyle = '#111';
        for (let i = 0; i < TILE_COUNT; i++) {
            ctx.beginPath();
            ctx.moveTo(i * GRID_SIZE, 0);
            ctx.lineTo(i * GRID_SIZE, canvas.height);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(0, i * GRID_SIZE);
            ctx.lineTo(canvas.width, i * GRID_SIZE);
            ctx.stroke();
        }

        // Draw Food (Data Packet)
        ctx.fillStyle = '#0ff';
        ctx.shadowBlur = 15;
        ctx.shadowColor = '#0ff';
        ctx.fillRect(this.food.x * GRID_SIZE, this.food.y * GRID_SIZE, GRID_SIZE - 2, GRID_SIZE - 2);
        ctx.shadowBlur = 0;

        // Draw Viruses
        ctx.fillStyle = '#f00';
        ctx.shadowBlur = 15;
        ctx.shadowColor = '#f00';
        this.viruses.forEach(v => {
            ctx.fillRect(v.x * GRID_SIZE, v.y * GRID_SIZE, GRID_SIZE - 2, GRID_SIZE - 2);
        });
        ctx.shadowBlur = 0;

        // Draw Snake (Firewall)
        ctx.fillStyle = '#0f0';
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#0f0';
        this.snake.forEach((segment, index) => {
            // Head is brighter
            if (index === 0) ctx.fillStyle = '#fff';
            else ctx.fillStyle = '#0f0';
            
            ctx.fillRect(segment.x * GRID_SIZE, segment.y * GRID_SIZE, GRID_SIZE - 2, GRID_SIZE - 2);
        });
        ctx.shadowBlur = 0;
    }

    gameLoop(currentTime) {
        window.requestAnimationFrame(this.gameLoop.bind(this));
        this.update(currentTime);
        this.draw();
    }
}

// Start Game
new Game();
