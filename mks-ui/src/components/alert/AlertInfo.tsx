"use client";

import { Alert, AlertTitle } from "@mui/material";
import type { ReactNode } from "react";
import type { AlertProps } from "@mui/material";
import { composeSx } from "../button/buttonStyles.js";
import { InfoIcon } from "./icons.js";

export interface AlertInfoProps extends Omit<AlertProps, "color" | "severity" | "title"> {
  /** Optional title displayed above the alert body. */
  title?: ReactNode;
  /** Background color. Defaults to the MKS information color. */
  color?: string;
}

/** Informational MUI Alert with MKS color and radius. */
export function AlertInfo({ title, color, icon, sx, children, ...rest }: AlertInfoProps) {
  return (
    <Alert
      {...rest}
      severity="info"
      icon={icon ?? <InfoIcon color="#00529C" />}
      sx={composeSx({ backgroundColor: color ?? "#EAF5FF", borderRadius: "8px" }, sx)}
    >
      {title ? <AlertTitle>{title}</AlertTitle> : null}
      {children}
    </Alert>
  );
}

AlertInfo.displayName = "AlertInfo";
