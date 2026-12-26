import { Text, View, windowSize, type JSX } from "nsh";
import { Sheet as Base } from "nsh/base";
import { glass } from "../material/glass";
import { IconButton } from "./Button";

const close =
  '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.75" stroke-linecap="round"><path d="m6 6 12 12M18 6 6 18"/></svg>';

export interface SheetProps {
  open: boolean;
  title: string;
  onClose: () => void;
  /** The name of the close button. Default: "Close". */
  closeLabel?: string;
  testID?: string;
  children?: JSX.Element;
}

/** A bottom sheet on phones, a floating side panel on wide windows. */
export function Sheet(props: SheetProps) {
  const wide = () => windowSize().width >= 768;
  return (
    <Base
      open={props.open}
      onOpenChange={(e) => (e.open ? undefined : props.onClose())}
      side={wide() ? "right" : "bottom"}
      closeOnSwipe
      backdropClass="bg-black/40"
      popupClass={wide() ? "m-2.5 w-[400px] p-5" : "mx-2 mb-2 p-5 pb-[calc(env(safe-area-inset-bottom)+12px)]"}
      popupStyle={glass("sheet", 34)}
    >
      <View testID={props.testID} class="gap-5">
        <View class="flex-row items-center justify-between">
          <Text role="header" class="text-xl font-semibold text-foreground">{props.title}</Text>
          <IconButton icon={close} variant="ghost" label={props.closeLabel ?? "Close"} onPress={() => props.onClose()} />
        </View>
        {props.children}
      </View>
    </Base>
  );
}
