import { Image } from "nsh";

/** The markup of one `<svg>`. Only its shape counts: the control gives the color. */
export type IconSource = string;

const sizes = { sm: "size-4", md: "size-5", lg: "size-6" };

/** Decorative: the control around it carries the name. */
export function Icon(props: { svg: IconSource; size?: keyof typeof sizes; class?: string }) {
  return (
    <Image
      src={"data:image/svg+xml," + encodeURIComponent(props.svg)}
      class={`${sizes[props.size ?? "md"]} shrink-0 ${props.class ?? "tint-foreground"}`}
    />
  );
}
