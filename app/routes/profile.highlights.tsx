import { useLoaderData, Outlet } from "react-router";
import HighlightBubble from "~/components/HighlightBubble";
import type { Highlight } from "~/modules/highlights/highlights.types";

export async function loader() {
  const response = await fetch("http://localhost:3000/highlights");
  return (await response.json()) as Highlight[];
}

export default function HighlightsLayout() {
  const highlights = useLoaderData<typeof loader>();

  return (
    <div className="space-y-4">
      <div className="flex gap-4 overflow-x-auto p-4 scrollbar-hide">
        {highlights.map((h) => (
          <HighlightBubble key={h.id} highlight={h} />
        ))}
      </div>
      <hr />
      {/* Hier werden die Details ($id) angezeigt */}
      <Outlet />
    </div>
  );
}
