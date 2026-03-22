import { useLoaderData, useParams } from "react-router";
import type { Highlight } from "~/modules/highlights/highlights.types";

export async function loader({ params }: { params: { id: string } }) {
  const response = await fetch(`http://localhost:3000/highlights/${params.id}`);
  if (!response.ok) throw new Response("Not Found", { status: 404 });
  return (await response.json()) as Highlight;
}

export default function HighlightDetail() {
  const highlight = useLoaderData<typeof loader>();

  return (
    <div className="flex flex-col items-center p-8 bg-black text-white min-h-[400px] rounded-lg">
      <h2 className="text-xl mb-4 font-bold">{highlight.title}</h2>
      <img
        src={highlight.cover_image_url}
        alt={highlight.title}
        className="max-h-[300px] rounded-md shadow-lg border border-gray-700"
      />
      <p className="mt-4 text-gray-400">Story-Inhalt für ID: {highlight.id}</p>
    </div>
  );
}
