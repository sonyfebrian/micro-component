"use client";
import { Box } from "@mui/material";
import { keyframes } from "@mui/material/styles";
import type { SxProps, Theme } from "@mui/material";
import { composeSx } from "../button/buttonStyles.js";

const shimmer = keyframes`
  0% { background-position: -134px 0; }
  100% { background-position: calc(134px + 100%) 0; }
`;

export interface LoaderSkeletonProps {
  sx?: SxProps<Theme>;
}

/** Grey shimmering placeholder bar, at least 134 x 23px, for content that is still loading. */
export function LoaderSkeleton({ sx }: LoaderSkeletonProps) {
  return (
    <Box
      aria-hidden="true"
      sx={composeSx(
        {
          display: "flex",
          minWidth: "134px",
          height: "calc(100% - 12px)",
          minHeight: "23px",
          overflow: "hidden",
          margin: "auto 0px",
          justifyContent: "center",
          borderRadius: "4px",
          position: "relative",
          top: "-2px",
          opacity: 0.4,
          backgroundImage: "linear-gradient(90deg, lightgray, darkgray, lightgray)",
          backgroundSize: "200px 100%",
          animation: `${shimmer} 1.5s ease-in-out infinite`,
        },
        sx,
      )}
    />
  );
}
LoaderSkeleton.displayName = "LoaderSkeleton";
