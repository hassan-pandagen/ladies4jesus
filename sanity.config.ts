import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";

import { siteSettings } from "./src/sanity/schemas/siteSettings";
import { devotional } from "./src/sanity/schemas/devotional";
import { testimony } from "./src/sanity/schemas/testimony";
import { qa } from "./src/sanity/schemas/qa";
import { comment } from "./src/sanity/schemas/comment";
import { message } from "./src/sanity/schemas/message";
import { report } from "./src/sanity/schemas/report";
import { page } from "./src/sanity/schemas/page";
import { paintPraise } from "./src/sanity/schemas/paintPraise";
import { post } from "./src/sanity/schemas/post";

export default defineConfig({
  name: "ladies4jesus",
  title: "Ladies 4 Jesus",
  projectId: "yhnrn8rr",
  dataset: "production",
  basePath: "/studio",
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Content")
          .items([
            S.listItem()
              .title("Site Settings")
              .child(
                S.document()
                  .schemaType("siteSettings")
                  .documentId("siteSettings")
              ),
            S.divider(),
            S.listItem()
              .title("Paint & Praise")
              .child(
                S.document()
                  .schemaType("paintPraise")
                  .documentId("paintPraise")
              ),
            S.divider(),
            S.listItem()
              .title("Blog / News")
              .child(
                S.documentTypeList("post")
                  .title("Blog / News")
                  .defaultOrdering([{ field: "publishedAt", direction: "desc" }])
              ),
            S.listItem()
              .title("Devotionals / Thoughts to Ponder")
              .child(S.documentTypeList("devotional").title("Devotionals")),
            S.listItem()
              .title("Stories & Testimonies")
              .child(S.documentTypeList("testimony").title("Testimonies")),
            S.listItem()
              .title("Questions & Answers")
              .child(S.documentTypeList("qa").title("Q&A")),
            S.listItem()
              .title("Comments")
              .child(S.documentTypeList("comment").title("Comments")),
            S.listItem()
              .title("Contact Messages")
              .child(S.documentTypeList("message").title("Contact Messages")),
            S.listItem()
              .title("Reported Content")
              .child(S.documentTypeList("report").title("Reported Content")),
            S.divider(),
            S.listItem()
              .title("Pages")
              .child(S.documentTypeList("page").title("Pages")),
          ]),
    }),
    visionTool({ defaultApiVersion: "2024-01-01" }),
  ],
  schema: {
    types: [siteSettings, devotional, testimony, qa, comment, message, report, page, paintPraise, post],
  },
});
