import { useParams, Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { blogs } from "../lib/blogs";
import rehypeHighlight from "rehype-highlight";
import { ChevronLeft } from "lucide-react";
import NotFound from "./NotFound";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

function BlogPost() {
  const { slug } = useParams();

  const blog = blogs.find((post) => post.slug === slug);

  if (!blog) {
    return <NotFound />
  }

  return (
    <main className="max-w-3xl mx-auto px-6 py-12">
      <Link to="/blog">
        <ChevronLeft
          size={28}
          className="p-1 bg-zinc-300 text-zinc-700 rounded-full"

        />
      </Link>

      <article className="prose-base prose-invert prose-zinc mt-8 max-w-none text-justify">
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
