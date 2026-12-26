import { AnimatedValue, effect, Text, View } from "nsh";
import { between, fade, LiquidGlass, spring, type Scene } from "../internal/LiquidGlass";

export interface MaterializeProps extends Scene {
  show: boolean;
  label: string;
}

/** Glass that appears by starting to bend light, not by fading in. */
export function Materialize(props: MaterializeProps) {
  const amount = new AnimatedValue(props.show ? 1 : 0);
  effect(() => {
    spring(amount, props.show ? 1 : 0, 90, 15).start();
  });
  return (
    <LiquidGlass
      scene={props.scene}
      class={`items-center justify-center ${props.class ?? ""}`}
      origin={[0.5, 0.5]}
      a={[0, 0, between(amount, 95, 110), between(amount, 27, 32)]}
      radius={[24, 0]}
      amount={amount}
    >
      <View accessibilityElementsHidden={!props.show} style={{ opacity: fade(amount, 0.4, 1) }}>
        <Text class="text-sm font-semibold text-foreground">{props.label}</Text>
      </View>
    </LiquidGlass>
  );
}
