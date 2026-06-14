import { KEYBOARD_ROWS, getNoteColor } from '../notes.js';
import './VirtualPiano.css';

export default function VirtualPiano({ activeKeys, onKeyPress }) {
  const [topRow, bottomRow] = KEYBOARD_ROWS;

  return (
    <div className="virtual-piano">
      <div className="piano-row top-row">
        {topRow.map((key, i) => {
          if (key.spacer && !key.note) {
            return <div key={i} className={`piano-spacer ${key.black ? 'black-spacer' : ''}`} />;
          }
          const active = activeKeys.has(key.note);
          return (
            <button
              key={i}
              className={`piano-key black-key${active ? ' active' : ''}`}
              style={{ '--note-color': getNoteColor(key.note) }}
              onMouseDown={() => onKeyPress(key.note)}
              title={`${key.note} (${key.key?.toUpperCase()})`}
            >
              <span className="key-label">{key.key?.toUpperCase()}</span>
              <span className="note-label">{key.note}</span>
            </button>
          );
        })}
      </div>
      <div className="piano-row bottom-row">
        {bottomRow.map((key, i) => {
          const active = activeKeys.has(key.note);
          return (
            <button
              key={i}
              className={`piano-key white-key${active ? ' active' : ''}`}
              style={{ '--note-color': getNoteColor(key.note) }}
              onMouseDown={() => onKeyPress(key.note)}
              title={`${key.note} (${key.key?.toUpperCase()})`}
            >
              <span className="key-label">{key.key?.toUpperCase()}</span>
              <span className="note-label">{key.note}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
