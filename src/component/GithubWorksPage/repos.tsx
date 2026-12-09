import { github } from "./github.ts";
import type { Github } from "./type.ts";
import { useEffect, useState } from "react";

function Repositories() {
  const [repos, setRepos] = useState<Github[]>([]);
  useEffect(() => {
    async function fetch() {
      const data: Github[] = await github();
      setRepos(data);
    }

    fetch();
  }, []);

  return (
    <>
      {repos.map((data) => (
        <a key={data.name} style={{ color: "white" }} href={data.url}>
          {data.name}
        </a>
      ))}
    </>
  );
}

export default Repositories;
