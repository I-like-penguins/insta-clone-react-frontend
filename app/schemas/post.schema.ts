import { z } from "zod";

// zod schema
const postSchema = z.object({
  id: z.number(),
  img_url: z.string().url(),
  caption: z.string().nullable(),
  created_at: z.string(),
});

const postsSchema = z.array(postSchema);

// infer typescript  type from zod schema
type Post = z.infer<typeof postSchema>;

export { postSchema, postsSchema,};
export type { Post };
