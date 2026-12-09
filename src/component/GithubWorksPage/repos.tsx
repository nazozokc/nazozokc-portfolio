import { github } from "./github.ts";

async function Repositories() {
  const map = await github();

  return (
    <>
      {map.map((data) => (
        <a key={data.name} style={{ color: "white" }} href={data.url}>
          {data.name}
        </a>
      ))}
    </>
  );
}

export default Repositories;
