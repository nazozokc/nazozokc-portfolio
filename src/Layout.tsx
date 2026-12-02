import { Outlet, NavLink } from "react-router-dom";
import "./styles/Header.css";
import "./styles/App.css";

function Layout() {
  return (
    <>
      <header className="header">
        <NavLink to="/" className="UserName">
          nazozokc
        </NavLink>
        <nav>
          <ul className="nav-links">
            <li>
              <NavLink to="/">Home</NavLink>
            </li>
            <li>
              <NavLink to="/about">About</NavLink>
            </li>
            <li>
              <NavLink to="/works">Works</NavLink>
            </li>
            <li>
              <NavLink to="/blog">Blog</NavLink>
            </li>
          </ul>
        </nav>
      </header>
      <Outlet />
    </>
  );
}

export default Layout;
