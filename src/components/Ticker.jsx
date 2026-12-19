import { TRACKS } from '../data';

const Row = ({ hidden }) => (
  <ul className="flex shrink-0 items-center m-0 p-0 list-none" aria-hidden={hidden || undefined}>
    {TRACKS.map((t) => (
      <li key={t.id} className="flex items-center font-label text-label-md uppercase whitespace-nowrap text-on-surface">
        <span className="px-5">{t.title}</span>
        <span className="text-gold" aria-hidden="true">✦</span>
      </li>
    ))}
  </ul>
);

export default function Ticker() {
  return (
    <div className="ticker border-y-[3px] border-outline bg-surface-container-low overflow-hidden py-2.5" aria-label="Challenge tracks">
      <div className="ticker-track flex w-max">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
