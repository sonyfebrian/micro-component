"use client";

import { FormControlLabel, Switch } from "@mui/material";
import type { ReactNode } from "react";
import type { SwitchProps, Theme } from "@mui/material";
import { composeSx } from "../button/buttonStyles.js";

const baseSwitchSx = (theme: Theme) => ({
  width: 28,
  height: 16,
  padding: 0,
  display: "flex",
  "&:active": {
    "& .MuiSwitch-thumb": { width: 15 },
    "& .MuiSwitch-switchBase.Mui-checked": { transform: "translateX(9px)" },
  },
  "& .MuiSwitch-switchBase": {
    padding: "2px",
    "&.Mui-checked": {
      transform: "translateX(12px)",
      color: "#fff",
      "& + .MuiSwitch-track": {
        opacity: 1,
        backgroundColor: theme.palette.mode === "dark" ? "#177ddc" : "#00529C",
      },
    },
  },
  "& .MuiSwitch-thumb": {
    boxShadow: "0 2px 4px 0 rgb(0 35 11 / 20%)",
    width: 12,
    height: 12,
    borderRadius: "6px",
    transition: theme.transitions.create(["width"], { duration: 200 }),
  },
  "& .MuiSwitch-track": {
    borderRadius: "8px",
    opacity: 1,
    backgroundColor: theme.palette.mode === "dark" ? "rgba(255,255,255,.35)" : "rgba(0,0,0,.25)",
    boxSizing: "border-box",
  },
});

export interface SwitchDefaultProps extends SwitchProps {
  /** Optional label rendered beside the switch. */
  label?: ReactNode;
  /** Legacy alias for the initial uncontrolled value. */
  status?: boolean;
  /** Legacy alias for `disabled`. */
  isDisabled?: boolean;
}

/** Compact MUI Switch with MKS styling. Supports MUI controlled and uncontrolled props. */
export function SwitchDefault({
  label,
  status,
  isDisabled,
  disabled,
  defaultChecked,
  sx,
  ...rest
}: SwitchDefaultProps) {
  const control = (
    <Switch
      {...rest}
      disabled={disabled ?? isDisabled}
      defaultChecked={defaultChecked ?? status}
      sx={composeSx(baseSwitchSx, sx)}
    />
  );

  if (label === undefined || label === null) return control;

  return <FormControlLabel control={control} label={label} />;
}

SwitchDefault.displayName = "SwitchDefault";
