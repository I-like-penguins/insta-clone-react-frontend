import { z } from "zod";

// zod schema
const postSchema = z.object({
  id: z.string(),
  image_url: z.string().url(),
  caption: z.string().optional(),
  created_at: z.string(),
});

const postsSchema = z.array(postSchema);

// infer typescript  type from zod schema
type Post = z.infer<typeof postSchema>;

export { postSchema, postsSchema,};
export type { Post };
