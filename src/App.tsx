import {
  BrowserRouter as Router,
  Route,
  Routes,
  Outlet,
} from "react-router-dom";
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route
          element={
            <>
              <header>
                <h2 className="HeaderH1">nazozokc</h2>
              </header>
              <Outlet />
            </>
          }
        >
          <Route path="/" element={<h2>Home</h2>} />
          <Route path="/about" element={<h2>About</h2>} />
          <Route path="/works" element={<h2>works</h2>} />
          <Route path="/blog" element={<h2>blog</h2>} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
