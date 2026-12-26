import { colorScheme, token, type Tokens } from "nsh";

const defaults = {
  "glass-tint": { light: "#ffffff73", dark: "#1c1a2233" },
  "glass-tint-dense": { light: "#ffffffa6", dark: "#17161ba6" },
  "glass-thin": { light: "#ffffff38", dark: "#1c1a221f" },
  "glass-wash": { light: "#ffffff8c", dark: "#18181c99" },
};

/** The tokens an app may add to its theme to change the glass. */
export type GlassToken = keyof typeof defaults;

/**
 * The app's token, else the default. The cast is needed: apps type `token()` from their
 * own theme, and an app without these tokens gets `undefined` here.
 */
export function glassToken(name: GlassToken): string {
  const own = token(name as keyof Tokens) as string | undefined;
  return own ?? defaults[name][colorScheme() === "dark" ? "dark" : "light"];
}
