import { defineField, defineType } from "sanity";

export const categoryType = defineType({
  name: "category",
  title: "Category",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Category name", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "slug", title: "URL slug", type: "slug", options: { source: "title", maxLength: 96 }, validation: (Rule) => Rule.required() }),
    defineField({ name: "sortOrder", title: "Sort order", type: "number", initialValue: 100 }),
    defineField({ name: "enabled", title: "Show this category on the website", type: "boolean", initialValue: true }),
  ],
  preview: { select: { title: "title", subtitle: "slug.current" } },
});
