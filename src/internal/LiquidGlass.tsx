import { Animated, AnimatedValue, reduceMotion, ShaderEffect, View, type AnimatedNode, type JSX } from "nsh";
import { glassToken } from "../material/tokens";
import { liquidShader } from "../shaders/liquid";

type Num = number | AnimatedNode;
/** Center x, center y, half width, half height. */
type Box = [Num, Num, Num, Num];

const none: Box = [-9999, -9999, 0, 0];

export interface Scene {
  /** What the glass bends. It must be opaque. Give each gradient an empty view: iOS draws it over its own children here. */
  scene: JSX.Element;
  class?: string;
}

/**
 * Shader glass, for shapes that merge, split or grow: system glass cannot change shape.
 * It bends its own `scene`, not the page. `sample_backdrop` would read the page, but on
 * iOS one tinted system glass view, such as the add button, turns that picture black.
 */
export function LiquidGlass(
  props: Scene & { origin: [number, number]; a: Box; b?: Box; radius: [number, number]; blend?: Num; amount?: Num; children?: JSX.Element },
) {
  return (
    <View class={`overflow-hidden ${props.class ?? ""}`} style={{ borderCurve: "continuous" }}>
      <ShaderEffect
        class="absolute inset-0"
        source={liquidShader}
        uniforms={{
          a: props.a,
          b: props.b ?? none,
          origin: props.origin,
          radius: props.radius,
          blend: props.blend ?? 0,
          amount: props.amount ?? 1,
          tint: glassToken("glass-wash"),
        }}
      >
        {props.scene}
      </ShaderEffect>
      {props.children}
    </View>
  );
}

export const spring = (value: AnimatedValue, toValue: number, stiffness: number, damping: number) =>
  reduceMotion() ? Animated.timing(value, { toValue, duration: 1 }) : Animated.spring(value, { toValue, stiffness, damping });

/** `from` at 0, `to` at 1, and past them when the spring overshoots. */
export const between = (v: AnimatedNode, from: number, to: number) =>
  v.interpolate({ inputRange: [0, 1], outputRange: [from, to], extrapolate: "extend" });

export const fade = (v: AnimatedNode, start: number, end: number, from = 0, to = 1) =>
  v.interpolate({ inputRange: [start, end], outputRange: [from, to] });
