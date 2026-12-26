import { platform, token, type ViewStyle } from "nsh";
import { glassToken } from "./tokens";

const major = parseInt(platform.version, 10);
/** Whether the system draws the glass itself (iOS 26+, macOS 26+). */
export const appleGlass = (platform.os === "ios" || platform.os === "macos") && major >= 26;
const noBlur = platform.os === "linux" || (platform.os === "android" && major < 31);

export type GlassKind = "bar" | "control" | "panel" | "sheet";

/**
 * The one glass material, for anything that sits directly on the page. Do not put glass
 * inside glass. A `tint` is a color for a prominent surface; choose an ink that reads on it.
 *
 * Apple 26+ gets it bare: a fill or a border on top would hide its lensing.
 * Other platforms get blur and a wash, or an opaque surface where no blur exists.
 */
export function glass(kind: GlassKind, radius: number, tint?: string): ViewStyle {
  const color = tint ?? (kind === "sheet" ? glassToken("glass-tint-dense") : undefined);
  const shape: ViewStyle = {
    borderRadius: radius,
    borderCurve: kind === "panel" || kind === "sheet" ? "continuous" : "circular",
  };
  if (appleGlass) {
    return {
      ...shape,
      glassEffect: kind === "control" || kind === "bar" ? "regular interactive" : "regular",
      ...(color ? { glassTintColor: color } : null),
      // macOS drops the tint when the window is inactive, so ink there needs a wash.
      // Plain glass gets a thin one: more would hide the glass. It has no visible rim over a flat ground.
      ...(platform.os === "macos"
        ? {
            backgroundColor: color ?? glassToken("glass-thin"),
            boxShadow: tint ? "none" : `0 0 0 0.5px ${token("border")}, 0 6px 20px rgba(0,0,0,0.06)`,
          }
        : null),
    };
  }
  return {
    ...shape,
    glassEffect: "regular",
    glassTintColor: color ?? glassToken("glass-tint"),
    backdropFilter: "blur(24px) saturate(1.7)",
    backgroundColor: tint ?? (noBlur ? token("popover") : (color ?? glassToken("glass-wash"))),
    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.22), 0 0 0 0.5px rgba(0,0,0,0.12), 0 10px 30px rgba(0,0,0,0.16)",
  };
}
