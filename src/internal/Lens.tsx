import { Animated, AnimatedValue, colorScheme, effect, reduceMotion, ShaderEffect, token, untracked, type JSX, type PanEvent } from "nsh";
import { lensShader } from "../shaders/lens";

const looks = {
  /** Navigation: a soft fill, the labels keep their color. */
  quiet: () => ({ fill: colorScheme() === "dark" ? "#ffffff26" : "#1a142817", ink: "#00000000" }),
  /** A choice: a solid pill, its label drawn in the matching ink. */
  solid: () => ({ fill: token("primary"), ink: token("primary-foreground") }),
};

/**
 * The selection of a row or a column of equal cells, as a lens: it lifts, stretches and
 * bends the labels it passes, and can be dragged. Its children are the cells, laid out
 * with the same padding and gap.
 */
export function Lens(props: {
  axis: "row" | "column";
  look: keyof typeof looks;
  count: number;
  index: number;
  onChange: (index: number) => void;
  /** Padding along the axis and across it, and the gap between cells, in points. */
  pad: [along: number, across: number];
  gap?: number;
  radius: number;
  /** How far the lifted lens grows on each side. */
  grow: number;
  class?: string;
  children?: JSX.Element;
}) {
  const column = props.axis === "column";
  const gap = props.gap ?? 0;
  let resting = untracked(() => props.index);
  let step = 1;
  // The two ends of the pill, in cells. One is faster, so the pill stretches as it travels.
  const lead = new AnimatedValue(resting);
  const trail = new AnimatedValue(resting);
  const drag = new AnimatedValue(0);
  const lift = new AnimatedValue(0);

  const settle = () => {
    if (reduceMotion()) {
      lead.set(resting);
      trail.set(resting);
      lift.set(0);
      return false;
    }
    Animated.spring(lead, { toValue: resting, stiffness: 320, damping: 26 }).start();
    Animated.spring(trail, { toValue: resting, stiffness: 170, damping: 22 }).start();
    return true;
  };
  const lower = () => Animated.spring(lift, { toValue: 0, stiffness: 150, damping: 19 });

  effect(() => {
    const to = props.index;
    untracked(() => {
      if (to === resting) return;
      resting = to;
      if (settle()) Animated.sequence([Animated.timing(lift, { toValue: 1, duration: 110 }), Animated.delay(130), lower()]).start();
    });
  });

  const drop = (e: PanEvent) => {
    const moved = (column ? e.translation.y : e.translation.x) / step;
    const at = Math.min(props.count - 1, Math.max(0, resting + moved));
    drag.set(0);
    lead.set(at);
    trail.set(at);
    resting = e.cancelled ? props.index : Math.round(at);
    if (settle()) lower().start();
    if (resting !== props.index) props.onChange(resting);
  };

  return (
    <ShaderEffect
      class={props.class}
      source={lensShader}
      maxSampleOffset={props.grow + 8}
      uniforms={{
        ...looks[props.look](),
        travel: [lead, trail, drag, lift],
        cells: [props.count, props.pad[0], gap, props.pad[1]],
        radius: props.radius,
        grow: props.grow,
        column: column ? 1 : 0,
        haze: colorScheme() === "dark" ? 0.12 : 0.34,
      }}
      onLayout={({ bounds }) => {
        step = ((column ? bounds.size.height : bounds.size.width) - 2 * props.pad[0] + gap) / props.count;
      }}
      pan={column ? { y: drag } : { x: drag }}
      panActivation={column ? { activeOffsetY: 4 } : { activeOffsetX: 4, failOffsetY: 10 }}
      onPanStart={() => {
        if (!reduceMotion()) Animated.timing(lift, { toValue: 1, duration: 120 }).start();
      }}
      onPanEnd={drop}
    >
      {props.children}
    </ShaderEffect>
  );
}
