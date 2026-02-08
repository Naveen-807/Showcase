/**
 * FrankyDocs - SUPER NEAT SCRIPT
 * Unique "Cyber-Doc" Logic
 */

class SuperPong {
    constructor() {
        this.canvas = document.getElementById('super-pong-canvas');
        if (!this.canvas) return;

        this.ctx = this.canvas.getContext('2d');
        this.colors = {
            cyan: '#38bdf8',
            red: '#ef4444',
            blue: '#1e40af',
            dark: '#0f172a'
        };

        this.balls = [];
        this.ballCount = 2; // "Cola-Powered" Multi-ball
        this.paddleHeight = 100;
        this.paddleWidth = 15;

        this.init();
        this.animate();

        window.addEventListener('resize', () => this.resize());
    }

    init() {
        this.resize();
        this.balls = [];
        for (let i = 0; i < this.ballCount; i++) {
            this.balls.push(this.createBall());
        }

        this.leftPaddle = { x: 50, y: this.canvas.height / 2 - 50 };
        this.rightPaddle = { x: this.canvas.width - 65, y: this.canvas.height / 2 - 50 };
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        if (this.rightPaddle) this.rightPaddle.x = this.canvas.width - 65;
    }

    createBall() {
        return {
            x: this.canvas.width / 2,
            y: this.canvas.height / 2,
            size: 18,
            vx: (Math.random() > 0.5 ? 1 : -1) * (4 + Math.random() * 2),
            vy: (Math.random() - 0.5) * 8,
            color: Math.random() > 0.5 ? this.colors.cyan : this.colors.red
        };
    }

    drawPixelRect(x, y, w, h, color) {
        this.ctx.fillStyle = color;
        // Neat thick pixel borders
        this.ctx.fillRect(x, y, w, h);
        this.ctx.strokeStyle = this.colors.dark;
        this.ctx.lineWidth = 2;
        this.ctx.strokeRect(x, y, w, h);
    }

    update() {
        this.balls.forEach(ball => {
            ball.x += ball.vx;
            ball.y += ball.vy;

            // Wall bounce
            if (ball.y <= 0 || ball.y >= this.canvas.height) ball.vy *= -1;

            // Paddle collision
            if (ball.x <= this.leftPaddle.x + this.paddleWidth &&
                ball.y >= this.leftPaddle.y && ball.y <= this.leftPaddle.y + this.paddleHeight) {
                ball.vx = Math.abs(ball.vx) * 1.05;
                ball.vy += (ball.y - (this.leftPaddle.y + 50)) * 0.1;
                this.createImpact(ball.x, ball.y, ball.color);
            }

            if (ball.x >= this.rightPaddle.x - ball.size &&
                ball.y >= this.rightPaddle.y && ball.y <= this.rightPaddle.y + this.paddleHeight) {
                ball.vx = -Math.abs(ball.vx) * 1.05;
                ball.vy += (ball.y - (this.rightPaddle.y + 50)) * 0.1;
                this.createImpact(ball.x, ball.y, ball.color);
            }

            // Reset ball
            if (ball.x < 0 || ball.x > this.canvas.width) {
                Object.assign(ball, this.createBall());
            }
        });

        // AI Paddles (SUPER Robotic)
        const targetBallLeft = this.balls.reduce((prev, curr) => (curr.x < prev.x ? curr : prev));
        const targetBallRight = this.balls.reduce((prev, curr) => (curr.x > prev.x ? curr : prev));

        this.leftPaddle.y += (targetBallLeft.y - (this.leftPaddle.y + 50)) * 0.1;
        this.rightPaddle.y += (targetBallRight.y - (this.rightPaddle.y + 50)) * 0.1;

        // Bounds
        [this.leftPaddle, this.rightPaddle].forEach(p => {
            p.y = Math.max(0, Math.min(this.canvas.height - this.paddleHeight, p.y));
        });
    }

    createImpact(x, y, color) {
        // Subtle pixel flash could go here
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw Center Line (Neat Dotted)
        this.ctx.setLineDash([15, 15]);
        this.ctx.strokeStyle = 'rgba(15, 23, 42, 0.05)';
        this.ctx.beginPath();
        this.ctx.moveTo(this.canvas.width / 2, 0);
        this.ctx.lineTo(this.canvas.width / 2, this.canvas.height);
        this.ctx.stroke();
        this.ctx.setLineDash([]);

        // Draw Paddles
        this.drawPixelRect(this.leftPaddle.x, this.leftPaddle.y, this.paddleWidth, this.paddleHeight, this.colors.blue);
        this.drawPixelRect(this.rightPaddle.x, this.rightPaddle.y, this.paddleWidth, this.paddleHeight, this.colors.red);

        // Draw Balls
        this.balls.forEach(ball => {
            this.drawPixelRect(ball.x, ball.y, ball.size, ball.size, ball.color);
        });
    }

    animate() {
        this.update();
        this.draw();
        requestAnimationFrame(() => this.animate());
    }
}

// ===== Utility Functions =====
function copyEmail() {
    const email = document.getElementById('agent-email').textContent;
    navigator.clipboard.writeText(email).then(() => {
        const toast = document.getElementById('copy-toast');
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2000);
    });
}

function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// ===== Init =====
document.addEventListener('DOMContentLoaded', () => {
    new SuperPong();
    console.log('🚀 FrankyDocs "SUPER" Update Initialized');
});
