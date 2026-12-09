import repos from "./list.json";
import type { GithubType } from "./type.ts";
import "./Works.css";
import { useEffect, useState } from "react";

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
        {projects.map((data) => (
          <p className="GithubCard">{data.name}</p>
        ))}
      </div>
    </>
  );
}

export default Works;
