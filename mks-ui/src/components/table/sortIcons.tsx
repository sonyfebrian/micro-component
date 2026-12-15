import { SvgIcon } from "@mui/material";
import type { SvgIconProps } from "@mui/material";
import type { ReactElement } from "react";

// Same path data as the Phosphor "regular" caret icons that mks_webapp's DataTable used
// (@phosphor-icons/react), inlined so the package does not need that library.
function phosphor(path: string) {
  return function PhosphorIcon(props: SvgIconProps): ReactElement {
    return (
      <SvgIcon viewBox="0 0 256 256" {...props}>
        <path d={path} />
      </SvgIcon>
    );
  };
}

export const CaretUpIcon = /* @__PURE__ */ phosphor("M213.66,165.66a8,8,0,0,1-11.32,0L128,91.31,53.66,165.66a8,8,0,0,1-11.32-11.32l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,213.66,165.66Z");
export const CaretDownIcon = /* @__PURE__ */ phosphor("M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z");
export const CaretUpDownIcon = /* @__PURE__ */ phosphor("M181.66,170.34a8,8,0,0,1,0,11.32l-48,48a8,8,0,0,1-11.32,0l-48-48a8,8,0,0,1,11.32-11.32L128,212.69l42.34-42.35A8,8,0,0,1,181.66,170.34Zm-96-84.68L128,43.31l42.34,42.35a8,8,0,0,0,11.32-11.32l-48-48a8,8,0,0,0-11.32,0l-48,48A8,8,0,0,0,85.66,85.66Z");
