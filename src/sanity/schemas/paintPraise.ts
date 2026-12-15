import { defineType, defineField } from "sanity";
import { altField } from "./fields";

/** Icons Toy can pick per feature card. Kept to a short, meaningful list —
 *  each value maps to a lucide icon in the Paint & Praise page. */
export const PAINT_PRAISE_ICONS = [
  { title: "Palette", value: "palette" },
  { title: "Open Book", value: "book" },
  { title: "People", value: "users" },
  { title: "Heart", value: "heart" },
  { title: "Sparkles", value: "sparkles" },
  { title: "Music Note", value: "music" },
  { title: "Gift", value: "gift" },
  { title: "Star", value: "star" },
];

export const paintPraise = defineType({
  name: "paintPraise",
  title: "Paint & Praise Page",
  type: "document",
  fields: [
    defineField({
      name: "coverImage",
      title: "Banner Image",
      type: "image",
      options: { hotspot: true },
      description: "The photo across the top of the Paint & Praise page.",
    }),
    defineField({
      name: "subtitle",
      title: "Banner Subtitle",
      type: "string",
      description: "The line under the title in the banner.",
    }),
    defineField({
      name: "introHeading",
      title: "Intro Heading",
      type: "string",
      description: "e.g. \"What is Paint & Praise?\"",
    }),
    defineField({
      name: "introBody",
      title: "Intro Text",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "features",
      title: "Feature Cards",
      type: "array",
      description: "The boxes under the intro. Add, edit, reorder, or remove them anytime.",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "icon",
              title: "Icon",
              type: "string",
              options: { list: PAINT_PRAISE_ICONS },
              initialValue: "palette",
            },
            { name: "title", title: "Title", type: "string" },
            { name: "body", title: "Text", type: "text", rows: 4 },
          ],
          preview: { select: { title: "title", subtitle: "body" } },
        },
      ],
    }),
    defineField({
      name: "locationHeading",
      title: "Location Box — Heading",
      type: "string",
      description: "e.g. \"Available near Chattanooga, TN\"",
    }),
    defineField({
      name: "locationBody",
      title: "Location Box — Text",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "ctaLabel",
      title: "Location Box — Button Label",
      type: "string",
      description: "e.g. \"Inquire About Hosting\". The button links to the Contact page.",
    }),
    defineField({
      name: "galleryHeading",
      title: "Gallery Heading",
      type: "string",
      description: "e.g. \"Photo Gallery\" or \"From Our Classes\"",
    }),
    defineField({
      name: "gallery",
      title: "Photo Gallery",
      type: "array",
      description:
        "The photos shown at the bottom of the Paint & Praise page — post about 6–8 here. Add a caption to any photo if you like. Leave this empty to hide the gallery.",
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [altField(), { name: "caption", title: "Caption", type: "string" }],
        },
      ],
      options: { layout: "grid" },
    }),
  ],
  preview: {
    prepare: () => ({ title: "Paint & Praise Page" }),
  },
});
