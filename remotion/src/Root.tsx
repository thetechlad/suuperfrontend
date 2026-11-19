import { Composition, Folder } from "remotion";
import { Focus, focusFrames } from "./Focus";
import { OgCard } from "./OgCard";
import { loops } from "./loops";
import { apps, bots, overview } from "./videos";
import { Walkthrough, walkthroughFrames } from "./Walkthrough";

const W = 1280;
const H = 720;
const FPS = 30;

export const RemotionRoot: React.FC = () => (
  <Folder name="Suuper">
    <Composition id="og-card" component={OgCard} width={1200} height={630} fps={FPS} durationInFrames={1} />
    <Composition id="suuper-overview" component={Walkthrough} width={W} height={H} fps={FPS} durationInFrames={walkthroughFrames(overview)} defaultProps={{ scenes: overview }} />
    <Composition id="suuper-bots" component={Walkthrough} width={W} height={H} fps={FPS} durationInFrames={walkthroughFrames(bots)} defaultProps={{ scenes: bots }} />
    <Composition id="suuper-apps" component={Walkthrough} width={W} height={H} fps={FPS} durationInFrames={walkthroughFrames(apps)} defaultProps={{ scenes: apps }} />
    {Object.entries(loops).map(([id, scenes]) => (
      <Composition key={id} id={id} component={Focus} width={1280} height={800} fps={FPS} durationInFrames={focusFrames(scenes)} defaultProps={{ scenes, portrait: false }} />
    ))}
    {Object.entries(loops).map(([id, scenes]) => (
      <Composition key={id + "-m"} id={id + "-m"} component={Focus} width={720} height={900} fps={FPS} durationInFrames={focusFrames(scenes)} defaultProps={{ scenes, portrait: true }} />
    ))}
  </Folder>
);
