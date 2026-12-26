import { Animated, AnimatedValue, signal, Text, View } from "nsh";
import { Button as Base } from "nsh/base";
import { focusRing, pressFill } from "../internal/classes";
import { Icon, type IconSource } from "../internal/Icon";
import { between, fade, LiquidGlass, spring, type Scene } from "../internal/LiquidGlass";

export interface LiquidMenuItem {
  id: string;
  label: string;
  icon?: IconSource;
}

export interface LiquidMenuProps extends Scene {
  /** The name of the round button, for screen readers. */
  label: string;
  /** The name of the area that closes the menu. Default: "Close menu". */
  closeLabel?: string;
  icon: IconSource;
  items: LiquidMenuItem[];
  onSelect: (id: string) => void;
}

const EDGE = 20;
const BUTTON = 56;
const PANEL = 196;
const ROW = 48;

/** A round button in the corner that grows into its menu, and shrinks back. */
export function LiquidMenu(props: LiquidMenuProps) {
  const open = signal(false);
  const mounted = signal(false);
  const ready = signal(false);
  const across = new AnimatedValue(0);
  const up = new AnimatedValue(0);
  const height = props.items.length * ROW + 16;

  const toggle = (next: boolean) => {
    open.set(next);
    ready.set(false);
    if (next) {
      mounted.set(true);
      // The last item lands under the finger, so a quick second tap must not choose it.
      setTimeout(() => ready.set(open()), 250);
    }
    // Height leads on the way out and width on the way back, so the drop stretches.
    Animated.parallel([
      next ? spring(up, 1, 260, 21) : spring(up, 0, 300, 30),
      next ? spring(across, 1, 190, 19) : spring(across, 0, 380, 32),
    ]).start(({ finished }) => {
      if (finished && !open()) mounted.set(false);
    });
  };

  return (
    <LiquidGlass
      scene={props.scene}
      class={props.class}
      origin={[1, 1]}
      a={[
        between(across, -EDGE - BUTTON / 2, -EDGE - PANEL / 2),
        between(up, -EDGE - BUTTON / 2, -EDGE - height / 2),
        between(across, BUTTON / 2, PANEL / 2),
        between(up, BUTTON / 2, height / 2),
      ]}
      radius={[28, 0]}
    >
      <If when={mounted()}>
        <Base
          accessibilityLabel={props.closeLabel ?? "Close menu"}
          focusable={false}
          disabled={!ready()}
          onPress={() => toggle(false)}
          class="absolute inset-0"
        />
      </If>
      <View class="absolute" style={{ right: EDGE, bottom: EDGE, opacity: fade(up, 0, 0.4, 1, 0) }}>
        <Base
          accessibilityLabel={props.label}
          disabled={open()}
          onPress={() => toggle(true)}
          class={`size-14 items-center justify-center rounded-full ${focusRing}`}
        >
          <Icon svg={props.icon} size="lg" />
        </Base>
      </View>
      <If when={mounted()}>
        <View class="absolute p-2" style={{ right: EDGE, bottom: EDGE, width: PANEL, opacity: fade(across, 0.9, 1) }}>
          <Each of={props.items} key={(i: LiquidMenuItem) => i.id}>
            {(item) => (
              <Base
                disabled={!ready()}
                onPress={() => {
                  toggle(false);
                  props.onSelect(item().id);
                }}
                class={`h-12 flex-row items-center gap-3 rounded-[20px] px-3.5 ${pressFill} ${focusRing}`}
              >
                {item().icon ? <Icon svg={item().icon!} /> : null}
                <Text class="text-base font-medium text-foreground">{item().label}</Text>
              </Base>
            )}
          </Each>
        </View>
      </If>
    </LiquidGlass>
  );
}
