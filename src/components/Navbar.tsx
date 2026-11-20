import { Link } from "react-router-dom"

function NavBar() {
  return (
    <nav className="py-8 md:py-10 px-10 md:px-16 flex justify-between items-center align-middle">
      {/* Left Portion */}
      <div>
        <Link to="/" className="hover:no-underline">
          <h1 className="text-2xl font-medium uppercase tracking-wider text-zinc-200 hover:text-zinc-100">Mehedi Rahman Mahi</h1>
        </Link>
        {/* <h3 className="">Engineer, FOSS Enthusiast</h3> */}
      </div>

      {/* Right Portion */}
      <div className="space-x-4">
        <Link to="/">Home</Link>
        <Link to="/blog">Blog</Link>
      </div>

    </nav>
  )
}

export default NavBar