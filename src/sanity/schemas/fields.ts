import { defineArrayMember, defineField } from "sanity";

/**
 * Accessibility guards for editors.
 *
 * altField: an "Image description" on content images. Publishing is blocked
 * while an image is set without one. Pass { warnOnly: true } where blocking
 * would hold up moderation (visitor-submitted testimony photos).
 *
 * richText: body text limited to Normal, Heading (h2), Subheading (h3) and
 * Quote. The page title is the page's only h1, so h1 is not offered. Use with
 * headingOrder so a Subheading can't appear before any Heading.
 */

type ImageValue = { asset?: unknown } | undefined;

export function altField({ warnOnly = false }: { warnOnly?: boolean } = {}) {
  return defineField({
    name: "alt",
    title: "Image description (alt text)",
    type: "string",
    description:
      'Describe what the photo shows for visitors who use screen readers, e.g. "Ladies painting sunflowers at a church table". No need to start with "Image of".',
    validation: (Rule) => {
      const rule = Rule.custom((alt: string | undefined, context) => {
        const image = context.parent as ImageValue;
        if (!image?.asset) return true;
        return alt && alt.trim()
          ? true
          : "Add an image description so visitors using screen readers know what the photo shows.";
      });
      return warnOnly ? rule.warning() : rule;
    },
  });
}

export const richTextStyles = [
  { title: "Normal", value: "normal" },
  { title: "Heading", value: "h2" },
  { title: "Subheading", value: "h3" },
  { title: "Quote", value: "blockquote" },
];

export const richTextBlock = defineArrayMember({ type: "block", styles: richTextStyles });

type BodyBlock = { _type?: string; style?: string };

/** Array validation: a Subheading (h3) needs a Heading (h2) somewhere above it. */
export function headingOrder(value: unknown): true | string {
  if (!Array.isArray(value)) return true;
  let seenH2 = false;
  for (const block of value as BodyBlock[]) {
    if (block?._type !== "block") continue;
    if (block.style === "h2") seenH2 = true;
    if (block.style === "h3" && !seenH2) {
      return "A Subheading needs a Heading above it. Change the first Subheading to a Heading.";
    }
  }
  return true;
}
