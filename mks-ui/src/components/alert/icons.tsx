import type { ReactElement } from "react";

export function InfoIcon({ color }: { color: string }): ReactElement {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 28 28" fill="none">
      <path d="M14 0a14 14 0 1 1 0 28 14 14 0 0 1 0-28Zm0 11.55a1.4 1.4 0 0 0-1.4 1.4v7.7a1.4 1.4 0 1 0 2.8 0v-7.7a1.4 1.4 0 0 0-1.4-1.4Zm0-5.25a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5Z" fill={color} />
    </svg>
  );
}
