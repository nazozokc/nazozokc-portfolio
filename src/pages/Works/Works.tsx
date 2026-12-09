import Repositories from "../../component/WorksPage/repos.tsx";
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
        <Repositories />
      </div>
    </>
  );
}

export default Works;
