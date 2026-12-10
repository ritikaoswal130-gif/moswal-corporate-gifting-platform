import { defineField, defineType } from "sanity";

const suspiciousName =
  /^(xech catalog product|[a-f0-9]{6,}(?:[ -][a-f0-9]{4,})+)/i;

export const productType = defineType({
  name: "product",
  title: "Product",
  type: "document",

  groups: [
    { name: "content", title: "Product content", default: true },
    { name: "details", title: "Product details" },
    { name: "images", title: "Product images" },
    { name: "review", title: "Review & publishing" },
  ],

  fields: [
    // ─────────────────────────────
    // PRODUCT CONTENT
    // ─────────────────────────────

    defineField({
      name: "title",
      title: "Product name",
      type: "string",
      group: "content",
      validation: (Rule) =>
        Rule.required().custom((value) =>
          typeof value === "string" && suspiciousName.test(value)
            ? "Use the actual product name, not a catalogue/page/code label."
            : true
        ),
    }),

    defineField({
      name: "slug",
      title: "URL slug",
      type: "slug",
      group: "content",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "category",
      title: "Category",
      type: "reference",
      group: "content",
      to: [{ type: "category" }],
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "brand",
      title: "Brand",
      type: "string",
      group: "content",
    }),

    defineField({
      name: "shortDescription",
      title: "Short description",
      type: "text",
      rows: 3,
      group: "content",
    }),

    defineField({
      name: "description",
      title: "Product description",
      type: "text",
      rows: 6,
      group: "content",
    }),

    // ─────────────────────────────
    // PRODUCT DETAILS
    // ─────────────────────────────

    defineField({
      name: "moq",
      title: "Minimum order quantity",
      type: "number",
      group: "details",
      initialValue: 50,
      validation: (Rule) => Rule.required().min(1),
    }),

    defineField({
      name: "priceRange",
      title: "Price range",
      type: "string",
      group: "details",
      options: {
        list: [
          { title: "₹100–₹250", value: "100-250" },
          { title: "₹250–₹500", value: "250-500" },
          { title: "₹500–₹1,000", value: "500-1000" },
          { title: "₹1,000–₹2,500", value: "1000-2500" },
          { title: "₹2,500+", value: "2500-plus" },
        ],
        layout: "dropdown",
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "material",
      title: "Material",
      type: "string",
      group: "details",
    }),

    defineField({
      name: "color",
      title: "Colour options",
      type: "string",
      group: "details",
    }),

    defineField({
      name: "capacity",
      title: "Capacity",
      type: "string",
      group: "details",
    }),

    defineField({
      name: "dimensions",
      title: "Dimensions",
      type: "string",
      group: "details",
    }),

    defineField({
      name: "customizationOptions",
      title: "Customization options",
      type: "array",
      group: "details",
      of: [{ type: "string" }],
      options: {
        layout: "tags",
      },
    }),

    // ─────────────────────────────
    // PRODUCT IMAGES
    // ─────────────────────────────

    defineField({
      name: "images",
      title: "Product images",
      type: "array",
      group: "images",
      description:
        "Upload multiple images. The first image will be used as the primary product image.",
      of: [
        {
          type: "image",
          options: {
            hotspot: true,
          },
          fields: [
            defineField({
              name: "alt",
              title: "Alt text",
              type: "string",
              description:
                "Describe the product image for accessibility and SEO.",
            }),
          ],
        },
      ],
      validation: (Rule) => Rule.required().min(1),
    }),

    // ─────────────────────────────
    // LEGACY IMAGE FIELD
    // Keep temporarily so existing
    // Sanity data doesn't break.
    // ─────────────────────────────

    defineField({
      name: "image",
      title: "Legacy primary image",
      type: "image",
      group: "images",
      options: {
        hotspot: true,
      },
      hidden: true,
    }),

    defineField({
      name: "imageUrl",
      title: "Legacy image path",
      type: "string",
      group: "review",
      hidden: true,
    }),

    // ─────────────────────────────
    // REVIEW / PUBLISHING
    // ─────────────────────────────

    defineField({
      name: "featured",
      title: "Feature on home page",
      type: "boolean",
      group: "review",
      initialValue: false,
    }),

    defineField({
      name: "visible",
      title: "Publish on website",
      type: "boolean",
      group: "review",
      initialValue: false,
    }),

    defineField({
      name: "reviewStatus",
      title: "Review status",
      type: "string",
      group: "review",
      initialValue: "needsReview",
      options: {
        list: [
          {
            title: "Needs review",
            value: "needsReview",
          },
          {
            title: "Approved",
            value: "approved",
          },
          {
            title: "Archived",
            value: "archived",
          },
        ],
      },
    }),

    defineField({
      name: "legacySourceFile",
      title: "Legacy source file",
      type: "string",
      group: "review",
      readOnly: true,
    }),
  ],

  preview: {
    select: {
      title: "title",
      subtitle: "category.title",
      media: "images.0",
    },
  },
});