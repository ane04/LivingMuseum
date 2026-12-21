import { ROOMS, PAINTINGS } from './config.js';

let swipeInitialized = false;
let currentPaintings = [];
let paintingIndex = 0;
const SWIPE_THRESHOLD = 50;

/** Display an exhibition room. */
export function showExhibition(room) {
    document.getElementById('welcome').hidden = true;
    document.querySelector('main').hidden = false;

    currentPaintings = getPaintings(room);
    paintingIndex = 0;

    if (currentPaintings.length > 0) {
        showPainting(0);
    }

    if (!swipeInitialized) {
        setupSwipe();
        swipeInitialized = true;
    }
}

/** Draw a painting onto the exhibition canvas. */
function displayPaintings(imagePath) {
    const canvas = document.getElementById('canvas');
    const context = canvas.getContext('2d');

    const painting = new Image();
    painting.src = imagePath;

    painting.onload = () => {
        // Clear the canvas before drawing the new painting
        context.clearRect(0, 0, canvas.width, canvas.height);
        canvas.width = painting.naturalWidth;
        canvas.height = painting.naturalHeight;
        context.drawImage(painting, 0, 0);
    }
}

/** Get the image paths for a room. */
function getPaintings(roomId) {
    const folder = ROOMS[roomId]?.imageFolder;
    const paintings = PAINTINGS[roomId] || [];

    if (!folder) return [];

    return paintings.map(filename => `${folder}/${filename}`);
}

/** Display a painting by its index. */
function showPainting(index) {
    if (index < 0 || index >= currentPaintings.length) {
        return;
    }

    paintingIndex = index;

    displayPaintings(currentPaintings[paintingIndex]);
}

/** Move to the next or previous painting. */
function changePainting(direction) {
    showPainting(paintingIndex + direction);
}

/** Detect horizontal swipes on the exhibition floor. */
function setupSwipe() {
    const floor = document.getElementById('floor');

    let startX = null;

    floor.addEventListener('pointerdown', event => {
        startX = event.clientX;
    });

    floor.addEventListener('pointerup', event => {
        if (startX === null) return;

        const distance = event.clientX - startX;

        if (Math.abs(distance) >= SWIPE_THRESHOLD) {
            // Swipe left -> next painting
            // Swipe right -> previous painting
            changePainting(distance < 0 ? 1 : -1);
        }

        startX = null;
    });

    floor.addEventListener('pointercancel', () => {
        startX = null;
    });
}