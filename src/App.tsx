import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Layout from "./Layout.tsx";
import Home from "./pages/Home/Home.tsx";
import Works from "./pages/Works/Works.tsx";
import About from "./pages/About/About.tsx";
import Blog from "./pages/Blog/Blog.tsx";
import "./styles/App.css";
import { OSS } from "./pages/Works/oss/OSS.tsx";

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/works" element={<Works />} />
          <Route path="/works/oss" element={<OSS />} />
          <Route path="/blog" element={<Blog />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
