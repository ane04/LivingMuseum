/**
 * Add a room by adding one entry. `query` is the museum search term and
 * `match` must appear in the title or tags of a painting.
 */
export const ROOMS = Object.freeze({
    lobby: { name: 'Lobby', color: '#b0c8d8' },
    water: {name: 'Water', color: '#8fc8d8', glimpse: 'images/water/the-great-wave-off-kanagawa.jpg', imageFolder: 'images/water'},
    landscapes: { name: 'Landscapes', color: '#b8c99a', glimpse: 'images/landscapes/wheat-field-with-cypresses.jpg', imageFolder: 'images/landscapes'},
    flowers: { name: 'Flowers', color: '#cb7bcbe1', glimpse: 'images/flowers/basket-of-flowers.jpg', imageFolder: 'images/flowers'},
    portraits: { name: 'Portraits', color: '#e4b78d', glimpse: 'images/portraits/portrait.jpg', imageFolder: 'images/portraits'}
})

/** Paintings belonging to each room. */
export const PAINTINGS = {
    water: ['the-great-wave-off-kanagawa.jpg', 'water-lilies.jpg'],
    flowers: ['basket-of-flowers.jpg', 'sunflowers.jpg'],
    landscapes: ['cypresses.jpg', 'wheat-field-with-cypresses.jpg'],
    portraits: ['portrait1.jpg', 'portrait2.jpg', 'portrait3.jpg']
};

/** Each pair is a doorway that works in both directions. */
export const CORRIDORS = Object.freeze([
    ['lobby', 'water'],
    ['lobby', 'landscapes'],
    ['lobby', 'flowers'],
    ['water', 'landscapes'],
    ['landscapes', 'portraits'],
    ['flowers', 'portraits']
]);

export const PAINTINGS_PER_ROOM = 5;