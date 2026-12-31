import { MapPin } from "lucide-react";

const LOCATION = { lat: 9.03, lon: 38.74 };
const ZOOM = 11;
const TILE_SIZE = 256;
const TILE_COUNT = 2 ** ZOOM;
const radians = (LOCATION.lat * Math.PI) / 180;
const centerX = ((LOCATION.lon + 180) / 360) * TILE_COUNT;
const centerY =
  ((1 - Math.asinh(Math.tan(radians)) / Math.PI) / 2) * TILE_COUNT;
const firstTileX = Math.floor(centerX) - 1;
const firstTileY = Math.floor(centerY) - 1;
const tiles = Array.from({ length: 9 }, (_, index) => {
  const x = firstTileX + (index % 3);
  const y = firstTileY + Math.floor(index / 3);

  return {
    x,
    y,
    left: (x + 0.5 - centerX) * TILE_SIZE,
    top: (y + 0.5 - centerY) * TILE_SIZE,
  };
});

export default function ContactMap() {
  return (
    <div
      role="group"
      aria-label="Street map centered on Addis Ababa, Ethiopia"
      className="relative mt-5 aspect-[16/9] min-h-[160px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 dark:border-slate-800 dark:bg-slate-800"
    >
      {tiles.map(({ x, y, left, top }) => (
        <img
          key={`${x}-${y}`}
          src={`https://tile.openstreetmap.org/${ZOOM}/${x}/${y}.png`}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          draggable="false"
          className="pointer-events-none absolute h-64 w-64 max-w-none select-none"
          style={{
            left: `calc(50% + ${left}px)`,
            top: `calc(50% + ${top}px)`,
            transform: "translate(-50%, -50%)",
          }}
        />
      ))}
      <MapPin
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 z-10 h-8 w-8 -translate-x-1/2 -translate-y-full fill-blue-600 text-white"
      />
      <a
        href="https://www.openstreetmap.org/copyright"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-1 right-1 z-20 rounded bg-white/90 px-1.5 py-0.5 text-[10px] font-semibold text-slate-800 hover:text-blue-700"
      >
        &copy; OpenStreetMap contributors
      </a>
    </div>
  );
}
