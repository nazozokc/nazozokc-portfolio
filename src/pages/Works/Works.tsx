import repos from "./list.json";
import "./Works.css";
import { useEffect, useState } from "react";

function Works() {
  useEffect(() => {
    document.title = "Works | nazozokc";
  }, []);

  return (
    <>
      <div className="Works">
        <h1>Works</h1>
        <h2>OSS</h2>
        <h3>Github</h3>
        {repos.map((data) => (
          <p className="GithubCard">{data.name}</p>
        ))}
      </div>
    </>
  );
}

export default Works;
