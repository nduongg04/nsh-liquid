import { platform, shadersAvailable, Text, View } from "nsh";
import { Tab, Tabs } from "nsh/base";
import { Icon as SystemIcon, TabBar as SystemTabBar } from "nsh/mobile";
import { focusRing } from "../internal/classes";
import { Icon, type IconSource } from "../internal/Icon";
import { Lens } from "../internal/Lens";
import { appleGlass, glass } from "../material/glass";

export interface Destination {
  value: string;
  label: string;
  icon: IconSource;
}

export interface NavigationProps {
  items: Destination[];
  value: string;
  onChange: (value: string) => void;
  /** The name of the navigation, for screen readers. Default: "Main". */
  label?: string;
}

/** Only the system bar has Apple's lens: it lifts, stretches, bends the icons and follows a finger. */
const systemBar = platform.os === "ios" && appleGlass;

/** Phone: a floating glass bar. */
export function TabBar(props: NavigationProps) {
  return systemBar ? <LensBar {...props} /> : <PillBar {...props} />;
}

// UITabBar keeps 21 points clear at the sides and below its 62 point glass. The margins take them back.
function LensBar(props: NavigationProps) {
  return (
    <SystemTabBar
      class="-mx-[21px] -mb-[21px] h-[83px] w-75"
      items={props.items.map((d) => ({ title: d.label, icon: <SystemIcon svg={d.icon} /> }))}
      selectedIndex={props.items.findIndex((d) => d.value === props.value)}
      onChange={(e) => props.onChange(props.items[e.index].value)}
    />
  );
}

function PillBar(props: NavigationProps) {
  const lens = shadersAvailable();
  const tabs = () => (
    <Tabs orientation="horizontal" accessibilityLabel={props.label ?? "Main"} class="flex-row p-1" indicatorClass={lens ? undefined : "inset-y-1 rounded-full bg-foreground/12"}>
      <Each of={props.items} key={(d: Destination) => d.value}>
        {(item) => (
          <Tab
            selected={props.value === item().value}
            onPress={() => props.onChange(item().value)}
            class={`group h-14 w-20 items-center justify-center gap-0.5 rounded-full ${focusRing}`}
          >
            <Icon svg={item().icon} class="tint-foreground" />
            <Text class="text-xs font-medium text-foreground group-selected:font-semibold">{item().label}</Text>
          </Tab>
        )}
      </Each>
    </Tabs>
  );
  return (
    <View>
      {/* Beside the lens, not around it: the glass clips its content, and the lens grows past the bar. */}
      <View class="pointer-events-none absolute inset-0" style={glass("bar", 32)} />
      {lens ? (
        <Lens
          axis="row"
          look="quiet"
          count={props.items.length}
          index={props.items.findIndex((d) => d.value === props.value)}
          onChange={(i) => props.onChange(props.items[i].value)}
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
