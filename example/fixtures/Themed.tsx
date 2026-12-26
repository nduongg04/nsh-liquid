import { mount, setTheme, View } from "nsh";
import { glass } from "nsh-liquid";

setTheme({ cssVars: { light: { "glass-wash": "#ff000080" }, dark: { "glass-wash": "#00ff0080" } } });

mount(() => <View testID="surface" class="size-20" style={glass("panel", 20)} />);
