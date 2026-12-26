import { shadersAvailable, Text, View } from "nsh";
import { Tab, Tabs } from "nsh/base";
import { fill, focusRing } from "../internal/classes";
import { Lens } from "../internal/Lens";
import { glass } from "../material/glass";
import type { Option } from "./ChipRow";

export interface SegmentedProps {
  options: Option[];
  value: string;
  /** The name of the control, for screen readers. */
  label: string;
  onChange: (value: string) => void;
  /** A glass bar, for use on the page itself. */
  floating?: boolean;
}

/** One choice out of a few. The selection is a lens that can be dragged. */
export function Segmented(props: SegmentedProps) {
  const lens = shadersAvailable();
  const tabs = () => (
    <Tabs
      orientation="horizontal"
      accessibilityLabel={props.label}
      class="flex-row rounded-full p-1"
      indicatorClass={lens ? undefined : "inset-y-1 rounded-full bg-primary"}
    >
      <Each of={props.options} key={(o: Option) => o.value}>
        {(option) => (
          <Tab
            selected={props.value === option().value}
            onPress={() => props.onChange(option().value)}
            class={`group h-10 flex-1 items-center justify-center rounded-full px-4 pointer-fine:h-8 ${focusRing}`}
          >
            <Text class={`text-sm font-medium text-muted-foreground ${lens ? "" : "group-selected:text-primary-foreground"}`}>
              {option().label}
            </Text>
          </Tab>
        )}
      </Each>
    </Tabs>
  );
  return (
    <View>
      {/* Beside the lens, not around it: system glass clips its content, and the lens grows past the bar. */}
      <View
        class={`pointer-events-none absolute inset-0 rounded-full ${props.floating ? "" : fill}`}
        style={props.floating ? glass("bar", 999) : undefined}
      />
      {lens ? (
        <Lens
          axis="row"
          look="solid"
          count={props.options.length}
          index={props.options.findIndex((o) => o.value === props.value)}
          onChange={(i) => props.onChange(props.options[i].value)}
          pad={[4, 4]}
          radius={999}
          grow={7}
        >
          {tabs()}
        </Lens>
      ) : (
        tabs()
      )}
    </View>
  );
}
