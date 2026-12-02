import { useNavigate, Outlet } from "react-router-dom";
import Button from "./component/Button/Button.tsx";
import "./App.css";

function Layout() {
  const navigate = useNavigate();
  return (
    <>
      <header>
        <h2 className="SharedH1">nazozokc</h2>
        <nav>
          <ul>
            <Button type="button" onClick={() => navigate("/")}>
              home
            </Button>
            <Button type="button" onClick={() => navigate("/about")}>
              about
            </Button>
            <Button type="button" onClick={() => navigate("/works")}>
              works
            </Button>
            <Button type="button" onClick={() => navigate("/blog")}>
              blog
            </Button>
          </ul>
        </nav>
      </header>
      <Outlet />
    </>
  );
}

export default Layout;
