import { LilyPad, SeedPod } from "./primitives";

/** Floating leaves, sparse near Bloom so the opening copy has calm water to sit on. */
const PADS = [
  { cx: -1210, cy: 343, rx: 50, ry: 7.5 },
  { cx: -1060, cy: 345, rx: 72, ry: 10.5 },
  { cx: -920, cy: 339, rx: 26, ry: 4 },
  { cx: -780, cy: 344, rx: 60, ry: 9 },
  { cx: -610, cy: 341, rx: 34, ry: 5 },
  { cx: -470, cy: 343, rx: 46, ry: 7 },
  { cx: -300, cy: 340, rx: 22, ry: 3.5 },
  { cx: -150, cy: 343, rx: 34, ry: 5 },
];

/** Stems from the outer leaves down to the pond bed, with the odd ripening pod. */
const STEMS = [
  "M-1060 352 C -1072 392 -1046 436 -1058 494",
  "M-1210 350 C -1200 388 -1222 430 -1212 494",
  "M-780 352 C -770 396 -792 440 -778 494",
  "M-470 350 C -480 384 -462 420 -474 494",
];

const PODS = [
  { x: -1034, y: 438, r: 9, stem: [-1056, 430] as [number, number] },
  { x: -800, y: 452, r: 7, stem: [-782, 444] as [number, number] },
];

/** The prologue, west of Bloom: open sky over still water and a few leaves, where the story begins. */
export function PrologueScene() {
  return (
    <g>
      <g fill="none" className="stroke-maroon-400" strokeWidth={2} strokeLinecap="round" opacity={0.4}>
        {STEMS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      {PODS.map((pod) => (
        <SeedPod key={pod.x} {...pod} />
      ))}
      {PADS.map((pad) => (
        <LilyPad key={pad.cx} {...pad} />
      ))}
    </g>
  );
}
