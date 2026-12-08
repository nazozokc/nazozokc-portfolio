import { useEffect, useState } from "react";
import { getRepos } from "./getRepos.ts";
import type { GetReposType } from "./type";
import "./card.css";

function Repositories() {
  const [repos, setRepos] = useState<GetReposType[]>([]);
  useEffect(() => {
    getRepos().then((data) => {
      setRepos(data);
    });
  });

  return (
    <>
      <div className="Repos">
        {repos.map((data) => (
          <h3>{data.name}</h3>
        ))}
      </div>
    </>
  );
}

export default Repositories;
