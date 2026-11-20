import { BrowserRouter, Routes, Route } from "react-router-dom";

import NavBar from './components/Navbar.tsx'
import Footer from './components/Footer.tsx'

import Home from "./pages/Home";
import BlogPost from "./pages/BlogPost";
import NotFound from "./pages/NotFound";
import Blog from "./pages/Blog";
import ScrollUpButton from "./components/ScrollUpButton.tsx";
import TopScrollbar from "./components/TopScrollbar.tsx";

function App() {
  return (
    <BrowserRouter>
      <TopScrollbar />
      <NavBar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blogs/:slug" element={<BlogPost />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
      <ScrollUpButton />
    </BrowserRouter>
  );
}

export default App;
