"use client";

import { Checkbox } from "@mui/material";
import type { CheckboxProps } from "@mui/material";
import { CheckboxBorderIcon, CheckboxCheckedIcon } from "./icons.js";

/** MUI Checkbox with the MKS rounded checked and unchecked icons. */
export function CheckboxDefault({ icon, checkedIcon, ...rest }: CheckboxProps) {
  return <Checkbox {...rest} icon={icon ?? <CheckboxBorderIcon />} checkedIcon={checkedIcon ?? <CheckboxCheckedIcon />} />;
}

CheckboxDefault.displayName = "CheckboxDefault";
