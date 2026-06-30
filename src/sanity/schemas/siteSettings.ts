import { defineType, defineField } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({ name: "siteName", title: "Site Name", type: "string" }),
    defineField({ name: "tagline", title: "Tagline", type: "string" }),
    defineField({
      name: "logo",
      title: "Logo",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "heroImage",
      title: "Homepage Hero Image",
      type: "image",
      options: { hotspot: true },
      description: "Large background image at the top of the homepage.",
    }),
    defineField({
      name: "founderName",
      title: "Founder Name",
      type: "string",
    }),
    defineField({
      name: "founderPhoto",
      title: "Founder Photo",
      type: "image",
      options: { hotspot: true },
      description: "Shown on the homepage 'Our Heart' section and the About page.",
    }),
    defineField({
      name: "sectionImages",
      title: "Page Banner Images",
      type: "object",
      description: "Banner image at the top of each section page.",
      options: { collapsible: true, collapsed: true },
      fields: [
        { name: "stories", title: "Stories Banner", type: "image", options: { hotspot: true } },
        { name: "thoughts", title: "Devotionals / Thoughts Banner", type: "image", options: { hotspot: true } },
        { name: "qa", title: "Q&A Banner", type: "image", options: { hotspot: true } },
        { name: "gotJesus", title: "Got Jesus? Banner", type: "image", options: { hotspot: true } },
        { name: "about", title: "About Banner", type: "image", options: { hotspot: true } },
        { name: "contact", title: "Contact Banner", type: "image", options: { hotspot: true } },
        { name: "cta", title: "Share-Your-Story Texture", type: "image", options: { hotspot: true } },
      ],
    }),
    defineField({
      name: "socialLinks",
      title: "Social Links",
      type: "object",
      fields: [
        { name: "facebook", title: "Facebook URL", type: "url" },
        { name: "instagram", title: "Instagram URL", type: "url" },
        { name: "youtube", title: "YouTube URL", type: "url" },
      ],
    }),
    defineField({ name: "contactEmail", title: "Contact Email", type: "string" }),
  ],
});
