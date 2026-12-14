"use client";

import { Alert, AlertTitle } from "@mui/material";
import type { ReactNode } from "react";
import type { AlertProps } from "@mui/material";
import { composeSx } from "../button/buttonStyles.js";
import { InfoIcon } from "./icons.js";

export interface AlertWarningProps extends Omit<AlertProps, "color" | "severity" | "title"> {
  /** Optional title displayed above the alert body. */
  title?: ReactNode;
  /** Background color. Defaults to the MKS warning color. */
  color?: string;
}

/** Warning-styled MUI Alert. Severity stays `info` to preserve the source behavior. */
export function AlertWarning({ title, color, icon, sx, children, ...rest }: AlertWarningProps) {
  return (
    <Alert
      {...rest}
      severity="info"
      icon={icon ?? <InfoIcon color="#F2C94C" />}
      sx={composeSx({ backgroundColor: color ?? "#FDF2D0", borderRadius: "8px" }, sx)}
    >
      {title ? <AlertTitle>{title}</AlertTitle> : null}
      {children}
    </Alert>
  );
}

AlertWarning.displayName = "AlertWarning";
