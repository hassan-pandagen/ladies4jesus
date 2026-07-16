import { defineType, defineField } from "sanity";

export const event = defineType({
  name: "event",
  title: "Paint & Praise Event",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Event Title",
      type: "string",
      description: "e.g. \"Paint & Praise at Grace Fellowship\"",
      validation: (R) => R.required(),
    }),
    defineField({
      name: "slug",
      title: "Web Address",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      description:
        "Click Generate to build this from the title — it becomes the event's link, e.g. /paint-praise/spring-blooms. Optional, but it makes for a much nicer link to share.",
    }),
    defineField({
      name: "date",
      title: "Date & Time",
      type: "datetime",
      description:
        "When the event starts. Events automatically move from 'Upcoming' to 'Past' on the website once this date passes.",
      validation: (R) => R.required(),
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "string",
      description: "e.g. \"Ringgold, GA\" or the church/venue name.",
    }),
    defineField({
      name: "hostGroup",
      title: "Host Group",
      type: "string",
      description: "The ladies group or church hosting this one.",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 4,
      description: "A sentence or two about this event — what you'll paint, the theme, who it's for.",
    }),
    defineField({
      name: "coverImage",
      title: "Cover Image",
      type: "image",
      options: { hotspot: true },
      description: "The painting or a photo for this event. Optional.",
    }),
    defineField({
      name: "signupUrl",
      title: "Signup Link",
      type: "url",
      description:
        "Optional. A link to sign up or RSVP. If left empty, the button sends people to the Contact page.",
    }),
    defineField({
      name: "spotsNote",
      title: "Spots Note",
      type: "string",
      description: "Optional short note, e.g. \"20 spots — 6 left\" or \"Full\".",
    }),
    defineField({
      name: "photos",
      title: "Event Photos",
      type: "array",
      description:
        "Photos from this event once it's over. These also appear in the gallery at the bottom of the Paint & Praise page.",
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [{ name: "caption", title: "Caption", type: "string" }],
        },
      ],
      options: { layout: "grid" },
    }),
  ],
  orderings: [
    {
      title: "Date, newest first",
      name: "dateDesc",
      by: [{ field: "date", direction: "desc" }],
    },
  ],
  preview: {
    select: { title: "title", date: "date", location: "location", media: "coverImage" },
    prepare({ title, date, location }) {
      const when = date
        ? new Date(date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })
        : "No date";
      return { title, subtitle: [when, location].filter(Boolean).join(" · ") };
    },
  },
});
