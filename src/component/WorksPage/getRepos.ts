import { GetReposSchema, type GetReposType } from "./type";

export async function getRepos(): Promise<GetReposType[]> {
  const response = await fetch(
    "https://api.github.com/users/nazozokc/repos?per_page=30&page=1",
  );

  const json: unknown = await response.json();

  if (!Array.isArray(json)) {
    throw new Error("Invalid API response");
  }

  const safeRepoData: GetReposType[] = [];

  for (const jsonObj of json) {
    const parse = GetReposSchema.safeParse(jsonObj);

    if (!parse.success) continue;

    safeRepoData.push(parse.data);
  }

  return safeRepoData;
}
