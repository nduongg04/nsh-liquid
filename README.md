# nsh-liquid

Liquid glass components for [Native Shell (NSH)](https://nsh.dev) apps, in pure TSX.

<img src="assets/ios-light.png" width="260" alt="The example app on iOS in light appearance"> <img src="assets/ios-dark.png" width="260" alt="The example app on iOS in dark appearance">

- **Native where it exists.** iOS 26+ and macOS 26+ draw the glass themselves. Other platforms get a blur, or an opaque surface where no blur exists.
- **Glass that changes shape.** Shaders let a button grow into a menu, and a pill split in two.
- **No setup.** It works with NSH's default theme, in light and dark. It needs no Rust.

## Install

Requires NSH 0.11 or later.

```sh
nsh add github:nduongg04/nsh-liquid
```

## Quick start

```tsx
import { mount, signal, Text, View } from "nsh";
import { Button, Card, Segmented } from "nsh-liquid";

const periods = [
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
];

function App() {
  const period = signal("week");
  return (
    <View class="flex-1 gap-4 bg-background p-6">
      <Segmented floating label="Period" options={periods} value={period()} onChange={(v) => period.set(v)} />
      <Card class="gap-3">
        <Text class="text-foreground">{`Showing the ${period()}`}</Text>
        <Button label="Save" />
      </Card>
    </View>
  );
}

mount(() => <App />);
```

Glass needs something behind it. On a flat background it looks like a plain panel.

## Components

Every component is controlled: pass the value, and write back what `onChange` reports.

| Component | What it is | Main props |
| --- | --- | --- |
| `Button` | A pill button | `label`, `onPress`, `variant`, `size`, `icon`, `disabled` |
| `IconButton` | A round button | `icon`, `label`, `onPress`, `variant`, `size`, `disabled` |
| `Card` | A glass panel | `class`, `children` |
| `ChipRow` | A row of filters that scrolls | `options`, `value`, `onChange`, `floating`, `inset` |
| `Segmented` | One choice out of a few, with a lens you can drag | `options`, `value`, `onChange`, `label`, `floating` |
| `TabBar` | Phone navigation. The system's own bar on iOS 26+ | `items`, `value`, `onChange`, `label` |
| `Sidebar` | Desktop navigation | the same as `TabBar`, and `top`, `footer` |
| `Sheet` | A bottom sheet, or a side panel from 768 points wide | `open`, `title`, `onClose`, `closeLabel` |
| `LiquidMenu` | A round button that grows into a menu | `scene`, `icon`, `label`, `items`, `onSelect`, `closeLabel` |
| `LiquidSplit` | A pill that splits into two drops | `scene`, `label`, `splitLabel`, `icon` |
| `Materialize` | Glass that appears by starting to bend light | `scene`, `show`, `label` |

Button variants:

| Variant | Where to use it |
| --- | --- |
| `glass`, `prominent` | Directly on the page |
| `primary`, `secondary`, `ghost` | Inside a glass surface |

`floating` on `ChipRow` and `Segmented` has the same meaning: use it on the page, and leave it out inside a `Card`.

### Icons

An icon is the markup of one `<svg>`. The control sets its color.

```tsx
const plus = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.75"><path d="M12 5v14M5 12h14"/></svg>`;

<IconButton icon={plus} label="Add" />
```

### Liquid components

`LiquidMenu`, `LiquidSplit` and `Materialize` bend their own `scene`, not the page behind them. The scene must be
opaque. They need shaders, so check first:

```tsx
import { shadersAvailable, View } from "nsh";
import { LiquidMenu } from "nsh-liquid";

<If when={shadersAvailable()}>
  <LiquidMenu
    class="h-68 rounded-3xl"
    scene={<View class="absolute inset-0 bg-linear-to-br from-sky-200 to-pink-400" />}
    label="Open menu"
    icon={plus}
    items={[{ id: "food", label: "Food" }]}
    onSelect={(id) => console.log(id)}
  />
</If>
```

### Your own glass

`glass(kind, radius, tint?)` returns a style for any view. The kinds are `"bar"`, `"control"`, `"panel"` and `"sheet"`.

```tsx
import { glass } from "nsh-liquid";

<View style={glass("panel", 20)} />
<View style={glass("control", 999, "#a83d87")} />
```

Do not put glass inside glass.

## Theming

The components use NSH's standard tokens: `foreground`, `muted-foreground`, `primary`, `primary-foreground`, `border`,
`popover` and `ring`. To change the glass itself, add any of these to `light` and `dark` in your theme:

| Token | Used for | Light | Dark |
| --- | --- | --- | --- |
| `glass-wash` | The fill where the system draws no glass, and the liquid components | `#ffffff8c` | `#18181c99` |
| `glass-tint` | The tint where the system draws no glass | `#ffffff73` | `#1c1a2233` |
| `glass-tint-dense` | Sheets | `#ffffffa6` | `#17161ba6` |
| `glass-thin` | The fill under native glass on macOS | `#ffffff38` | `#1c1a221f` |

## Platforms

| Platform | Glass |
| --- | --- |
| iOS 26+, macOS 26+ | The system's own |
| Older iOS and macOS, Windows, web, Android 12+ | Blur and a translucent fill |
| Linux, Android 11 and older | Opaque |

The liquid components are drawn by a shader on every platform. Animations respect the system's reduced motion setting.

## Development

```sh
cd example
nsh run      # the example app, with hot reload
nsh check    # types
nsh test     # headless tests
```

| Path | Holds |
| --- | --- |
| `src/index.ts` | The public API. Everything else is private |
| `src/components/` | One file per component |
| `src/material/` | The glass style and its tokens |
| `src/shaders/` | The WGSL shaders |
| `src/internal/` | Parts that the components share |
| `example/` | An app that uses every component, and the tests |

To release, set the version in `nsh.json`, add it to `CHANGELOG.md`, and push a matching tag, such as `v0.1.0`.

## License

[MIT](LICENSE)
