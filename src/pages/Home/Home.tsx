import { useEffect } from "react";
import { MarkGithubIcon } from "@primer/octicons-react";
import nazozokc_icon from "../../assets/nazozokc-icon.png";
import "./Home.css";

export function Home() {
  useEffect(() => {
    document.title = "Home | nazozokc";
  });

  return (
    <>
      <div className="home-content">
        <div className="homeboxleft">
          <img src={nazozokc_icon} width="300px" height="350px" />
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
