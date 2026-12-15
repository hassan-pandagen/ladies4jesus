import { defineType, defineField } from "sanity";
import { altField } from "./fields";

export const testimony = defineType({
  name: "testimony",
  title: "Testimony",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Name", type: "string", validation: (R) => R.required() }),
    defineField({ name: "displayName", title: "Display Name (public)", type: "string", description: "Leave blank to show as Anonymous" }),
    defineField({ name: "email", title: "Email (private)", type: "string" }),
    defineField({ name: "title", title: "Story Title", type: "string" }),
    defineField({ name: "story", title: "Story", type: "text", validation: (R) => R.required() }),
    defineField({
      name: "videoUrl",
      title: "Video Link",
      type: "url",
      description: "A video file uploaded from the submitter's phone, or a YouTube/Vimeo link. All videos are reviewed before publishing.",
    }),
    defineField({
      name: "photo",
      title: "Photo",
      type: "image",
      options: { hotspot: true },
      fields: [altField({ warnOnly: true })],
    }),
    defineField({
      name: "allowComments",
      title: "Allow Comments",
      type: "boolean",
      description: "Author can turn comments off for this story.",
      initialValue: true,
    }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      options: {
        list: [
          { title: "Pending Review", value: "pending" },
          { title: "Approved", value: "approved" },
          { title: "Rejected", value: "rejected" },
        ],
        layout: "radio",
      },
      initialValue: "pending",
    }),
    defineField({ name: "submittedAt", title: "Submitted At", type: "datetime" }),
    defineField({ name: "featured", title: "Featured on Homepage", type: "boolean", initialValue: false }),
  ],
  preview: {
    select: { title: "name", subtitle: "status", media: "photo" },
  },
});
