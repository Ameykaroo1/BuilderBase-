import { STARS } from '../data';
export default function Starfield() {
  return STARS.map((s, i) => {
    const cross = s.kind === 'cross';
    const style = { left: s.left, top: s.top, animationDuration: s.duration, animationDelay: s.delay };
    if (cross) Object.assign(style, { color: s.color, fontSize: s.size * 3 });
    else Object.assign(style, { width: s.size, height: s.size, backgroundColor: s.color, boxShadow: `0 0 6px ${s.color}` });
    return <span key={i} className={'pixel-star-blink absolute ' + (cross ? 'font-label leading-none select-none' : 'block')} style={style}>{cross ? '+' : null}</span>;
  });
}
