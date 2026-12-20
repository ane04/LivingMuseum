/** Display an exhibition room. */
export function showExhibition(room) {
    document.getElementById('welcome').hidden = true;
    document.querySelector('main').hidden = false;

    displayPaintings(room);
}