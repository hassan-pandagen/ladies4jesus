import { defineType, defineField } from "sanity";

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
      name: "photo",
      title: "Photo",
      type: "image",
      options: { hotspot: true },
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
