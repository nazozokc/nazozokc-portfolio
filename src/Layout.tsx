import { Outlet, Link } from "react-router-dom";
import "./styles/Header.css";
import "./App.css";

function Layout() {
  return (
    <>
      <header className="header">
        <p className="UserName">nazozokc</p>
        <nav>
          <ul className="nav-links">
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
