import './Toolbar.css';

export default function Toolbar({ bpm, onBpmChange, playing, onPlay, onStop, onClear, onExport, onImport }) {
  function handleImportClick() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => onImport(e.target.files[0]);
    input.click();
  }

  return (
    <div className="toolbar">
      <div className="toolbar-group">
        <button className={`btn-play ${playing ? 'active' : ''}`} onClick={playing ? onStop : onPlay}>
          {playing ? '⏹ Stop' : '▶ Play'}
        </button>
        <button className="btn-clear" onClick={onClear}>
          Clear
        </button>
      </div>

      <div className="toolbar-group bpm-group">
        <label>BPM</label>
        <input
          type="range"
          min={40}
          max={200}
          value={bpm}
          onChange={(e) => onBpmChange(Number(e.target.value))}
        />
        <span className="bpm-value">{bpm}</span>
      </div>

      <div className="toolbar-group">
        <button className="btn-secondary" onClick={onExport}>Export</button>
        <button className="btn-secondary" onClick={handleImportClick}>Import</button>
      </div>
    </div>
  );
}
