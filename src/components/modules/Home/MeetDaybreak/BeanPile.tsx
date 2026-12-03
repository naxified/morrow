import { MEDIA } from "@/data/media";

// Where each loose bean sits around the bag, as a share of the bag's box.
const BEANS = [
  { left: -16, top: 96.5, width: 21, rotate: 12 },
  { left: 114, top: 97.5, width: 17, rotate: -24 },
  { left: -42, top: 99, width: 25, rotate: 64 },
  { left: 138, top: 100, width: 23, rotate: -8 },
  { left: 10, top: 101.5, width: 18, rotate: 96 },
  { left: 90, top: 101, width: 20, rotate: 30 },
  { left: -30, top: 93, width: 15, rotate: -50 },
  { left: 126, top: 93, width: 16, rotate: 140 },
];

export function BeanPile() {
  return (
    <div className="hv-pile" aria-hidden="true">
      {BEANS.map((b, i) => (
        <img
          key={i}
          className="hv-bn"
          src={MEDIA[`bean-${i + 1}` as keyof typeof MEDIA]}
          alt=""
          style={{ left: `${b.left}%`, top: `${b.top}%`, width: `${b.width}%`, transform: `translate(-50%,-50%) rotate(${b.rotate}deg)` }}
        />
      ))}
    </div>
  );
}
