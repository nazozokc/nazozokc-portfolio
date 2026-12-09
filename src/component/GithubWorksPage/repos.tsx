import { github } from "./github.ts";

interface RepositoriesProps {
  color: string;
}

async function Repositories(props: RepositoriesProps) {
  const map = await github();

  return (
    <>
      {map.map((data) => (
        <a key={data.name} style={{ color: props.color }} href={data.url}>
          {data.name}
        </a>
      ))}
    </>
  );
}

export default Repositories;
