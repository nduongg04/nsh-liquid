import { Scroll, Text, token } from "nsh";
import { Button as Base } from "nsh/base";
import { fill, focusRing, hoverFill, pressSmall } from "../internal/classes";
import { glass } from "../material/glass";

const chipFill = `${fill} hover:bg-foreground/13 selected:bg-primary selected:hover:bg-primary/90`;
const chipGlass = `${hoverFill} selected:hover:bg-transparent selected:hover:opacity-90`;

export interface Option {
  value: string;
  label: string;
}

export interface ChipRowProps {
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  /** Scrolls edge to edge inside a page with `px-5`. */
  inset?: boolean;
  /** Glass chips, for use on the page itself. */
  floating?: boolean;
}

/** One filter out of a row that scrolls on narrow screens. */
export function ChipRow(props: ChipRowProps) {
  return (
    <Scroll horizontal scrollbar={false} class={`${props.inset ? "-mx-5" : ""} ${props.floating ? "-my-5" : ""}`} contentClass={`flex-row gap-2 ${props.inset ? "px-5" : ""} ${props.floating ? "py-5" : ""}`}>
      <Each of={props.options} key={(o: Option) => o.value}>
        {(option) => (
          <Base
            selected={props.value === option().value}
            onPress={() => props.onChange(option().value)}
            class={`group h-11 justify-center rounded-full px-5 pointer-fine:h-9 pointer-fine:px-4 ${props.floating ? chipGlass : chipFill} ${pressSmall} ${focusRing}`}
            style={props.floating ? glass("control", 999, props.value === option().value ? token("primary") : undefined) : undefined}
          >
            <Text class="text-sm font-medium text-foreground group-selected:text-primary-foreground">
              {option().label}
            </Text>
          </Base>
        )}
      </Each>
    </Scroll>
  );
}
