import {
  BrowserRouter as Router,
  Route,
  Routes,
  Outlet,
} from "react-router-dom";
import { Home } from "./pages/Home/Home.tsx";
import { Link } from "react-router-dom";
import "./App.css";

function App() {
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
                    <Link className="HeaderLinks" to="/">
                      home
                    </Link>
                    <Link className="HeaderLinks" to="/about">
                      about
                    </Link>
                    <Link className="HeaderLinks" to="/works">
                      works
                    </Link>
                    <Link className="HeaderLinks" to="/blog">
                      blog
                    </Link>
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
