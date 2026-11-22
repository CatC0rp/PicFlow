import clsx from "clsx";
import React from "react";
import { Button } from "../button/button";

export interface PinProps {
  // todo: variants
}

export function Pin({
  children,
  className,
  ...props
}: React.ComponentProps<"div"> & PinProps) {
  return (
    <div className={clsx("pf-pin", { className })} {...props}>
      <Button>Save</Button>
    </div>
  );
}

export function PinGroup({
  children,
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div className={clsx("pf-pin-group", { className })} {...props}>
      {children}
    </div>
  );
}
