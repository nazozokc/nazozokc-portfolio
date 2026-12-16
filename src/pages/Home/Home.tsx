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
          <img
            src="../../assets/nazozokc-icon.svg"
            width="150px"
            height="150px"
          />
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
