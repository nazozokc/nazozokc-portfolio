import {
  BrowserRouter as Router,
  Route,
  Routes,
  Outlet,
} from "react-router-dom";
import { Home } from "./pages/Home/Home.tsx";
import "./App.css";
import { useState } from "react";

function App() {
  const [color, setColor] = useState("#808080");
  return (
    <Router>
      <Routes>
        <Route
          element={
            <>
              <header>
                <h2 className="SharedH1">nazozokc</h2>
                <nav>
                  <ul>
                    <div
                      onMouseEnter={() => setColor("f5f5f5")}
                      onMouseLeave={() => setColor("#808080")}
                    >
                      <a className="HeaderLinks" href="/">
                        home
                      </a>
                      <a className="HeaderLinks" href="/about">
                        about
                      </a>
                      <a className="HeaderLinks" href="/works">
                        works
                      </a>
                      <a className="HeaderLinks" href="/blog">
                        blog
                      </a>
                    </div>
                  </ul>
                </nav>
              </header>
              <Outlet />
            </>
          }
        >
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<h2>About</h2>} />
          <Route path="/works" element={<h2>works</h2>} />
          <Route path="/blog" element={<h2>blog</h2>} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
