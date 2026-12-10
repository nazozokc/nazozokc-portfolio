import { Outlet, NavLink } from "react-router-dom";
import "./styles/Header.css";
import "./styles/App.css";

function Layout() {
  const pages = [
    { name: "Home", link: "/" },
    { name: "About", link: "/about" },
    { name: "Works", link: "/works" },
    { name: "Blog", link: "/blog" },
  ];
  return (
    <>
      <header className="header">
        <NavLink to="/" className="UserName">
          nazozokc
        </NavLink>
        <nav>
          <ul className="nav-links">
            {pages.map((data) => (
              <>
                <li>
                  <NavLink to={data.link}>{data.name}</NavLink>
                </li>
              </>
            ))}
          </ul>
        </nav>
      </header>
      <Outlet />
    </>
  );
}

export default Layout;
