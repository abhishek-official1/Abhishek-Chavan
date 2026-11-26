import type { MDXComponents } from "mdx/types";

import { Callout } from "@/components/mdx/callout";
import { EvidenceList } from "@/components/mdx/evidence-list";
import { MetricGrid } from "@/components/mdx/metric-grid";

const components: MDXComponents = {
  Callout,
  EvidenceList,
  MetricGrid,
  h2: (props) => <h2 {...props} />,
  h3: (props) => <h3 {...props} />,
  a: (props) => <a {...props} rel={props.href?.startsWith("http") ? "noreferrer" : undefined} />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
