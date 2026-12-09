import Repositories from "../../component/GithubWorksPage/repos";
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
      </div>
      <Repositories />
    </>
  );
}

export default Works;
