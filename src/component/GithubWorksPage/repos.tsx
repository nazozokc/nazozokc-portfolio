import { github } from "./github.ts";

async function Repositories() {
  const map = await github();
  return (
    <>
      {map.map((data) => (
        <a href={data.url} color="white">
          {data.name}
        </a>
      ))}
    </>
  );
}

export default Repositories;
