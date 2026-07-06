import { defineType, defineField } from "sanity";

export const report = defineType({
  name: "report",
  title: "Reported Content",
  type: "document",
  fields: [
    defineField({
      name: "targetType",
      title: "What was reported",
      type: "string",
      options: {
        list: [
          { title: "Story", value: "story" },
          { title: "Comment", value: "comment" },
        ],
      },
    }),
    defineField({ name: "targetLabel", title: "Reported item", type: "string", description: "The story (and comment author, if any) that was reported." }),
    defineField({ name: "reason", title: "Reason given", type: "text" }),
    defineField({
      name: "story",
      title: "On Story",
      type: "reference",
      to: [{ type: "testimony" }],
      // Weak so an admin can delete a reported story without the report blocking it.
      weak: true,
    }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      options: {
        list: [
          { title: "New", value: "new" },
          { title: "Reviewed", value: "reviewed" },
          { title: "Dismissed", value: "dismissed" },
        ],
        layout: "radio",
      },
      initialValue: "new",
    }),
    defineField({ name: "submittedAt", title: "Submitted At", type: "datetime" }),
  ],
  preview: {
    select: { title: "targetLabel", subtitle: "reason" },
  },
});
