/** Press feedback, shared by every pressable control. */
export const press =
  "transition duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.97] motion-reduce:active:scale-100";

export const pressSmall =
  "transition duration-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-95 motion-reduce:active:scale-100";

/** Keyboard focus only. */
export const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

/** See-through fills for controls on glass. They follow the ink, so they work in both appearances. */
export const fill = "bg-foreground/7 dark:bg-foreground/9";
export const hoverFill = "hover:bg-foreground/6 dark:hover:bg-foreground/8";
export const pressFill = "active:bg-foreground/9 dark:active:bg-foreground/15";
