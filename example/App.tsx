import { mount, Scroll, shadersAvailable, signal, Text, View, windowSize } from "nsh";
import {
  Button, Card, ChipRow, glass, IconButton, LiquidMenu, LiquidSplit, Materialize, Segmented, Sheet, Sidebar, TabBar,
} from "nsh-liquid";
import { check, home, plus, search } from "./icons";

const pages = [
  { value: "home", label: "Home", icon: home },
  { value: "search", label: "Search", icon: search },
];
const periods = ["Week", "Month", "Year"].map((label) => ({ value: label.toLowerCase(), label }));

/** Shapes and text with clear edges, for the glass to bend. */
function Scenery() {
  return (
    <View class="absolute inset-0 overflow-hidden" accessibilityElementsHidden>
      <View class="absolute inset-0 bg-linear-to-br from-sky-200 via-pink-400 to-amber-300" />
      <View class="absolute -top-10 -left-8 size-36 rounded-full bg-orange-500" />
      <View class="absolute -right-6 -bottom-10 size-44 rounded-full bg-emerald-400" />
      <View class="absolute inset-x-5 top-4 gap-1">
        <Each of={["Liquid", "glass", "bends", "what", "is", "behind"]}>
          {(line) => <Text class="text-xl font-semibold text-black">{line()}</Text>}
        </Each>
      </View>
    </View>
  );
}

function Gallery() {
  const page = signal("home");
  const period = signal("week");
  const open = signal(false);
  const shown = signal(true);
  const picked = signal("nothing");
  const wide = () => windowSize().width >= 768;
  const nav = () => ({ items: pages, value: page(), onChange: (v: string) => page.set(v) });

  return (
    <View class="flex-1 bg-background">
      <View class="pointer-events-none absolute inset-0 overflow-hidden">
        <View class="absolute -top-24 -left-28 size-100 rounded-full bg-linear-to-br from-pink-300 to-indigo-300 dark:from-pink-900 dark:to-indigo-900" />
        <View class="absolute -right-32 -bottom-20 size-100 rounded-full bg-linear-to-bl from-sky-300 to-indigo-300 dark:from-sky-900 dark:to-indigo-900" />
      </View>
      <View class="min-h-0 flex-1 flex-row">
        <If when={wide()}>
          <Sidebar {...nav()} top={52} />
        </If>
        <Scroll
          class="min-w-0 flex-1"
          contentClass="gap-5 px-5 pt-[calc(env(safe-area-inset-top)+16px)] pb-[calc(env(safe-area-inset-bottom)+112px)]"
        >
          <Text class="text-3xl font-semibold text-foreground">{page() === "home" ? "Home" : "Search"}</Text>
          <Segmented floating label="Period" options={periods} value={period()} onChange={(v) => period.set(v)} />
          <ChipRow floating inset options={periods} value={period()} onChange={(v) => period.set(v)} />
          <Card class="gap-3">
            <Text class="text-base text-foreground">{`Showing the ${period()}`}</Text>
            <View class="flex-row flex-wrap gap-2">
              <Button label="Primary" icon={check} />
              <Button label="Secondary" variant="secondary" />
              <Button label="Ghost" variant="ghost" />
            </View>
            <Segmented label="Period on a card" options={periods} value={period()} onChange={(v) => period.set(v)} />
          </Card>
          <View class="flex-row flex-wrap items-center gap-3">
            <Button label="Open sheet" variant="prominent" onPress={() => open.set(true)} />
            <Button label="Glass" variant="glass" />
            <IconButton icon={search} label="Find" />
          </View>
          <View testID="custom" class="items-center px-5 py-4" style={glass("panel", 20)}>
            <Text class="text-sm font-medium text-foreground">Your own view, with glass()</Text>
          </View>
          <If when={shadersAvailable()}>
            <LiquidMenu
              class="h-68 rounded-3xl"
              scene={<Scenery />}
              label="Open menu"
              icon={plus}
              items={pages.map((p) => ({ id: p.value, label: `Go to ${p.label}`, icon: p.icon }))}
              onSelect={(id) => picked.set(id)}
            />
            <Text class="text-sm text-muted-foreground">{`Chosen: ${picked()}`}</Text>
            <LiquidSplit class="h-36 rounded-3xl" scene={<Scenery />} label="Split" splitLabel="Merge" icon={check} />
            <Materialize class="h-36 rounded-3xl" scene={<Scenery />} show={shown()} label="Saved" />
            <Button variant="secondary" label={shown() ? "Hide glass" : "Show glass"} onPress={() => shown.set(!shown())} />
          </If>
        </Scroll>
      </View>
      <If when={!wide()}>
        <View class="absolute inset-x-0 bottom-0 items-center pb-[calc(env(safe-area-inset-bottom)+4px)]">
          <TabBar {...nav()} />
        </View>
      </If>
      <Sheet open={open()} title="A glass sheet" onClose={() => open.set(false)}>
        <Text class="text-base text-foreground">A bottom sheet on phones, a side panel on wide windows.</Text>
      </Sheet>
    </View>
  );
}

mount(() => <Gallery />);
