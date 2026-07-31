import { describe, expect, it } from "vitest";
import { SITE_SETTINGS_QUERY } from "./queries";

describe("site settings query", () => {
  it("requests the page fields consumed by the application", () => {
    expect(SITE_SETTINGS_QUERY).toContain("aboutStory");
    expect(SITE_SETTINGS_QUERY).toContain("gotJesusSteps");
  });
});
