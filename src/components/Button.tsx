import { Text, token } from "nsh";
import { Button as Base } from "nsh/base";
import { fill, focusRing, hoverFill, press, pressFill, pressSmall } from "../internal/classes";
import { Icon, type IconSource } from "../internal/Icon";
import { glass } from "../material/glass";

const looks = {
  primary: "bg-primary hover:bg-primary/90 active:bg-primary/90",
  secondary: `${fill} hover:bg-foreground/13 active:bg-foreground/13`,
  ghost: `${hoverFill} ${pressFill}`,
  glass: hoverFill,
  prominent: "hover:opacity-90",
};
const inks = {
  primary: ["text-primary-foreground", "tint-primary-foreground"],
  secondary: ["text-foreground", "tint-foreground"],
  ghost: ["text-foreground", "tint-foreground"],
  glass: ["text-foreground", "tint-foreground"],
  prominent: ["text-primary-foreground", "tint-primary-foreground"],
};
const sizes = {
  sm: "h-11 px-4 gap-1.5 pointer-fine:h-8 pointer-fine:px-3.5",
  md: "h-12 px-5 gap-2 pointer-fine:h-10",
  lg: "h-14 px-6 gap-2 pointer-fine:h-12",
};

export type ButtonVariant = keyof typeof looks;

/** glass and prominent sit on the page. The others go inside a glass surface. */
const material = (variant: ButtonVariant) =>
  variant === "glass" ? glass("control", 999)
  : variant === "prominent" ? glass("control", 999, token("primary"))
  : undefined;

export type ButtonSize = keyof typeof sizes;

export interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: IconSource;
  disabled?: boolean;
  class?: string;
}

export function Button(props: ButtonProps) {
  const variant = () => props.variant ?? "primary";
  return (
    <Base
      onPress={() => props.onPress?.()}
      disabled={props.disabled}
      class={`flex-row items-center justify-center rounded-full disabled:opacity-40 ${sizes[props.size ?? "md"]} ${looks[variant()]} ${press} ${focusRing} ${props.class ?? ""}`}
      style={material(variant())}
    >
      {props.icon ? <Icon svg={props.icon} size={props.size === "sm" ? "sm" : "md"} class={inks[variant()][1]} /> : null}
      <Text
        class={`font-semibold ${props.size === "sm" ? "text-sm" : "text-base"} ${inks[variant()][0]} truncate`}
      >
        {props.label}
      </Text>
    </Base>
  );
}

const iconSizes = { md: "size-11 pointer-fine:size-9", lg: "size-16" };

export interface IconButtonProps {
  icon: IconSource;
  /** The name of the button, for screen readers. */
  label: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  size?: keyof typeof iconSizes;
  disabled?: boolean;
}

export function IconButton(props: IconButtonProps) {
  const variant = () => props.variant ?? "glass";
  return (
    <Base
      onPress={() => props.onPress?.()}
      disabled={props.disabled}
      accessibilityLabel={props.label}
      class={`items-center justify-center rounded-full disabled:opacity-40 ${iconSizes[props.size ?? "md"]} ${looks[variant()]} ${pressSmall} ${focusRing}`}
      style={material(variant())}
    >
      <Icon svg={props.icon} size={props.size === "lg" ? "lg" : "md"} class={inks[variant()][1]} />
    </Base>
  );
}
