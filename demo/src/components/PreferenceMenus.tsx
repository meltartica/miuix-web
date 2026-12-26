import React, { useState } from "react";
import { More } from "miuix-web/icons";
import {
  BasicComponent,
  Card,
  SmallTitle,
  SymbolIcon,
  type DropdownEntry,
  OverlayDropdownDialog,
  WindowDropdownDialog,
  OverlayDropdownPopup,
  WindowDropdownPopup,
  OverlayDropdownPreference,
  WindowDropdownPreference,
  OverlaySpinnerPreference,
  WindowSpinnerPreference,
  OverlayDropdownMenu,
  DropdownArrowEndAction,
  DropdownDefaults,
  WindowDropdownMenu,
  OverlayIconDropdownMenu,
  WindowIconDropdownMenu,
  OverlayIconCascadingDropdownMenu,
  WindowIconCascadingDropdownMenu,
} from "miuix-web";

const options = ["Red", "Green", "Blue", "Yellow"].map((summary, i) => ({
  text: "Option " + (i + 1),
  summary,
  icon: (
    <span
      className="inline-block size-6 rounded-[6px]"
      style={{ backgroundColor: ["#ff5b29", "#36d167", "#3482ff", "#ffb21d"][i] }}
    />
  ),
}));
const longOptions = Array.from({ length: 12 }, (_, i) => "Long ".repeat(i) + "Option " + (i + 1));
const sides = ["O", "W"] as const;
type Side = (typeof sides)[number];

function ChoiceRow({
  side,
  spinner = false,
  grouped = false,
  dialog = false,
  disabled = false,
}: {
  side: Side;
  spinner?: boolean;
  grouped?: boolean;
  dialog?: boolean;
  disabled?: boolean;
}) {
  const overlay = side === "O";
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(
    spinner && !disabled ? (dialog ? 2 : 0) + Number(!overlay) : 0,
  );
  const [indices, setIndices] = useState([0, 0, 0]);
  const title = `${disabled ? "Disabled " : grouped ? "Grouped " : ""}${spinner ? "Spinner" : "Dropdown"}Pref (${side})`;
  const status = open ? "Expanded" : "Collapsed";
  const summary = dialog ? `As Dialog (${side}) (${status})` : disabled && !spinner ? undefined : status;
  const entries = grouped
    ? [2, spinner ? 2 : 3, 4].map((length, g) => ({
        items: Array.from({ length }, (_, i) => ({
          ...(spinner ? options[g === 1 ? i + 2 : i] : { text: `Option ${"ABC"[g]}-${i + 1}` }),
          selected: indices[g] === i,
          enabled: g !== 2 || i % 2 === 0,
          onClick: () => setIndices((previous) => previous.map((v, k) => (k === g ? i : v))),
        })),
      }))
    : undefined;
  const props = {
    title,
    summary,
    entries,
    enabled: !disabled,
    onExpandedChange: setOpen,
    selectedIndex: selected,
    onSelectedIndexChange: setSelected,
  };
  if (spinner) {
    const Spinner = overlay ? OverlaySpinnerPreference : WindowSpinnerPreference;
    return (
      <Spinner
        {...props}
        mode={dialog ? "Dialog" : "Popup"}
        dialogButtonString="OK"
        items={
          disabled ? [overlay ? "Option 5" : "Option 6"] : options.map((o) => ({ ...o, title: o.text }))
        }
      />
    );
  }
  const Dropdown = overlay ? OverlayDropdownPreference : WindowDropdownPreference;
  return (
    <Dropdown
      {...props}
      items={disabled ? ["Option 1"] : overlay ? options.map((o) => o.text) : longOptions}
    />
  );
}

const sortOptions = ["Name", "Date", "Size"];
const orders = ["Ascending", "Descending"];
function PopupRow({ side, dialog }: { side: Side; dialog: boolean }) {
  const overlay = side === "O";
  const [show, setShow] = useState(false);
  const [held, setHeld] = useState(false);
  const [sort, setSort] = useState(0);
  const [order, setOrder] = useState(0);
  const withOrder = dialog && !overlay;
  const entries: DropdownEntry[] = [
    { items: sortOptions.map((text, i) => ({ text, selected: i === sort, onClick: () => setSort(i) })) },
  ];
  if (withOrder)
    entries.push({
      items: orders.map((text, i) => ({ text, selected: i === order, onClick: () => setOrder(i) })),
    });
  const Popup = overlay ? OverlayDropdownPopup : WindowDropdownPopup;
  const Dialog = overlay ? OverlayDropdownDialog : WindowDropdownDialog;
  const props = {
    show,
    entries,
    onDismissRequest: () => setShow(false),
    onDismissFinished: () => setHeld(false),
  };
  return (
    <div className="relative">
      <BasicComponent
        title={`${overlay ? "Overlay" : "Window"}Dropdown${dialog ? "Dialog" : "Popup"}`}
        summary={`${withOrder ? sortOptions[sort] + " · " + orders[order] : "Sort by " + sortOptions[sort]} · ${dialog ? "select, then Done" : "select to close"}`}
        holdDownState={held}
        endActions={<DropdownArrowEndAction />}
        onClick={() => {
          setHeld(true);
          setShow(true);
        }}
      />
      {dialog ? (
        <Dialog {...props} dropdownColors={DropdownDefaults.dropdownColors()} title={withOrder ? "Sort and order" : "Sort by"} dismissText="Done" />
      ) : (
        <Popup {...props} alignment="End" collapseOnSelection />
      )}
    </div>
  );
}

function MenuRow({ side, kind }: { side: Side; kind: "text" | "icon" | "cascading" }) {
  const [selected, setSelected] = useState("Name");
  const overlay = side === "O";
  const name = overlay ? "Overlay" : "Window";
  const option = (label: string) => ({
    label,
    selected: selected === label,
    onClick: () => setSelected(label),
  });
  const items = [option("Name"), option("Newest"), { label: "Size (disabled)", disabled: true }];
  if (kind === "text") {
    const Menu = overlay ? OverlayDropdownMenu : WindowDropdownMenu;
    return <Menu alignment="End" title={name + "DropdownMenu"} summary={"Selected: " + selected} items={items} />;
  }
  const cascade = kind === "cascading";
  const Menu = cascade
    ? overlay
      ? OverlayIconCascadingDropdownMenu
      : WindowIconCascadingDropdownMenu
    : overlay
      ? OverlayIconDropdownMenu
      : WindowIconDropdownMenu;
  const title = name + (cascade ? " Cascading Menu" : " Icon Menu");
  return (
    <BasicComponent
      title={title}
      summary={
        cascade
          ? `Icon-triggered ${name.toLowerCase()} menu with submenus`
          : "Icon-triggered menu in " + (overlay ? "an overlay" : "a separate window")
      }
      endActions={
        <Menu
          ariaLabel={"Open " + title.toLowerCase()}
          alignment="End"
          icon={<SymbolIcon symbol={More} size={24} color="var(--miuix-on-surface-variant-actions)" />}
          items={
            cascade
              ? [
                  { label: "Sort by", summary: "Open sorting options", children: items },
                  option("Favorites"),
                  { label: "Archive (disabled)", disabled: true },
                ]
              : items
          }
        />
      }
    />
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <SmallTitle text={title} />
      <Card className="mx-3 mb-3">{children}</Card>
    </>
  );
}
export function PreferenceMenus() {
  return (
    <>
      <Section title="Dropdown">
        {sides.map((side) => (
          <ChoiceRow key={side} side={side} />
        ))}
        {sides.map((side) => (
          <ChoiceRow key={side} side={side} grouped />
        ))}
        {sides.map((side) => (
          <ChoiceRow key={side} side={side} disabled />
        ))}
      </Section>
      <Section title="Spinner">
        {sides.map((side) => (
          <ChoiceRow key={side} side={side} spinner />
        ))}
        {sides.map((side) => (
          <ChoiceRow key={side} side={side} spinner dialog />
        ))}
        {sides.map((side) => (
          <ChoiceRow key={side} side={side} spinner grouped />
        ))}
        {sides.map((side) => (
          <ChoiceRow key={side} side={side} spinner grouped dialog />
        ))}
        {sides.map((side) => (
          <ChoiceRow key={side} side={side} spinner disabled />
        ))}
      </Section>
      <Section title="Text menus">
        {sides.map((side) => (
          <MenuRow key={side} side={side} kind="text" />
        ))}
      </Section>
      <Section title="Dropdown Popup">
        {sides.map((side) => (
          <PopupRow key={side} side={side} dialog={false} />
        ))}
      </Section>
      <Section title="Dropdown Dialog">
        {sides.map((side) => (
          <PopupRow key={side} side={side} dialog />
        ))}
      </Section>
      <Section title="Icon Menus">
        {sides.map((side) => (
          <MenuRow key={side} side={side} kind="icon" />
        ))}
      </Section>
      <Section title="Cascading Menus">
        {sides.map((side) => (
          <MenuRow key={side} side={side} kind="cascading" />
        ))}
      </Section>
    </>
  );
}
