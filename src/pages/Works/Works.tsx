import "./Works.css";
import { useEffect } from "react";

function Works() {
  useEffect(() => {
    document.title = "Works | nazozokc";
  }, []);

  return (
    <>
      <div className="Works">
        <h1>Works</h1>
        <h2>OSS</h2>
        <img src="https://cdn.jsdelivr.net/npm/@thesvg/icons/dist/svg/github.svg" />
      </div>
    </>
  );
}

export default Works;
