import { readdir, rename } from "node:fs/promises";
import { dirname, join, relative, sep } from "node:path";

const output = "out";

// Windows exports can leave segment payloads nested while the browser requests
// a dot-separated filename. Match the browser's naming for those payloads.
for (const entry of await readdir(output, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || !entry.name.endsWith(".txt")) continue;

  const source = join(entry.parentPath, entry.name);
  const parts = relative(output, source).split(sep);
  const segmentStart = parts.findIndex((part) => part.startsWith("__next."));
  if (segmentStart < 0 || segmentStart === parts.length - 1) continue;

  const routeDirectory = join(output, ...parts.slice(0, segmentStart));
  const filename = parts.slice(segmentStart).join(".");
  await rename(source, join(routeDirectory, filename));
}
