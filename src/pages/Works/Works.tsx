import repos from "./list.json";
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
            <link className="GithubCard" href={data.url}>
              {data.name}
            </link>
          ))}
        </div>
      </div>
    </>
  );
}

export default Works;
