import { defineType, defineField } from "sanity";
import { headingOrder, richTextBlock } from "./fields";

export const qa = defineType({
  name: "qa",
  title: "Q&A",
  type: "document",
  fields: [
    defineField({ name: "question", title: "Question", type: "string", validation: (R) => R.required() }),
    defineField({
      name: "answer",
      title: "Answer",
      type: "array",
      of: [richTextBlock],
      validation: (R) => R.required().custom(headingOrder),
    }),
    defineField({ name: "askedBy", title: "Asked By (optional)", type: "string" }),
    defineField({ name: "email", title: "Asker Email (private)", type: "string" }),
    defineField({ name: "answeredBy", title: "Answered By", type: "string" }),
    defineField({ name: "publishedAt", title: "Published At", type: "datetime" }),
    defineField({ name: "submittedAt", title: "Submitted At", type: "datetime" }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Faith & Salvation", value: "faith" },
          { title: "Marriage & Family", value: "family" },
          { title: "Prayer", value: "prayer" },
          { title: "Bible Study", value: "bible" },
          { title: "General", value: "general" },
        ],
      },
    }),
    defineField({ name: "featured", title: "Featured", type: "boolean", initialValue: false }),
  ],
  preview: {
    select: { title: "question", subtitle: "answeredBy" },
  },
});
