
import './BarraReproductor.css';

export interface PropsBarra {
  progress: number;
  duration: number;
  onSeek: (seconds: number) => void;
}

export function BarraReproduccio({ progress, duration, onSeek }: PropsBarra): React.JSX.Element {
  const percent = duration ? progress / duration : 0;

  const handleSeek = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!duration) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2; // centre del disc
    const cy = rect.top;

    let theta = Math.atan2(e.clientY - cy, e.clientX - cx);
    if (theta < 0) theta = e.clientX < cx ? Math.PI : 0;

    const a = Math.PI / 9;      // 20°, el mateix angle que l'arc
    const start = Math.PI - a;  // extrem esquerre
    const ratio = Math.min(Math.max((start - theta) / (start - a), 0), 1);

    onSeek(ratio * duration);
  };

  return (
    <div className="disc-overlay">
      <svg
        className="curve-progress"
        viewBox="0 0 100 50"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          handleSeek(e);
        }}
        onPointerMove={(e) => {
          if (e.buttons === 1) handleSeek(e);
        }}
      >
        <path className="curve-track" d="M 6.8 15.7 A 46 46 0 0 0 93.2 15.7" pathLength={100} />
        <path
          className="curve-fill"
          d="M 6.8 15.7 A 46 46 0 0 0 93.2 15.7"
          pathLength={100}
          strokeDasharray={100}
          strokeDashoffset={100 - percent * 100}
          style={{ opacity: percent > 0 ? 1 : 0 }}
        />
      </svg>
    </div>
  );

}