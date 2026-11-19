function NavBar() {
  return (
    <>
      <nav className="py-8 md:py-10 px-10 md:px-16 flex justify-between items-center align-middle">
        {/* Left Portion */}
        <div>
          <h1 className="text-2xl font-medium uppercase tracking-wider text-zinc-200">Mehedi Rahman Mahi</h1>
          <h3 className="">Engineer, FOSS Enthusiast</h3>
        </div>

        {/* Right Portion */}
        <div className="space-x-4">
          <a href="/">Home</a>
          <a href="/blogs">Blogs</a>
        </div>

      </nav>
    </>
  )
}

export default NavBar