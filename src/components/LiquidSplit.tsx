import { AnimatedValue, signal, Text, View } from "nsh";
import { Button as Base } from "nsh/base";
import { focusRing } from "../internal/classes";
import { Icon, type IconSource } from "../internal/Icon";
import { between, fade, LiquidGlass, spring, type Scene } from "../internal/LiquidGlass";

export interface LiquidSplitProps extends Scene {
  label: string;
  /** The label while the pill is split. */
  splitLabel: string;
  /** Shown in the second drop. */
  icon: IconSource;
}

/** One pill that splits into two drops, and merges again. */
export function LiquidSplit(props: LiquidSplitProps) {
  const split = signal(false);
  const s = new AnimatedValue(0);
  const toggle = () => {
    split.set(!split());
    spring(s, split() ? 1 : 0, 150, 17).start();
  };
  // The neck exists only while the drops travel. At rest they keep clean edges.
  const blend = s.interpolate({ inputRange: [0, 0.15, 0.7, 1], outputRange: [0, 34, 34, 0] });
  return (
    <LiquidGlass
      scene={props.scene}
      class={`items-center justify-center ${props.class ?? ""}`}
      origin={[0.5, 0.5]}
      a={[between(s, 0, -36), 0, between(s, 82, 74), 28]}
      b={[between(s, 54, 82), 0, 28, 28]}
      radius={[28, 28]}
      blend={blend}
    >
      <Base onPress={toggle} class={`h-14 w-55 items-center justify-center rounded-full ${focusRing}`}>
        <View style={{ transform: [{ translateX: between(s, 0, -36) }] }}>
          <Text class="text-sm font-semibold text-foreground">{split() ? props.splitLabel : props.label}</Text>
        </View>
        <View class="absolute top-[18px] right-[18px]" style={{ opacity: fade(s, 0.5, 1) }}>
          <Icon svg={props.icon} />
        </View>
      </Base>
    </LiquidGlass>
  );
}
