import { defineField } from "sanity";

export function bilingualString(name: string, title: string, group?: string) {
  return defineField({
    name,
    title,
    type: "object",
    group,
    fields: [
      defineField({ name: "bn", title: "বাংলা (Bangla)", type: "string" }),
      defineField({ name: "en", title: "English", type: "string" }),
    ],
  });
}

export function bilingualText(
  name: string,
  title: string,
  rows = 3,
  group?: string
) {
  return defineField({
    name,
    title,
    type: "object",
    group,
    fields: [
      defineField({
        name: "bn",
        title: "বাংলা (Bangla)",
        type: "text",
        rows,
      }),
      defineField({
        name: "en",
        title: "English",
        type: "text",
        rows,
      }),
    ],
  });
}
