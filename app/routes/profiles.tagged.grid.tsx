import {useLoaderData } from "react-router";
import type { TaggedPost } from "~/modules/tagged/tagged.types";
import { PostCard } from "~/components/PostCard";

export async function loader() {
  const response =  await fetch("http://localhost:3000/tagged/grid");
  if (!response.ok) throw new Error("Failed to fetch tagged posts");
  return (await response.json()) as TaggedPost[];
}

export default function TaggedGrid() {
  const TaggedPosts = useLoaderData<typeof loader>();

  return (
    <div className="grid grid-cols-3 gap-1">
      {
        TaggedPosts.map((post) => (
          <PostCard key={post.id} post={post}></PostCard>
        ))
      }
    </div>
  )
}