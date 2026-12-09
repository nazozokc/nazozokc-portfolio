import { z } from "zod";

export const GithubSchema = z.object({
  name: z.string(),
  url: z.url(),
});

export type Github = z.infer<typeof GithubSchema>;
