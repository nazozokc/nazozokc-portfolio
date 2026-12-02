import { Outlet, Link } from "react-router-dom";
import "./styles/NavLink.css";
import "./App.css";

function Layout() {
  return (
    <>
      <header>
        <h2 className="SharedH1">nazozokc</h2>
        <nav>
          <ul className="navLinks">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/works">Works</Link>
            </li>
            <li>
              <Link to="/blog">Blog</Link>
            </li>
          </ul>
        </nav>
      </header>
      <Outlet />
    </>
  );
}

export default Layout;
