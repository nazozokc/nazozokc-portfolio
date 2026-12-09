import { useEffect } from "react";
import { github } from "./github.ts";

async function Repositories() {
  const map = await github();
  return (
    <>
      {map.map((data) => (
        <p>nazozokc/{data.name}</p>
      ))}
    </>
  );
}

export default Repositories;
