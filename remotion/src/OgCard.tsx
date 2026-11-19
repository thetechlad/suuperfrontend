import { AbsoluteFill, Img, staticFile } from "remotion";
import { body, C, display } from "./theme";

/** Social sharing card: headline beside a real screen (conversation inbox, demo workspace). */
export const OgCard: React.FC = () => (
  <AbsoluteFill style={{ background: `radial-gradient(900px 500px at 85% 110%, rgba(0,194,168,.28), transparent), ${C.ink}`, padding: 64, flexDirection: "row", gap: 48, alignItems: "center" }}>
    <div style={{ flex: "0 0 470px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <Img src={staticFile("suuper.png")} style={{ width: 44, height: 44 }} />
        <div style={{ fontFamily: display, fontWeight: 700, fontSize: 40, color: C.paper, letterSpacing: -1 }}>suuper</div>
      </div>
      <div style={{ fontFamily: display, fontWeight: 600, fontSize: 58, lineHeight: 1.04, letterSpacing: -2, color: C.paper, marginTop: 40 }}>
        Answer the question. <span style={{ color: C.teal }}>Keep the business moving.</span>
      </div>
      <div style={{ fontFamily: body, fontSize: 24, lineHeight: 1.4, color: C.muted, marginTop: 24 }}>AI customer assistants, conversations and business apps in one workspace.</div>
    </div>
    <div style={{ flex: 1, borderRadius: 18, overflow: "hidden", border: "1px solid rgba(247,246,242,.14)", boxShadow: "0 18px 48px rgba(0,0,0,.45)", background: "#f3f4f2" }}>
      <div style={{ height: 30, background: C.panel, display: "flex", alignItems: "center", gap: 7, padding: "0 12px" }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ width: 9, height: 9, borderRadius: 99, background: "rgba(247,246,242,.22)" }} />
        ))}
      </div>
      <div style={{ width: 554, height: 440, overflow: "hidden", position: "relative" }}>
        <Img src={staticFile("raw/inbox-list.png")} style={{ position: "absolute", width: 1054 * 1.05, left: -276 * 1.05, top: -74 * 1.05 }} />
      </div>
    </div>
  </AbsoluteFill>
);
