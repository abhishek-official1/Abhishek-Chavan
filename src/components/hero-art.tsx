import { withBasePath } from "@/lib/paths";

import { InstrumentViewer } from "./instrument-viewer";

export function HeroArt() {
  return <InstrumentViewer motif="specimen" layout="hero" assetRoot={withBasePath("/instruments/")} />;
}
