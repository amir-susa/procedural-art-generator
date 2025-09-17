// ====================
// 1. DOM Element References
// ====================
const canvas = document.getElementById('artCanvas');
const ctx = canvas.getContext('2d');
const controls = document.querySelectorAll('.controls input, .controls button, .controls select');

// Individual controls for specific event listeners or values
const shapeSelect = document.getElementById('shapeSelect');
const bgColorInput = document.getElementById('bgColor');
const downloadButton = document.getElementById('downloadBtn');
const adjustButtons = document.querySelectorAll('.adjust-btn');


// ====================
// 2. Main Drawing Function & Logic
// ====================
function drawArt() {
    // A. Get all current control values
    const settings = {
        count: document.getElementById('circleCount').value,
        size: document.getElementById('circleSize').value,
        color: document.getElementById('circleColor').value,
        shape: shapeSelect.value,
        bgColor: bgColorInput.value
    };

    // B. Clear canvas and set background color
    ctx.fillStyle = settings.bgColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // C. Call the correct drawing function based on the selected shape
    switch (settings.shape) {
        case 'circle':
        case 'square':
        case 'triangle':
            drawRandomShapes(settings);
            break;
        case 'connectedGrid':
            drawConnectedGrid(settings);
            break;
        default:
            console.error('Unknown shape selected.');
    }
}

// ====================
// 3. Pattern-Specific Drawing Functions
// ====================
function drawRandomShapes(settings) {
    ctx.fillStyle = settings.color;
    for (let i = 0; i < settings.count; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        
        ctx.beginPath();
        if (settings.shape === 'circle') {
            ctx.arc(x, y, settings.size, 0, Math.PI * 2);
            ctx.fill();
        } else if (settings.shape === 'square') {
            ctx.fillRect(x - settings.size / 2, y - settings.size / 2, settings.size, settings.size);
        } else if (settings.shape === 'triangle') {
            const triangleSize = settings.size * 2;
            ctx.moveTo(x, y - triangleSize / 2);
            ctx.lineTo(x + triangleSize / 2, y + triangleSize / 2);
            ctx.lineTo(x - triangleSize / 2, y + triangleSize / 2);
            ctx.closePath();
            ctx.fill();
        }
    }
}

function drawConnectedGrid(settings) {
    const gap = canvas.width / settings.count;
    const gridPoints = [];

    // Create grid points
    for (let x = 0; x < settings.count; x++) {
        for (let y = 0; y < settings.count; y++) {
            gridPoints.push({
                x: x * gap + gap / 2,
                y: y * gap + gap / 2
            });
        }
    }

    // Draw lines
    ctx.strokeStyle = settings.color;
    ctx.lineWidth = 1;
    for (let i = 0; i < gridPoints.length; i++) {
        for (let j = i + 1; j < gridPoints.length; j++) {
            const p1 = gridPoints[i];
            const p2 = gridPoints[j];
            const distance = Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));
            if (distance < 100) {
                ctx.beginPath();
                ctx.moveTo(p1.x, p1.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.stroke();
            }
        }
    }

    // Draw circles
    ctx.fillStyle = settings.color;
    for (const point of gridPoints) {
        ctx.beginPath();
        ctx.arc(point.x, point.y, settings.size, 0, Math.PI * 2);
        ctx.fill();
    }
}


// ====================
// 4. Utility Functions
// ====================
function downloadArt() {
    const link = document.createElement('a');
    link.download = 'my-procedural-art.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
}


// ====================
// 5. Event Listeners and Initialization
// ====================
function setupEventListeners() {
    // Real-time updates for sliders and dropdowns
    controls.forEach(control => {
        control.addEventListener('input', drawArt);
        control.addEventListener('change', drawArt);
    });

    // Adjust buttons for fine-tuning
    adjustButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetId = button.dataset.target;
            const adjustment = parseInt(button.dataset.adjust);
            const targetInput = document.getElementById(targetId);
            
            let currentValue = parseInt(targetInput.value);
            currentValue += adjustment;
            
            // Constrain value within min/max
            currentValue = Math.max(parseInt(targetInput.min), Math.min(parseInt(targetInput.max), currentValue));
            
            targetInput.value = currentValue;
            drawArt();
        });
    });

    // Download button
    downloadButton.addEventListener('click', downloadArt);
}

// Initial call to set everything up
setupEventListeners();
drawArt();