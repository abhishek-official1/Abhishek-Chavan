import { describe, expect, it } from "vitest";

import { experienceItems } from "./experience";
import { profile } from "./profile";
import { researchItems } from "./research";

describe("public portfolio copy", () => {
  it.each(["internship", "opportunity", "seeking", "open to research"])(
    "does not advertise %s",
    (term) => {
      const publicCopy = JSON.stringify({ experienceItems, profile, researchItems });

      expect(publicCopy.toLowerCase()).not.toContain(term);
    },
  );
});
