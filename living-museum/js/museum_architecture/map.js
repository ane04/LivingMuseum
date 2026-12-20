import { ROOMS, CORRIDORS } from './config.js';

const CELL_SIZE = 110;
const DOOR_WIDTH = 24;

const FLOOR_GRID = [
  ['lobby',    'lobby',     'landscapes'],
  ['flowers', 'water',     'landscapes'],
  ['flowers', 'portraits', 'portraits']
];

/** Check whether two rooms are connected. */
function areConnected(firstRoom, secondRoom) {
  return CORRIDORS.some(
    ([first, second]) => 
        (first === firstRoom && second === secondRoom) || (first === secondRoom && second === firstRoom));
}

/** Get all rooms directly connected to a room. */
function getConnectedRooms(room) {
    return CORRIDORS
        .filter(([first, second]) => first === room || second === room)
        .map(([first, second]) => first === room ? second : first);
}

/** Find all grid cells occupied by a room. */
function getRoomCells(room) {
    const cells = [];

    FLOOR_GRID.forEach((row, rowIndex) => {
        row.forEach((cell, colIndex) => {
            if (cell === room) {
                cells.push({ col: colIndex, row: rowIndex });
            }
        });
    });

    return cells;
}

/** Calculate the center of a room, */
function getRoomCenter(room) {
    const cells = getRoomCells(room);

    if (!cells.length) return null;

    const avgRow = cells.reduce((sum, cell) => sum + cell.row + 0.5, 0) / cells.length;
    const avgCol = cells.reduce((sum, cell) => sum + cell.col + 0.5, 0) / cells.length;

    return {
        coordinateX: avgCol * CELL_SIZE,
        coordinateY: avgRow * CELL_SIZE
    }
}

/** Draw the colored cells belonging to a room. */
function createRoom(room, state) {
    const cells = getRoomCells(room);
    const color = ROOMS[room].color;

    if (!cells.length) return '';

    const columns = cells.map(cell => cell.col);
    const rows = cells.map(cell => cell.row);

    const minCol = Math.min(...columns);
    const maxCol = Math.max(...columns);

    const minRow = Math.min(...rows);
    const maxRow = Math.max(...rows);

    return `
        <rect 
            class="map-room-fill ${state}"
            x="${minCol * CELL_SIZE}" 
            y="${minRow * CELL_SIZE}" 
            width="${(maxCol - minCol + 1) * CELL_SIZE}" 
        height="${(maxRow - minRow + 1) * CELL_SIZE}" 
        fill="${color}" />
    `;
}

/** Draw the room name and current-location marker. */
function createRoomLabel(room, isCurrentLocation) {
    const center = getRoomCenter(room);
    if (!center) return '';

    const name = ROOMS[room].name;

    return `
        <text 
            class="map-label"
            x="${center.coordinateX}" 
            y="${center.coordinateY}" 
        >${name}</text>

        ${isCurrentLocation ? `
            <circle 
                class="you-are-here"
                cx="${center.coordinateX}" 
                cy="${center.coordinateY + 15}" 
                r="5"
            />
        ` : ''}
    `;
}

/** Create one complete interactive room. */
function createInteractiveRoom(room, currentRoom, targetRoom) {
    const isCurrent = room === currentRoom;
    const isTarget = room === targetRoom;
    const isNeighbor = getConnectedRooms(currentRoom).includes(room);

    const state = isCurrent ? 'here' : isNeighbor ? 'near' : 'far';

    return `
        <g class="map-room ${state} ${isTarget ? "target" : ''}" 
            data-room="${room}"
            ${isNeighbor ? `role="link" tabindex="0"` : ''}
            aria-label="Go-to ${ROOMS[room].name} room" 
        >

            ${createRoom(room, state)}
            ${createRoomLabel(room, isCurrent)}
        </g>
    `;
}

/** Draw a wall between two points. When hasDoor is true, leave an opening. */
function createWall(firstXCoord, firstYCoord, secondXCoord, secondYCoord, hasDoor = false) {
    if(!hasDoor) {
        return createLine(firstXCoord, firstYCoord, secondXCoord, secondYCoord);
    }

    if (firstYCoord === secondYCoord) {
    // Horizontal wall with a door
        const {doorStart, doorEnd} = calculateDoorPosition(firstXCoord, secondXCoord);
        return (createLine(firstXCoord, firstYCoord, doorStart, secondYCoord) +
                createLine(doorEnd, firstYCoord, secondXCoord, secondYCoord));
    }

    if (firstXCoord === secondXCoord) {
    // Vertical wall with a door
        const {doorStart, doorEnd} = calculateDoorPosition(firstYCoord, secondYCoord);
        return (createLine(firstXCoord, firstYCoord, firstXCoord, doorStart) +
                createLine(firstXCoord, doorEnd, secondXCoord, secondYCoord));
    }
    //ToDO: Error Exception
    throw new Error('Walls must be horizontal or vertical.');

}

function calculateDoorPosition(firstCoord, secondCoord) {
    const wallLength = Math.abs(secondCoord - firstCoord);
    const doorWidth = Math.min(DOOR_WIDTH, wallLength * 0.6);

    const wallCenter = (firstCoord + secondCoord) / 2;
    const doorStart = wallCenter - doorWidth / 2;
    const doorEnd = wallCenter + doorWidth / 2;

    return { doorStart, doorEnd };
}

/** Create an SVG line between two points. */
function createLine(firstXCoord, firstYCoord, secondXCoord, secondYCoord) {
    return `
        <line class="map-wall"
        x1="${firstXCoord}" y1="${firstYCoord}"
        x2="${secondXCoord}" y2="${secondYCoord}"
        />
    `;
}

/** Draw the boundaries around one grid cell. */
function createCellWalls(col, row, room) {
    const left = col * CELL_SIZE;
    const right = left + CELL_SIZE;
    const top = row * CELL_SIZE;
    const bottom = top + CELL_SIZE;

    const rightRoom = FLOOR_GRID[row]?.[col + 1];
    const bottomRoom = FLOOR_GRID[row + 1]?.[col];

    let walls = '';

    // Exterior top wall
    if (row === 0) {
        walls += createWall(left, top, right, top);
    }

    // Exterior left wall
    if (col === 0) {
        walls += createWall(left, top, left, bottom);
    }

    // Right wall
    if (rightRoom !== room) {
        const hasDoor = rightRoom ? areConnected(room, rightRoom) : false;
        walls += createWall(right, top, right, bottom, hasDoor);
    }

    // Bottom wall
    if (bottomRoom !== room) {
        const hasDoor = bottomRoom ? areConnected(room, bottomRoom) : false;
        walls += createWall(left, bottom, right, bottom, hasDoor);
    }

    return walls;
}   

/** Generate all walls in the museum. */
function createWalls() {
    return FLOOR_GRID.flatMap((row, rowIndex) =>
        row.map((room, colIndex) => 
            createCellWalls(colIndex, rowIndex, room)).join('')
        ).join('')
}

/** Generate the complete SVG for the museum map. */
export function createMuseumMap(currentRoom, targetRoom) {
    const width = FLOOR_GRID[0].length * CELL_SIZE;
    const height = FLOOR_GRID.length * CELL_SIZE;

    const rooms = Object.keys(ROOMS)
        .filter(room => getRoomCells(room).length > 0)
        .map(room => createInteractiveRoom(room, currentRoom, targetRoom))
        .join('');

    return `
    <svg
      viewBox="-12 -12 ${width + 24} ${height + 24}"
      role="group"
      aria-label="Interactive museum floor plan"
    >
      <g class="map-rooms">
        ${rooms}
      </g>

      <g class="map-walls">
        ${createWalls()}
      </g>
    </svg>
  `;
}

function attachNavigationHandlers(container) {
    container.querySelectorAll('.map-room.near').forEach(roomElement => {
        const destination = roomElement.dataset.room;

        const navigateToRoom = () => {
            location.hash = `#/${destination}`;
            document.getElementById('map-dialog').close();
        }

        roomElement.addEventListener('click', navigateToRoom);
        roomElement.addEventListener('keydown', event => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                navigateToRoom();
            }
        });
    });
}

/** Render the museum map. */
export function drawMuseumMap(currentRoom, targetRoom = null) {
    const container = document.getElementById('map');
    if (!container) return;

    container.innerHTML = createMuseumMap(currentRoom, targetRoom);
    attachNavigationHandlers(container);
}