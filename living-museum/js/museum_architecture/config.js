/**
 * Add a room by adding one entry. `query` is the museum search term and
 * `match` must appear in the title or tags of a painting.
 */
export const ROOMS = Object.freeze({
    lobby: { name: 'Lobby', color: '#b0c8d8' },
    water: {name: 'Water', color: '#8fc8d8', glimpse: 'images/the-great-wave-off-kanagawa.jpg', query: 'water', match: /water|sea|river|pond|boat/i},
    landscapes: { name: 'Landscapes', color: '#b8c99a', glimpse: 'images/wheat-field-with-cypresses.jpg', query: 'landscape', match: /landscape|tree|field/i },
    flowers: { name: 'Flowers', color: '#cb7bcbe1', glimpse: 'images/basket-of-flowers.jpg', query: 'flowers', match: /flower|garden/i },
    portraits: { name: 'Portraits', color: '#e4b78d', glimpse: 'images/portrait.jpg', query: 'portrait', match: /portrait/i }
})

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