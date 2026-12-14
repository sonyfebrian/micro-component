import { Typography, useTheme } from "@mui/material";
import { mksBrandColors } from "../../index.js";
import type { MksBrandColorName } from "../../index.js";
import { FoundationTheme } from "./FoundationTheme.js";
import { Swatch, SwatchGrid } from "./Swatch.js";

const BRAND_GROUPS: Record<string, MksBrandColorName[]> = {
  Blue: ["briBlue", "briLightBlue", "briHighlightBlue", "briTypingBlue", "briMainBlue", "briDarkBlue", "briBlackBlue"],
  Orange: ["briOrange", "briDarkOrange"],
  Neutral: ["briBlack", "briGrayForm", "briGray1", "briGray2", "briPageBG", "briGray3", "briGray4", "briWhite"],
  Status: ["briRed", "briLightRed", "briYellow", "briLightYellow", "briGreen", "briLightGreen"],
};

function brandGroups(): [string, MksBrandColorName[]][] {
  const grouped = new Set(Object.values(BRAND_GROUPS).flat());
  const rest = (Object.keys(mksBrandColors) as MksBrandColorName[]).filter((name) => !grouped.has(name));
  return [...Object.entries(BRAND_GROUPS), ...(rest.length > 0 ? [["Other", rest] as [string, MksBrandColorName[]]] : [])];
}

/** Brand colors, the nine theme palette colors and the neutral scale. */
export function BrandColors() {
  return (
    <FoundationTheme>
      {brandGroups().map(([group, names]) => (
        <section key={group}>
          <Typography variant="h6" sx={{ mt: 3 }}>{group}</Typography>
          <SwatchGrid>
            {names.map((name) => (
              <Swatch key={name} name={name} color={mksBrandColors[name]} token={`bg-${name}`} />
            ))}
          </SwatchGrid>
        </section>
      ))}
    </FoundationTheme>
  );
}

const PALETTE_KEYS = ["primary", "secondary", "success", "info", "error", "warning"] as const;

function PaletteSwatches() {
  const theme = useTheme();
  return (
    <>
      {PALETTE_KEYS.map((key) => (
        <section key={key}>
          <Typography variant="h6" sx={{ mt: 3, textTransform: "capitalize" }}>{key}</Typography>
          <SwatchGrid>
            {(["main", "light", "dark"] as const).map((tone) => (
              <Swatch key={tone} name={`${key}.${tone}`} color={theme.palette[key][tone]} token={`theme.palette.${key}.${tone}`} />
            ))}
          </SwatchGrid>
        </section>
      ))}
      <Typography variant="h6" sx={{ mt: 3 }}>Grey</Typography>
      <SwatchGrid>
        {([100, 200, 300, 400, 500, 600] as const).map((step) => (
          <Swatch key={step} name={`grey.${step}`} color={theme.palette.grey[step]} token={`theme.palette.grey[${step}]`} />
        ))}
      </SwatchGrid>
      <Typography variant="h6" sx={{ mt: 3 }}>Text and lines</Typography>
      <SwatchGrid>
        <Swatch name="text.primary" color={theme.palette.text.primary} token="theme.palette.text.primary" />
        <Swatch name="text.secondary" color={theme.palette.text.secondary} token="theme.palette.text.secondary" />
        <Swatch name="divider" color={theme.palette.divider} token="theme.palette.divider" />
        <Swatch name="action.hover" color={theme.palette.action.hover} token="theme.palette.action.hover" />
      </SwatchGrid>
    </>
  );
}

/** Colors the MUI theme exposes, read from createMksTheme(). */
export function ThemePalette() {
  return (
    <FoundationTheme>
      <PaletteSwatches />
    </FoundationTheme>
  );
}
