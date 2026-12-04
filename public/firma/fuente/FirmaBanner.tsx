import { loadFont } from "@remotion/fonts";
import { AbsoluteFill, Easing, interpolate, staticFile, useCurrentFrame } from "remotion";
import { isotipoCenter, isotipoCurves, logoBox, logoLetters } from "./brand/logoPaths";
import { progress } from "./brand/motion";
import { NorthernLights } from "./inicio/NorthernLights";
import { Starfield } from "./inicio/Starfield";

// Banner de la firma de correo: la escena final del Inicio (aurora boreal,
// estrellas, horizonte y sol) en 560x120 (a 2x). El logo está completo en el
// primer y en el último frame; a mitad del bucle se arma como en el video.
loadFont({ family: "Aurora Gotham", url: staticFile("fonts/Gotham-Book.ttf"), weight: "400" });

export const firmaFrames = 180;
const W = 1120;
const H = 240;
const logo = { out: 112, animateAt: 126 };
const sun = { x: 870, top: 204 };
const radius = 900;
const TURQ = "#01E0C1";
const PLAT = "#EAEAEA";

function Horizon({ flare }: { flare: number }) {
  const cy = sun.top + radius;
  return (
    <g>
      <defs>
        <radialGradient id="fb-atmosphere">
          <stop offset="0%" stopColor={TURQ} stopOpacity={0.5} />
          <stop offset="55%" stopColor={TURQ} stopOpacity={0.12} />
          <stop offset="100%" stopColor={TURQ} stopOpacity={0} />
        </radialGradient>
        <radialGradient id="fb-sun">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="22%" stopColor="#b8fbf1" stopOpacity={0.9} />
          <stop offset="48%" stopColor={TURQ} stopOpacity={0.35} />
          <stop offset="100%" stopColor={TURQ} stopOpacity={0} />
        </radialGradient>
        <linearGradient id="fb-streak">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={0} />
          <stop offset="50%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
        </linearGradient>
        <filter id="fb-soft" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <filter id="fb-wide" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
      </defs>
      <ellipse cx={sun.x} cy={sun.top} rx={560} ry={170} fill="url(#fb-atmosphere)" opacity={0.45 + 0.4 * flare} />
      <circle cx={sun.x} cy={cy} r={radius} fill="#040706" />
      <circle cx={sun.x} cy={cy} r={radius} fill="none" stroke={TURQ} strokeWidth={20} opacity={0.35} filter="url(#fb-wide)" />
      <circle cx={sun.x} cy={cy} r={radius} fill="none" stroke="#3ff0d6" strokeWidth={6} opacity={0.7} filter="url(#fb-soft)" />
      <circle cx={sun.x} cy={cy} r={radius} fill="none" stroke="#d8fff9" strokeWidth={2} />
      <g opacity={flare}>
        <circle cx={sun.x} cy={sun.top} r={46 + 70 * flare} fill="url(#fb-sun)" />
        <ellipse cx={sun.x} cy={sun.top} rx={100 + 200 * flare} ry={2} fill="url(#fb-streak)" opacity={0.9} />
      </g>
    </g>
  );
}

// BrandMark del video (AuroraBrand.tsx), con la misma convergencia de curvas y
// letras. Antes de `animateAt` se dibuja completo.
export function BrandMark({ frame, animateAt, width }: { frame: number; animateAt: number; width: number }) {
  const started = frame >= animateAt;
  const t = (delay: number, duration: number) =>
    !started
      ? 1
      : interpolate(frame, [animateAt + delay, animateAt + delay + duration], [0, 1], {
          easing: Easing.bezier(0.16, 1, 0.3, 1),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  const [cx, cy] = isotipoCenter;
  const letters = t(18, 22);
  return (
    <svg viewBox={logoBox.join(" ")} width={width} style={{ display: "block", overflow: "visible" }}>
      {logoLetters.map((letter, i) => (
        <path
          key={i}
          d={letter.d}
          fill={PLAT}
          opacity={letters}
          transform={`translate(${(letter.side === "left" ? 28 : -28) * (1 - letters)} 0)`}
        />
      ))}
      {isotipoCurves.map((curve, i) => {
        const p = t(i * 3, 24);
        const [ux, uy] = curve.dir;
        return (
          <path
            key={curve.id}
            d={curve.d}
            fill={TURQ}
            opacity={Math.min(1, p * 2.5)}
            transform={`rotate(${-150 * (1 - p)} ${cx} ${cy}) translate(${ux * 60 * (1 - p)} ${uy * 60 * (1 - p)})`}
          />
        );
      })}
    </svg>
  );
}

export function FirmaBanner({ motion = "full" }: { motion?: "full" | "lite" }) {
  const frame = useCurrentFrame();
  const skyFrame = motion === "full" ? frame : 0;
  const flare = 0.72 + 0.12 * Math.sin((skyFrame / firmaFrames) * Math.PI * 2);
  const out = frame < logo.animateAt ? progress(frame, logo.out, 10) : 0;
  const tagIn = frame >= logo.animateAt ? progress(frame, logo.animateAt + 30, 14) : 1;
  return (
    <AbsoluteFill style={{ background: "#111111" }}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        <g transform="translate(0 4) scale(1 0.42)">
          <Starfield frame={skyFrame} opacity={0.9} loopFrames={firmaFrames} />
        </g>
        <defs>
          <linearGradient id="fb-sky-fade" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0.28" stopColor="#fff" stopOpacity={0} />
            <stop offset="0.58" stopColor="#fff" stopOpacity={1} />
          </linearGradient>
          <mask id="fb-sky-mask" maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
            <rect width={W} height={H} fill="url(#fb-sky-fade)" />
          </mask>
        </defs>
        <g mask="url(#fb-sky-mask)">
          <g transform="translate(0 -46) scale(1 0.62)">
            <NorthernLights frame={skyFrame} opacity={0.85} loopFrames={firmaFrames} />
          </g>
        </g>
        <Horizon flare={flare} />
        <defs>
          <linearGradient id="fb-shade" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#111111" stopOpacity={0.85} />
            <stop offset="45%" stopColor="#111111" stopOpacity={0.35} />
            <stop offset="65%" stopColor="#111111" stopOpacity={0} />
          </linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#fb-shade)" />
      </svg>
      <div style={{ position: "absolute", left: 64, top: 70, opacity: 1 - out }}>
        <BrandMark frame={frame} animateAt={logo.animateAt} width={300} />
        <div
          style={{
            marginTop: 26,
            fontFamily: "Aurora Gotham",
            fontSize: 17,
            letterSpacing: 3.4,
            color: TURQ,
            opacity: tagIn,
          }}
        >
          NUEVAS POSIBILIDADES
        </div>
      </div>
    </AbsoluteFill>
  );
}
