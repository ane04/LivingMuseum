import { ROOMS, CORRIDORS } from './config.js';

/** Display the museum lobby. */
export function showLobby() {
    document.getElementById('welcome').hidden = false;
    //document.querySelector('main').hidden = true;
}

export function addGlimpse() {
    const container = document.getElementById('lobby-doors');

    if (!container) return;

    const neighbors = getLobbyNeighbors();
    const doorsToShow = neighbors
        .filter(room => ROOMS[room]?.glimpse)
        .map(room => createDoorGlimpse(room));

    container.replaceChildren(...doorsToShow);
}

/** Find rooms directly connected to the Lobby. */
function getLobbyNeighbors() {
    return CORRIDORS
        .filter(([first, second]) =>
            first === 'lobby' || second === 'lobby'
        )
        .map(([first, second]) =>
            first === 'lobby' ? second : first
        );
}

function createDoorGlimpse(roomId) {
    const door = document.createElement('a');
    const room = ROOMS[roomId];

    door.href = `#/${roomId}`;
    door.className = 'door-glimpse';
    door.setAttribute('aria-label', `Enter ${room.name}`)
    door.title = room.name;

    const image = document.createElement('img');
    image.src = room.glimpse;
    image.alt = '';

    const label = document.createElement('span');
    label.className = 'door-label';
    label.textContent = room.name;
    door.append(image,label);

    return door;
}