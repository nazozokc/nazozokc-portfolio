import { GithubSchema } from "./type";
import { readFile } from "node:fs/promises";

export async function github() {
  try {
    const listjson = await readFile("./list.json", "utf-8");
    const parse = JSON.parse(listjson);
    const safeSchema = GithubSchema.safeParse(parse);
  } catch (error) {
    throw new Error();
  }
}
