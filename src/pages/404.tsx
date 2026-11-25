import { Link } from "react-router-dom"

function NotFound() {
  return (
    <main className="flex items-center justify-center px-8 py-16">
      <section className="text-center">
        <h1 className="text-3xl font-medium text-zinc-100 md:text-4xl">
          404: Page Not Found
        </h1>

        <p className="mt-1 text-zinc-400 text-sm">
          The page you are looking for does not exist or may have been moved.
        </p>

        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-zinc-300 px-4 py-2 text-sm font-medium text-zinc-800 no-underline transition-colors duration-300 hover:bg-zinc-100 hover:no-underline"
        >
          Back to home
        </Link>
      </section>
    </main>
  )
}

export default NotFound
