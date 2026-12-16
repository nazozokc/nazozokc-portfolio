import { Outlet, NavLink } from "react-router-dom";
import { MarkGithubIcon } from "@primer/octicons-react";
import "./styles/Header.css";
import "./styles/App.css";

function Layout() {
  const pages = [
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
              <li>
                <NavLink to={data.link}>{data.name}</NavLink>
              </li>
            ))}
            <a
              className="linkIcon"
              href="https://github.com/nazozokc/nazozokc-portfolio"
              target="_blank"
              rel="noreferrer"
            >
              <MarkGithubIcon size={20} fill="#f6f8fa" />
            </a>
          </ul>
        </nav>
      </header>
      <Outlet />
    </>
  );
}

export default Layout;
