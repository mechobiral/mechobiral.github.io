import fm from "front-matter";

const modules = import.meta.glob("/src/content/blogs/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
});

export interface Blog {
  slug: string;
  title: string;
  date: string;
  description: string;
  tags: string[];
  content: string;
}

export const blogs: Blog[] = Object.entries(modules).map(
  ([path, rawContent]) => {
    const slug = path.split("/").pop()!.replace(".md", "");

    const { attributes, body } = fm<Record<string, unknown>>(
      rawContent as string
    );

    return {
      slug,
      title: String(attributes.title ?? slug),
      date: String(attributes.date ?? ""),
      description: String(attributes.description ?? ""),
      tags: Array.isArray(attributes.tags)
        ? attributes.tags.map(String)
        : [],
      content: body,
    };
  }
);