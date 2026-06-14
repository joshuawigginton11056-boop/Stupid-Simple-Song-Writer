import { getNoteColor } from '../notes.js';
import './VirtualPiano.css';

const WW = 42; // white key width
const WH = 130; // white key height
const BW = 28; // black key width
const BH = 80; // black key height
const PADDING = 12;

const WHITE_KEYS = [
  { key: 'z', note: 'C3' },
  { key: 'x', note: 'D3' },
  { key: 'c', note: 'E3' },
  { key: 'v', note: 'F3' },
  { key: 'b', note: 'G3' },
  { key: 'n', note: 'A3' },
  { key: 'm', note: 'B3' },
  { key: 'a', note: 'C4' },
  { key: 's', note: 'D4' },
  { key: 'd', note: 'E4' },
  { key: 'f', note: 'F4' },
  { key: 'g', note: 'G4' },
  { key: 'h', note: 'A4' },
  { key: 'j', note: 'B4' },
  { key: 'k', note: 'C5' },
  { key: 'l', note: 'D5' },
  { key: ';', note: 'E5' },
];

// afterWhiteIndex: the 0-based index of the white key this black key sits after
const BLACK_KEYS = [
  { key: 'q', note: 'C#3', afterWhiteIndex: 0 },
  { key: 'r', note: 'D#3', afterWhiteIndex: 1 },
  { key: 'p', note: 'F#3', afterWhiteIndex: 3 },
  { key: 'w', note: 'C#4', afterWhiteIndex: 7 },
  { key: 'e', note: 'D#4', afterWhiteIndex: 8 },
  { key: 't', note: 'F#4', afterWhiteIndex: 10 },
  { key: 'y', note: 'G#4', afterWhiteIndex: 11 },
  { key: 'u', note: 'A#4', afterWhiteIndex: 12 },
  { key: 'i', note: 'C#5', afterWhiteIndex: 14 },
  { key: 'o', note: 'D#5', afterWhiteIndex: 15 },
];

const totalW = WHITE_KEYS.length * WW + PADDING * 2;
const totalH = WH + PADDING * 2;

export default function VirtualPiano({ activeKeys, onKeyPress }) {
  return (
    <div className="virtual-piano" style={{ width: totalW, height: totalH }}>
      {/* White keys rendered first (lower z-index) */}
      {WHITE_KEYS.map((k, i) => {
        const active = activeKeys.has(k.note);
        return (
          <div
            key={k.note}
            className={`piano-key white-key${active ? ' active' : ''}`}
            style={{
              left: PADDING + i * WW,
              top: PADDING,
              width: WW - 1,
              height: WH,
              '--note-color': getNoteColor(k.note),
            }}
            onMouseDown={() => onKeyPress(k.note)}
            title={`${k.note} (${k.key.toUpperCase()})`}
          >
            <span className="note-name">{k.note}</span>
            <span className="key-label">{k.key.toUpperCase()}</span>
          </div>
        );
      })}

      {/* Black keys rendered on top */}
      {BLACK_KEYS.map((k) => {
        const left = PADDING + (k.afterWhiteIndex + 1) * WW - BW / 2;
        const active = activeKeys.has(k.note);
        return (
          <div
            key={k.note}
            className={`piano-key black-key${active ? ' active' : ''}`}
            style={{
              left,
              top: PADDING,
              width: BW,
              height: BH,
              '--note-color': getNoteColor(k.note),
            }}
            onMouseDown={() => onKeyPress(k.note)}
            title={`${k.note} (${k.key.toUpperCase()})`}
          >
            <span className="note-name">{k.note}</span>
            <span className="key-label">{k.key.toUpperCase()}</span>
          </div>
        );
      })}
    </div>
  );
}
