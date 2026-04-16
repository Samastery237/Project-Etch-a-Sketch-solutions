const container = document.querySelector('#container');
const btn = document.querySelector('#reset-btn');

function getRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

function createGrid(size) {
    container.innerHTML = '';
    const squareSize = 550 / size; 

    for (let i = 0; i < size * size; i++) {
        const div = document.createElement('div');
        div.classList.add('square');
        div.style.width = `${squareSize}px`;
        div.style.height = `${squareSize}px`;

        div.addEventListener('mouseover', () => {
            div.style.backgroundColor = getRandomColor();
            div.style.boxShadow = `0 0 10px ${div.style.backgroundColor}`;
        });

        container.appendChild(div);
    }
}

btn.addEventListener('click', () => {
    let newSize = prompt("Enter grid size (1-100):");
    if (newSize > 0 && newSize <= 100) {
        createGrid(newSize);
    } else if (newSize !== null) {
        alert("Pick a number between 1 and 100!");
    }
});

createGrid(16);