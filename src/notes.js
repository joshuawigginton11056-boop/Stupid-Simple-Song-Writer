// All notes in the piano roll (C2 to B5)
export const OCTAVES = [2, 3, 4, 5];
export const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

export const ALL_NOTES = [];
for (let oct = 5; oct >= 2; oct--) {
  for (let i = NOTE_NAMES.length - 1; i >= 0; i--) {
    ALL_NOTES.push(`${NOTE_NAMES[i]}${oct}`);
  }
}

// QWERTY -> note mapping (two rows: white keys on home row, black on top)
// Visual layout mirrors a real piano keyboard
export const KEY_NOTE_MAP = {
  // Home row = white keys starting at C4
  'a': 'C4', 's': 'D4', 'd': 'E4', 'f': 'F4',
  'g': 'G4', 'h': 'A4', 'j': 'B4', 'k': 'C5',
  'l': 'D5', ';': 'E5',
  // Top row = black keys
  'w': 'C#4', 'e': 'D#4', 't': 'F#4',
  'y': 'G#4', 'u': 'A#4', 'i': 'C#5',
  'o': 'D#5',
  // Z row = lower octave white keys
  'z': 'C3', 'x': 'D3', 'c': 'E3', 'v': 'F3',
  'b': 'G3', 'n': 'A3', 'm': 'B3',
  // Q row = lower octave black keys
  'q': 'C#3', 'r': 'D#3', 'p': 'F#3',
};

export const NOTE_COLORS = {
  'C': '#e74c3c', 'C#': '#e67e22',
  'D': '#f1c40f', 'D#': '#2ecc71',
  'E': '#1abc9c', 'F': '#3498db',
  'F#': '#2980b9', 'G': '#9b59b6',
  'G#': '#8e44ad', 'A': '#e91e8c',
  'A#': '#c0392b', 'B': '#16a085',
};

export function getNoteColor(note) {
  const name = note.replace(/\d/, '');
  return NOTE_COLORS[name] || '#888';
}

export function isBlackKey(noteName) {
  return noteName.includes('#');
}

// Piano keyboard definition for the visual keyboard component
// Groups keys as they appear on the keyboard rows
export const KEYBOARD_ROWS = [
  // Upper row: black keys (Q row maps to C3 octave blacks, W row maps to C4 octave blacks)
  [
    { key: 'q', note: 'C#3', black: true },
    { key: null, note: null, black: true, spacer: true },
    { key: 'r', note: 'D#3', black: true },
    { key: null, note: null, black: false, spacer: true },
    { key: null, note: null, black: false, spacer: true },
    { key: 'w', note: 'C#4', black: true },
    { key: null, note: null, black: true, spacer: true },
    { key: 'e', note: 'D#4', black: true },
    { key: null, note: null, black: false, spacer: true },
    { key: 't', note: 'F#4', black: true },
    { key: null, note: null, black: true, spacer: true },
    { key: 'y', note: 'G#4', black: true },
    { key: null, note: null, black: true, spacer: true },
    { key: 'u', note: 'A#4', black: true },
    { key: null, note: null, black: false, spacer: true },
    { key: 'i', note: 'C#5', black: true },
    { key: null, note: null, black: true, spacer: true },
    { key: 'o', note: 'D#5', black: true },
  ],
  // Home row: white keys
  [
    { key: 'z', note: 'C3', black: false },
    { key: 'x', note: 'D3', black: false },
    { key: 'c', note: 'E3', black: false },
    { key: 'v', note: 'F3', black: false },
    { key: 'b', note: 'G3', black: false },
    { key: 'n', note: 'A3', black: false },
    { key: 'm', note: 'B3', black: false },
    { key: 'a', note: 'C4', black: false },
    { key: 's', note: 'D4', black: false },
    { key: 'd', note: 'E4', black: false },
    { key: 'f', note: 'F4', black: false },
    { key: 'g', note: 'G4', black: false },
    { key: 'h', note: 'A4', black: false },
    { key: 'j', note: 'B4', black: false },
    { key: 'k', note: 'C5', black: false },
    { key: 'l', note: 'D5', black: false },
    { key: ';', note: 'E5', black: false },
  ],
];
