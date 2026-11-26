import { useParams, Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { blogs } from "../lib/blog.ts";
import rehypeHighlight from "rehype-highlight";
import { ChevronLeft } from "lucide-react";
import NotFound from "./404.tsx";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

function BlogPost() {
  const { slug } = useParams();

  const blog = blogs.find((post) => post.slug === slug);

  if (!blog) {
    return <NotFound />
  }

  return (
    <main className="md:w-2xl lg:w-3xl mx-auto px-8 sm:px-12 py-6 md:py-8 px-8 sm:px-12">
      <button>
      <Link to="/blog">
        <ChevronLeft
          size={36}
          className="p-2 bg-zinc-300 text-zinc-700 rounded-full"
        />
      </Link>
      </button>

      <article className="prose-sm sm:prose-base prose-invert prose-zinc prose-ul:list-disc prose-strong:font-semibold mt-8 max-w-none text-justify">
        <ReactMarkdown
          remarkPlugins={[remarkGfm, remarkMath]}
          rehypePlugins={[rehypeHighlight, rehypeKatex]}
        >
          {blog.content}
        </ReactMarkdown>
      </article>
    </main>
  );
}

export default BlogPost;
