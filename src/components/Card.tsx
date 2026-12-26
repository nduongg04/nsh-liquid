import { View, type JSX } from "nsh";
import { glass } from "../material/glass";

export interface CardProps {
  class?: string;
  children?: JSX.Element;
}

/** A glass panel. Do not put a Card inside a Card. */
export function Card(props: CardProps) {
  return (
    <View class={`p-3 ${props.class ?? ""}`} style={glass("panel", 26)}>
      {props.children}
    </View>
  );
}
