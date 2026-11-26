import type { PageMotif } from "@/content/instruments";
import { withBasePath } from "@/lib/paths";

import { InstrumentViewer } from "./instrument-viewer";

export type { PageMotif } from "@/content/instruments";

export function PageArt({ motif, compact = false }: { motif: PageMotif; compact?: boolean }) {
  return <InstrumentViewer motif={motif} layout={compact ? "compact" : "header"} assetRoot={withBasePath("/instruments/")} />;
}
