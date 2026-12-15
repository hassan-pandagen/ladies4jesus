import { describe, expect, it } from "vitest";
import { headingOrder, richTextStyles } from "./fields";

const block = (style: string) => ({ _type: "block", style });

describe("editor heading rules", () => {
  it("offers no h1 and no levels below h3", () => {
    expect(richTextStyles.map((s) => s.value)).toEqual(["normal", "h2", "h3", "blockquote"]);
  });

  it("accepts Heading then Subheading", () => {
    expect(headingOrder([block("normal"), block("h2"), block("h3")])).toBe(true);
  });

  it("rejects a Subheading before any Heading", () => {
    expect(headingOrder([block("normal"), block("h3"), block("h2")])).toMatch(/Subheading needs a Heading/);
  });

  it("ignores images and empty bodies", () => {
    expect(headingOrder([{ _type: "image" }, block("normal")])).toBe(true);
    expect(headingOrder(undefined)).toBe(true);
  });
});
