import { useEffect } from "react";
import "./Home.css";

export function Home() {
  useEffect(() => {
    document.title = "Home | nazozokc";
  });

  return (
    <>
      <div className="home-content">
        <div className="homeboxright">
          <p>nazozokc</p>
        </div>
        <div className="homeboxleft">
          <p>Engineer</p>
        </div>
      </div>
    </>
  );
}

export default Home;
