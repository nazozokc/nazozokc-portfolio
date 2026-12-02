import {
  BrowserRouter as Router,
  Route,
  Routes,
  useNavigate,
  Outlet,
} from "react-router-dom";
import { Home } from "./pages/Home/Home.tsx";
import Button from "./component/Button/Button.tsx";
import "./App.css";

function App() {
  const navigate = useNavigate();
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
