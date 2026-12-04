import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { progress } from "./brand/motion";
import { BrandMark } from "./FirmaBanner";

// Solo el logo, sobre fondo transparente, con los tiempos del banner E5
// (el fondo de humo se genera aparte y se combina después).
export const logoCapaFrames = 240;
const logo = { out: 150, animateAt: 164 };

export function LogoCapa({ logoWidth = 300, left = 64 }: { logoWidth?: number; left?: number }) {
  const frame = useCurrentFrame();
  const { height } = useVideoConfig();
  const out = frame < logo.animateAt ? progress(frame, logo.out, 10) : 0;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left, top: (height - logoWidth * (101.998 / 665)) / 2, opacity: 1 - out }}>
        <BrandMark frame={frame} animateAt={logo.animateAt} width={logoWidth} />
      </div>
    </AbsoluteFill>
  );
}
