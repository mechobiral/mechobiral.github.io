import { Link } from "react-router-dom";
import { blogs } from "../lib/blog";
import { Pencil } from "lucide-react";

function Blogs() {
  return (
    <div className="md:w-2xl lg:w-3xl mx-auto">
      <section className="px-8 md:px-12 py-6 md:py-8">
        <h2 className="text-xl md:text-2xl font-medium mb-4 flex items-center gap-2 text-zinc-200">
          <Pencil className="inline mr-1"/>
          Blogs
        </h2>

        <div className="space-y-2">
          {blogs.map((blog) => (
            <article key={blog.slug} className="hover:bg-zinc-800 rounded-lg px-6 py-4 group">
              <Link
                to={`/blog/${blog.slug}`}
                className="text-lg font-medium hover:underline"
              >
                {blog.title}
              </Link>

              <p className="text-sm text-zinc-400 mt-1">
                {blog.date}
              </p>

              <p className="mt-2 text-sm">
                {blog.description}
              </p>

              <div className="flex gap-2 mt-3 flex-wrap">
                {blog.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs bg-zinc-800 px-2 py-1 rounded group-hover:bg-zinc-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Blogs;
