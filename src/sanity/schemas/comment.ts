import { defineType, defineField } from "sanity";

export const comment = defineType({
  name: "comment",
  title: "Comment",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Name", type: "string", validation: (R) => R.required() }),
    defineField({ name: "email", title: "Email (private)", type: "string" }),
    defineField({ name: "body", title: "Comment", type: "text", validation: (R) => R.required() }),
    defineField({
      name: "post",
      title: "On Post",
      type: "reference",
      to: [{ type: "devotional" }, { type: "testimony" }, { type: "qa" }],
    }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      options: {
        list: [
          { title: "Pending", value: "pending" },
          { title: "Approved", value: "approved" },
          { title: "Spam", value: "spam" },
        ],
        layout: "radio",
      },
      initialValue: "pending",
    }),
    defineField({ name: "submittedAt", title: "Submitted At", type: "datetime" }),
  ],
  preview: {
    select: { title: "name", subtitle: "body" },
  },
});
