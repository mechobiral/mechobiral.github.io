import { HashRouter, Routes, Route } from "react-router-dom";

import NavBar from './components/Navbar.tsx'
import Footer from './components/Footer.tsx'

import Home from "./pages/Home";
import BlogPost from "./pages/BlogPost";
import NotFound from "./pages/404.tsx";
import Blog from "./pages/Blog";
import ScrollUpButton from "./components/ScrollUpButton.tsx";
import TopScrollbar from "./components/TopScrollbar.tsx";

function App() {
  return (
    <HashRouter>
      <TopScrollbar />
      <NavBar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
      <ScrollUpButton />
    </HashRouter>
  );
}

export default App;
