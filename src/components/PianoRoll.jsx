import { useRef, useState, useCallback } from 'react';
import { ALL_NOTES, getNoteColor, isBlackKey } from '../notes.js';
import './PianoRoll.css';

const CELL_W = 40;  // px per beat
const CELL_H = 22;  // px per note row
const LABEL_W = 54; // left label column

export default function PianoRoll({ notes, onChange, beatCount = 32 }) {
  const gridRef = useRef(null);
  const dragging = useRef(null);
  const [hovered, setHovered] = useState(null);

  const noteIndex = useCallback((note) => ALL_NOTES.indexOf(note), []);

  function gridCoordsFromEvent(e) {
    const rect = gridRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - LABEL_W;
    const y = e.clientY - rect.top;
    const beat = Math.max(0, Math.floor(x / CELL_W));
    const row = Math.max(0, Math.min(ALL_NOTES.length - 1, Math.floor(y / CELL_H)));
    return { beat, row };
  }

  function handleGridMouseDown(e) {
    if (e.target.closest('.note-block')) return;
    const { beat, row } = gridCoordsFromEvent(e);
    const note = ALL_NOTES[row];
    const id = `${Date.now()}-${Math.random()}`;
    const newNote = { id, note, beat, duration: 4 };
    onChange([...notes, newNote]);
  }

  function startDrag(e, id) {
    e.preventDefault();
    const note = notes.find(n => n.id === id);
    if (!note) return;
    const rect = gridRef.current.getBoundingClientRect();
    dragging.current = {
      id,
      startX: e.clientX,
      startY: e.clientY,
      origBeat: note.beat,
      origRow: noteIndex(note.note),
    };

    function onMove(me) {
      if (!dragging.current) return;
      const dx = me.clientX - dragging.current.startX;
      const dy = me.clientY - dragging.current.startY;
      const dBeat = Math.round(dx / CELL_W);
      const dRow = Math.round(dy / CELL_H);
      const newBeat = Math.max(0, dragging.current.origBeat + dBeat);
      const newRow = Math.max(0, Math.min(ALL_NOTES.length - 1, dragging.current.origRow + dRow));
      const newNote = ALL_NOTES[newRow];
      onChange(notes.map(n => n.id === id ? { ...n, beat: newBeat, note: newNote } : n));
    }

    function onUp() {
      dragging.current = null;
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    }

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  }

  function deleteNote(e, id) {
    e.stopPropagation();
    onChange(notes.filter(n => n.id !== id));
  }

  const gridH = ALL_NOTES.length * CELL_H;
  const gridW = beatCount * CELL_W;

  return (
    <div className="piano-roll-wrapper">
      <div
        className="piano-roll-grid"
        ref={gridRef}
        style={{ width: LABEL_W + gridW, height: gridH }}
        onMouseDown={handleGridMouseDown}
      >
        {/* Row labels */}
        <div className="row-labels" style={{ width: LABEL_W, height: gridH }}>
          {ALL_NOTES.map((note, i) => (
            <div
              key={note}
              className={`row-label${isBlackKey(note) ? ' black' : ''}`}
              style={{ height: CELL_H, color: getNoteColor(note) }}
            >
              {note}
            </div>
          ))}
        </div>

        {/* Grid cells */}
        <div className="grid-cells" style={{ left: LABEL_W, width: gridW, height: gridH }}>
          {ALL_NOTES.map((note, row) => (
            <div
              key={note}
              className={`grid-row${isBlackKey(note) ? ' black-row' : ''}`}
              style={{ height: CELL_H, width: gridW }}
            >
              {Array.from({ length: beatCount }).map((_, beat) => (
                <div
                  key={beat}
                  className={`grid-cell${beat % 4 === 0 ? ' bar-start' : ''}`}
                  style={{ width: CELL_W, height: CELL_H }}
                />
              ))}
            </div>
          ))}

          {/* Beat numbers */}
          <div className="beat-numbers" style={{ width: gridW }}>
            {Array.from({ length: Math.ceil(beatCount / 4) }).map((_, i) => (
              <div key={i} className="beat-number" style={{ left: i * 4 * CELL_W }}>
                {i + 1}
              </div>
            ))}
          </div>

          {/* Note blocks */}
          {notes.map((n) => {
            const row = noteIndex(n.note);
            if (row === -1) return null;
            const w = (n.duration || 4) * CELL_W - 3;
            const color = getNoteColor(n.note);
            return (
              <div
                key={n.id}
                className="note-block"
                style={{
                  left: n.beat * CELL_W + 1,
                  top: row * CELL_H + 1,
                  width: w,
                  height: CELL_H - 2,
                  background: color,
                  boxShadow: `0 2px 8px ${color}66`,
                }}
                onMouseDown={(e) => startDrag(e, n.id)}
                onMouseEnter={() => setHovered(n.id)}
                onMouseLeave={() => setHovered(null)}
              >
                <span className="note-block-label">{n.note}</span>
                {hovered === n.id && (
                  <button className="delete-note" onMouseDown={(e) => deleteNote(e, n.id)}>×</button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
