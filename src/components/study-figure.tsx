import { studyFigures, type StudyFigureId } from "@/content/study-figures";
import { withBasePath } from "@/lib/paths";

import { StudyFigureViewer } from "./study-figure-viewer";

export function StudyFigure({ study }: { study: StudyFigureId }) {
  return (
    <StudyFigureViewer
      study={study}
      figure={studyFigures[study]}
      preview={withBasePath(`/figures/${study}.webp`)}
    />
  );
}
