import { startMuseum } from './museum_architecture/museum.js';

const $ = (id) => document.getElementById(id);

function init() {
    startMuseum();
}

try {
  init();
} catch (error) {
    console.error('Museum initialization failed:', error);
    
    const status = $('status');
    if (status) {
        status.textContent = error.message;
    }
}
