import { Link } from "react-router";
import type { Highlight } from "~/modules/highlights/highlights.types";

export default function HighlightBubble({
  highlight,
}: {
  highlight: Highlight;
}) {
  return (
    <Link
      to={`/profile/highlights/${highlight.id}`}
      className="flex flex-col items-center gap-1 shrink-0"
    >
      <div className="w-16 h-16 rounded-full border-2 border-gray-200 p-0.5 overflow-hidden">
        <img
          src={highlight.cover_image_url}
          alt={highlight.title}
          className="w-full h-full object-cover rounded-full"
        />
      </div>
      <span className="text-xs truncate w-20 text-center">
        {highlight.title}
      </span>
    </Link>
  );
}
