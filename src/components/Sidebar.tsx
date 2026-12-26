import { shadersAvailable, Text, View, type JSX } from "nsh";
import { Tab, Tabs } from "nsh/base";
import { focusRing, hoverFill } from "../internal/classes";
import { Icon } from "../internal/Icon";
import { Lens } from "../internal/Lens";
import { glass } from "../material/glass";
import type { Destination, NavigationProps } from "./TabBar";

export interface SidebarProps extends NavigationProps {
  /** Space above the items, such as the height of a hidden title bar. Default: 12. */
  top?: number;
  footer?: JSX.Element;
}

/** Desktop: a floating glass sidebar. */
export function Sidebar(props: SidebarProps) {
  const lens = shadersAvailable();
  const tabs = () => (
    <Tabs orientation="vertical" accessibilityLabel={props.label ?? "Main"} class="gap-1" indicatorClass={lens ? undefined : "inset-x-0 rounded-xl bg-foreground/12"}>
      <Each of={props.items} key={(d: Destination) => d.value}>
        {(item) => (
          <Tab
            selected={props.value === item().value}
            onPress={() => props.onChange(item().value)}
            class={`group h-10 flex-row items-center gap-3 rounded-xl px-3 ${hoverFill} selected:hover:bg-transparent ${focusRing}`}
          >
            <Icon svg={item().icon} />
            <Text class="text-sm font-medium text-foreground">{item().label}</Text>
          </Tab>
        )}
      </Each>
    </Tabs>
  );
  return (
    <View class="m-2.5 w-56 justify-between p-3" style={{ ...glass("panel", 22), paddingTop: props.top ?? 12 }} desktop={{ windowDrag: true }}>
      {lens ? (
        <Lens
          axis="column"
          look="quiet"
          count={props.items.length}
          index={props.items.findIndex((d) => d.value === props.value)}
          onChange={(i) => props.onChange(props.items[i].value)}
          pad={[8, 6]}
          gap={4}
          radius={12}
          grow={4}
          class="-mx-1.5 -my-2 px-1.5 py-2"
        >
          {tabs()}
        </Lens>
      ) : (
        tabs()
      )}
      {props.footer}
    </View>
  );
}
