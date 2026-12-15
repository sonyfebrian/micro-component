"use client";
import { BaseDatatable } from "./BaseDatatable.js";
import type { BaseDatatableProps } from "./datatableTypes.js";
import { FilterAccordion } from "../accordion/FilterAccordion.js";
import type { FilterAccordionProps } from "../accordion/FilterAccordion.js";

/** Props of the accordion header plus every `BaseDatatable` prop. The table is the accordion's content. */
export type AccordionDatatableProps<TData> = Omit<FilterAccordionProps, "children"> & BaseDatatableProps<TData>;

/** A `BaseDatatable` inside a `FilterAccordion`: a blue header bar that collapses the whole table. */
export function AccordionDatatable<TData>({
  title,
  titleSecondary,
  icon,
  customHeader,
  colorText,
  colorIcon,
  isClose,
  align,
  boxShadow,
  expandable,
  ...table
}: AccordionDatatableProps<TData>) {
  return (
    <FilterAccordion
      title={title}
      titleSecondary={titleSecondary}
      icon={icon}
      customHeader={customHeader}
      colorText={colorText}
      colorIcon={colorIcon}
      isClose={isClose}
      align={align}
      boxShadow={boxShadow}
      expandable={expandable}
    >
      <BaseDatatable {...table} />
    </FilterAccordion>
  );
}
AccordionDatatable.displayName = "AccordionDatatable";
