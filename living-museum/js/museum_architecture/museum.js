import { drawMuseumMap } from './map.js';
import { ROOMS } from './config.js';
import { showLobby } from './lobby.js';
import { showExhibition } from './exhibition.js';
import { addGlimpse } from './lobby.js';


const $ = (id) => document.getElementById(id);
let room = 'lobby';
let index = 0;
let target = null; // room the visitor is searching for
let slide = 0; // walking direction, used for the animation

export function startMuseum() {
    //Every visit begins at the entrance
    history.replaceState(null, '', '#/lobby');
    $('map-button').addEventListener('click', openMap);

    window.addEventListener('hashchange', route);

    route();
}

function route() {
    const[key] = location.hash.slice(2).split('/');
    //current room, otherwise lobby
    room = ROOMS[key] ? key : `lobby`; 

    const inLobby = room === 'lobby';
    // if inLobby, then welcome section appears and painting section is hidden
    if (inLobby) {
        showLobby();
        addGlimpse();
    } else {
        showExhibition(room);
    }
}

function openMap() {
  drawMuseumMap(room, target);
  if (!$('map-dialog').open) {
    $('map-dialog').showModal();
  }
}