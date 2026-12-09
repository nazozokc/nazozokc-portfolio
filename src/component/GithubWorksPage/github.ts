import { GithubSchema, type Github } from "./type";
import { readFile } from "node:fs/promises";

export async function github(): Promise<Github[]> {
  try {
    const listjson = await readFile("./list.json", "utf-8");
    const list = JSON.parse(listjson);
    const pusharray = [];

    for (const parse of list) {
      const Schema = GithubSchema.safeParse(parse);

      if (!Schema.success) continue;

      pusharray.push(Schema.data);
    }

    return pusharray;
  } catch (error) {
    throw new Error();
  }
}
