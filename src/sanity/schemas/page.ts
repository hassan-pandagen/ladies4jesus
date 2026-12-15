import { defineType, defineField } from "sanity";
import { altField, headingOrder, richTextBlock } from "./fields";

export const page = defineType({
  name: "page",
  title: "Page",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (R) => R.required() }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title" }, validation: (R) => R.required() }),
    defineField({ name: "heading", title: "Page Heading", type: "string" }),
    defineField({ name: "subheading", title: "Subheading", type: "string" }),
    defineField({
      name: "coverImage",
      title: "Cover Image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "body",
      title: "Body",
      type: "array",
      of: [richTextBlock],
      validation: (R) => R.custom(headingOrder),
    }),
    defineField({
      name: "gallery",
      title: "Photo Gallery",
      type: "array",
      description: "Photos from classes, events, and paintings — shown at the bottom of the page. Add, reorder, or remove anytime.",
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            altField(),
            { name: "caption", title: "Caption", type: "string" },
          ],
        },
      ],
      options: { layout: "grid" },
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "slug.current", media: "coverImage" },
  },
});
