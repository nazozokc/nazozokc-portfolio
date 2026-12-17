import repos from "../../content/oss/list.json";
import { NavLink } from "react-router-dom";
import type { GithubType } from "./type.ts";
import "./Works.css";
import { useEffect } from "react";

function Works() {
  useEffect(() => {
    document.title = "Works | nazozokc";
  }, []);

  const projects: GithubType[] = repos;
  return (
    <>
      <div className="Works">
        <h1>Works</h1>
        <h2>OSS</h2>
        <h3>Github</h3>
        <div className="GithubCardCompo">
          {projects.map((data) => (
            <p
              className="GithubCard"
              onClick={() => {
                window.open(data.url, "_blank");
              }}
            >
              {data.name}
            </p>
          ))}
        </div>
      </div>
    </>
  );
}

export default Works;
