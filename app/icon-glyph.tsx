type GlyphName =
  | "hospital"
  | "hard-hat"
  | "cpu"
  | "landmark"
  | "graduation-cap"
  | "concierge-bell"
  | "arrow-right"
  | "arrow-up-right"
  | "phone"
  | "user-round"
  | "briefcase-business";

export function Icon({ name }: { name: GlyphName }) {
  return (
    <svg
      className="icon"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <use href={`/icons.svg#${name}`} />
    </svg>
  );
}
