import { defineType, defineField } from "sanity";
import { altField, headingOrder, richTextBlock } from "./fields";

export const devotional = defineType({
  name: "devotional",
  title: "Devotional",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (R) => R.required() }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title" }, validation: (R) => R.required() }),
    defineField({ name: "author", title: "Author", type: "string" }),
    defineField({ name: "publishedAt", title: "Published At", type: "datetime" }),
    defineField({
      name: "coverImage",
      title: "Cover Image",
      type: "image",
      options: { hotspot: true },
      fields: [altField()],
    }),
    defineField({
      name: "body",
      title: "Body",
      type: "array",
      of: [richTextBlock],
      validation: (R) => R.custom(headingOrder),
    }),
    defineField({ name: "scripture", title: "Scripture Reference", type: "string" }),
    defineField({ name: "scriptureText", title: "Scripture Text", type: "text" }),
    defineField({
      name: "category",
      title: "Topic / Category",
      type: "string",
      options: {
        list: [
          { title: "Encouragement", value: "encouragement" },
          { title: "Faith & Trust", value: "faith" },
          { title: "Prayer", value: "prayer" },
          { title: "Hope", value: "hope" },
          { title: "Identity in Christ", value: "identity" },
          { title: "Grief & Comfort", value: "comfort" },
          { title: "General", value: "general" },
        ],
      },
    }),
    defineField({
      name: "tags",
      title: "Tags",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "author", media: "coverImage" },
  },
});
