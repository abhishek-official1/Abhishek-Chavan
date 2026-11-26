import type { ComponentType } from "react";

import EcgDigitization from "../../content/research/ecg-image-digitization.mdx";
import FederatedPanels from "../../content/research/federated-cancer-gene-panels.mdx";
import LentilSpoilage from "../../content/research/lentil-spoilage-detection.mdx";
import MicrobiomeDatahub from "../../content/research/microbiome-datahub-analysis.mdx";
import Proteinstellar from "../../content/research/proteinstellar-p53.mdx";

export const researchDocuments: Readonly<Record<string, ComponentType>> = {
  "microbiome-datahub-analysis": MicrobiomeDatahub,
  "federated-cancer-gene-panels": FederatedPanels,
  "ecg-image-digitization": EcgDigitization,
  "lentil-spoilage-detection": LentilSpoilage,
  "proteinstellar-p53": Proteinstellar,
};
