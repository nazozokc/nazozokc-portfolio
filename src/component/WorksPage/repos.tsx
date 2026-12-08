import { useEffect, useState } from "react";
import { getRepos } from "./getRepos.ts";
import type { GetReposType } from "./type";

function Repositories() {
  const [repos, setRepos] = useState<GetReposType[]>([]);
  useEffect(() => {
    getRepos().then((data) => {
      setRepos(data);
    });
  });

  return (
    <>
      {repos.map((data) => (
        <h3>{data.name}</h3>
      ))}
    </>
  );
}

export default Repositories;
