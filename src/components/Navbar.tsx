import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Link } from "react-router-dom"

function NavBar() {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <>
      <nav className="py-10 px-10 sm:px-16 flex justify-between items-center align-middle">
        {/* Left Portion */}
        <div>
          <Link to="/" className="hover:no-underline">
            <h1 className="text-xl md:text-2xl text-zinc-200 hover:text-zinc-100 font-fancy">Mehedi Rahman Mahi</h1>
          </Link>
          {/* <h3 className="">Engineer, FOSS Enthusiast</h3> */}
        </div>

        {/* Right Portion */}
        <div>
          {/* Hamburger menu for small screens */}
          <div className="sm:hidden">
            {showMenu ? (
            <X onClick={() => setShowMenu(showMenu => !showMenu)}/>):(
            <Menu onClick={() => setShowMenu(showMenu => !showMenu)}/>)}
          </div>

          <div className="space-x-6 hidden sm:inline">
            <Link to="/">Home</Link>
            <Link to="/blog">Blog</Link>
          </div>
        </div>
      </nav>


      {showMenu && (
        <div className="sm:hidden mx-10 sm:mx-16 mb-4 flex flex-row gap-4 bg-zinc-800 px-8 py-4 rounded-md text-sm">
          <Link to="/">Home</Link>
          <Link to="/blog">Blog</Link>
        </div>
      )}
    </>
  )
}

export default NavBar