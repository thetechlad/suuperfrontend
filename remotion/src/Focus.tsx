import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { Fragment } from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { body, C } from "./theme";

// A "focus" loop: one real screenshot per scene, in a plain browser frame. The camera starts on
// the whole screen (landscape) or already on the subject (portrait), moves to the control the
// step is about, then dims everything else around a highlight ring. No UI is drawn over the
// product except the ring and a short step label outside the frame.

/** Source screenshots are 1054 × 634 (1×), so zoom is capped to keep text sharp. */
const SRC_W = 1054;
const SRC_H = 634;
const MAX_SCALE = 1.7;

export type FocusScene = {
  file: string;
  path: string;
  label: string;
  /** Focus rectangle in source pixels: [x, y, w, h]. */
  focus: [number, number, number, number];
  frames?: number;
};
export type FocusProps = { scenes: FocusScene[]; portrait?: boolean };

export const SCENE = 90;
export const XFADE = 10;
export const focusFrames = (scenes: FocusScene[]) => scenes.reduce((n, s) => n + (s.frames ?? SCENE), 0) - XFADE * (scenes.length - 1);

const ease = Easing.bezier(0.65, 0, 0.35, 1);

function Shot({ scene, index, total, portrait }: { scene: FocusScene; index: number; total: number; portrait: boolean }) {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const pad = portrait ? 20 : 48;
  const top = portrait ? 74 : 64;
  const bar = 34;
  // The viewport keeps the screenshot's aspect, so the opening shot shows the whole screen.
  const vh = height - top - pad - bar;
  const vw = portrait ? width - pad * 2 : Math.min(width - pad * 2, Math.round((vh * SRC_W) / SRC_H));
  const left = (width - vw) / 2;
  const base = vw / SRC_W;
  const [fx, fy, fw, fh] = scene.focus;

  // Camera target: fit the focus area with a little air, never past MAX_SCALE source pixels.
  const fit = Math.min(vw / (fw * base), vh / (fh * base)) * 0.9;
  const zEnd = Math.max(1, Math.min(fit, MAX_SCALE / base));
  // Landscape starts on the full screen; portrait starts close so phones never see a tiny screenshot.
  const zStart = portrait ? zEnd * 0.94 : 1;
  const t = interpolate(frame, [10, 42], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
  const z = interpolate(t, [0, 1], [zStart, zEnd]);
  const s = base * z;

  // Centre of the camera, in source pixels, clamped so the screenshot always fills the viewport.
  const cxEnd = fx + fw / 2;
  const cyEnd = fy + fh / 2;
  const cxStart = portrait ? cxEnd : SRC_W / 2;
  const cyStart = portrait ? cyEnd : SRC_H / 2;
  const clampC = (c: number, view: number, src: number) => Math.max(view / 2 / s, Math.min(src - view / 2 / s, c));
  const cx = clampC(interpolate(t, [0, 1], [cxStart, cxEnd]), vw, SRC_W);
  const cy = clampC(interpolate(t, [0, 1], [cyStart, cyEnd]), vh, SRC_H);
  const tx = vw / 2 - cx * s;
  const ty = vh / 2 - cy * s;
  const imgH = SRC_H * base;

  // Highlight ring, in viewport pixels.
  const ring = interpolate(frame, [44, 56], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const r = { x: tx + fx * s - 8, y: ty + fy * s - 8, w: fw * s + 16, h: fh * s + 16 };

  return (
    <AbsoluteFill style={{ background: `radial-gradient(${width}px ${height * 0.6}px at 50% 110%, rgba(0,194,168,.16), transparent), ${C.ink}` }}>
      <div style={{ position: "absolute", left, top: portrait ? 22 : 16, display: "flex", alignItems: "center", gap: 12, fontFamily: body }}>
        <div style={{ fontWeight: 600, fontSize: portrait ? 22 : 22, color: C.ink, background: C.teal, borderRadius: 999, padding: "4px 13px" }}>
          {index + 1}/{total}
        </div>
        <div style={{ fontWeight: 600, fontSize: portrait ? 26 : 26, color: C.paper }}>{scene.label}</div>
      </div>
      <div style={{ position: "absolute", left, top, width: vw, borderRadius: 16, overflow: "hidden", border: "1px solid rgba(247,246,242,.14)", background: C.panel, boxShadow: "0 18px 48px rgba(0,0,0,.4)" }}>
        <div style={{ height: bar, display: "flex", alignItems: "center", gap: 7, padding: "0 14px", borderBottom: "1px solid rgba(247,246,242,.1)" }}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{ width: 10, height: 10, borderRadius: 99, background: "rgba(247,246,242,.22)" }} />
          ))}
          <div style={{ marginLeft: 8, fontFamily: body, fontSize: 15, color: C.muted }}>app.suuper.cc{scene.path}</div>
        </div>
        <div style={{ position: "relative", width: vw, height: vh, overflow: "hidden", background: "#f3f4f2" }}>
          <Img
            src={staticFile(`raw/${scene.file}.png`)}
            style={{ position: "absolute", left: 0, top: 0, width: vw, height: imgH, transformOrigin: "0 0", transform: `translate(${tx}px, ${ty}px) scale(${z})` }}
          />
          <div
            style={{
              position: "absolute",
              left: r.x,
              top: r.y,
              width: r.w,
              height: r.h,
              borderRadius: 14,
              border: `3px solid ${C.teal}`,
              boxShadow: `0 0 0 9999px rgba(8,12,10,${0.38 * ring}), 0 0 24px rgba(0,194,168,${0.45 * ring})`,
              opacity: ring,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
}

export const Focus: React.FC<FocusProps> = ({ scenes, portrait = false }) => (
  <TransitionSeries>
    {scenes.map((s, i) => (
      <Fragment key={i}>
        {i > 0 && <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: XFADE })} />}
        <TransitionSeries.Sequence name={s.label} durationInFrames={s.frames ?? SCENE}>
          <Shot scene={s} index={i} total={scenes.length} portrait={portrait} />
        </TransitionSeries.Sequence>
      </Fragment>
    ))}
  </TransitionSeries>
);
