import clsx from "clsx";
import React from "react";

export interface ButtonProps {
  // todo: variants
}

export function Button({
  children,
  className,
  ...props
}: React.ComponentProps<"button"> & ButtonProps) {
  return (
    <button className={clsx("pf-button", { className })} {...props}>
      {children}
    </button>
  );
}
