import {
  BrowserRouter as Router,
  Route,
  Link,
  Routes,
  Outlet,
} from "react-router-dom";

function App() {
  return (
    <Router>
      <Routes>
        <Route
          element={
            <div>
              <h1>nazozokc</h1>
              <Link to="/">home</Link>
              <Link to="/about">about</Link>
              <Link to="/works">works</Link>
              <Link to="/blog">blog</Link>
              <Outlet />
            </div>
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
