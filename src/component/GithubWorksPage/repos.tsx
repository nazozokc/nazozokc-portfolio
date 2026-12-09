import { github } from "./github.ts";

const map = await github();
function Repositories() {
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
