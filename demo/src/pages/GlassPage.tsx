import React, { useState } from "react";
import {
  BlurSurface,
  Card,
  EdgeStrokeBox,
  GlassBottomSheet,
  GlassButton,
  GlassCard,
  GlassDialog,
  GlassDropdownPopup,
  GlassDropdownPreference,
  GlassFloatingActionButton,
  GlassFloatingToolbar,
  GlassIconButton,
  GlassMaterials,
  GlassPopup,
  GlassSearchOverlay,
  GlassSecondaryPopup,
  GlassSurface,
  GlassTabRow,
  GlassTextField,
  GlassTransformPopup,
  MiuixIcons,
  ProgressiveBlur,
  SmallTitle,
  SquircleSurface,
  SymbolIcon,
  Text,
} from "miuix-web";

export function GlassPage({ onBack }: { onBack?: () => void }) {
  const [tabIdx, setTabIdx] = useState(0);
  const [textVal, setTextVal] = useState("");
  const [dropdownIdx, setDropdownIdx] = useState(0);
  const [showDialog, setShowDialog] = useState(false);
  const [showSheet, setShowSheet] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [showSecondaryPopup, setShowSecondaryPopup] = useState(false);
  const [showTransformPopup, setShowTransformPopup] = useState(false);
  const [showDropdownPopup, setShowDropdownPopup] = useState(false);
  const [showSearchOverlay, setShowSearchOverlay] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="pt-1 pb-6 space-y-3">
      {onBack ? (
        <div className="mx-3 flex items-center gap-2">
          <GlassIconButton onClick={onBack} aria-label="Back">
            <SymbolIcon symbol={MiuixIcons.ChevronBackward} size={28} />
          </GlassIconButton>
          <Text text="Glass & Blur Showcase" variant="title3" fontWeight={600} />
        </div>
      ) : null}

      <SmallTitle text="GlassSurface & GlassCard" />
      <div className="mx-3 relative overflow-hidden rounded-[20px] p-4 bg-gradient-to-br from-[#3482FF]/35 via-[#8B7DFF]/30 to-[#34C759]/30">
        <GlassSurface material={GlassMaterials.Regular} className="p-4 rounded-[16px] mb-3">
          <Text text="GlassSurface (Regular)" variant="headline2" fontWeight={600} />
          <Text
            text="Translucent backdrop-filter surface with specular edge highlight."
            variant="body2"
            color="var(--miuix-on-surface-variant-summary)"
            className="mt-1 block"
          />
        </GlassSurface>
        <GlassCard className="p-4">
          <Text text="GlassCard" variant="headline2" fontWeight={600} />
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <GlassButton onClick={() => setShowDialog(true)}>GlassDialog</GlassButton>
            <GlassButton onClick={() => setShowSheet(true)}>GlassBottomSheet</GlassButton>
            <GlassIconButton onClick={() => setShowSearchOverlay(true)} aria-label="Search">
              <SymbolIcon symbol={MiuixIcons.Search} size={28} />
            </GlassIconButton>
            <GlassFloatingActionButton onClick={() => setShowPopup((v) => !v)}>
              <SymbolIcon symbol={MiuixIcons.Add} size={22} />
            </GlassFloatingActionButton>
          </div>
        </GlassCard>
      </div>

      <SmallTitle text="GlassTabRow, GlassTextField & GlassFloatingToolbar" />
      <Card className="mx-3 p-4 space-y-3">
        <GlassTabRow
          tabs={["Clear", "Thin", "Regular", "Thick"]}
          selectedTabIndex={tabIdx}
          onTabSelected={setTabIdx}
        />
        <GlassTextField
          value={textVal}
          onValueChange={setTextVal}
          placeholder="GlassTextField input..."
        />
        <div className="flex justify-center pt-1">
          <GlassFloatingToolbar>
            <GlassIconButton onClick={() => setShowPopup(true)} aria-label="Popup">
              <SymbolIcon symbol={MiuixIcons.More} size={28} />
            </GlassIconButton>
            <GlassIconButton onClick={() => setShowSecondaryPopup(true)} aria-label="Secondary">
              <SymbolIcon symbol={MiuixIcons.Tune} size={28} />
            </GlassIconButton>
            <GlassIconButton onClick={() => setShowTransformPopup(true)} aria-label="Transform">
              <SymbolIcon symbol={MiuixIcons.Share} size={28} />
            </GlassIconButton>
            <GlassIconButton onClick={() => setShowDropdownPopup(true)} aria-label="Dropdown">
              <SymbolIcon symbol={MiuixIcons.ArrowDown} size={28} />
            </GlassIconButton>
          </GlassFloatingToolbar>
        </div>
      </Card>

      <SmallTitle text="GlassDropdownPreference & Popups" />
      <Card className="mx-3">
        <GlassDropdownPreference
          title="GlassDropdownPreference"
          items={["Low Light", "Regular", "Dark"]}
          selectedIndex={dropdownIdx}
          onSelectedIndexChange={setDropdownIdx}
        />
      </Card>

      <div className="mx-3 relative flex flex-wrap gap-2">
        <div className="relative">
          <GlassButton onClick={() => setShowPopup((v) => !v)}>GlassPopup</GlassButton>
          <GlassPopup show={showPopup} onDismissRequest={() => setShowPopup(false)}>
            <div className="p-3 min-w-[160px]">
              <Text text="GlassPopup Content" variant="body2" />
            </div>
          </GlassPopup>
        </div>
        <div className="relative">
          <GlassButton onClick={() => setShowSecondaryPopup((v) => !v)}>GlassSecondaryPopup</GlassButton>
          <GlassSecondaryPopup show={showSecondaryPopup} onDismissRequest={() => setShowSecondaryPopup(false)}>
            <div className="p-3 min-w-[160px]">
              <Text text="GlassSecondaryPopup" variant="body2" />
            </div>
          </GlassSecondaryPopup>
        </div>
        <div className="relative">
          <GlassButton onClick={() => setShowTransformPopup((v) => !v)}>GlassTransformPopup</GlassButton>
          <GlassTransformPopup show={showTransformPopup} onDismissRequest={() => setShowTransformPopup(false)}>
            <div className="p-3 min-w-[160px]">
              <Text text="GlassTransformPopup" variant="body2" />
            </div>
          </GlassTransformPopup>
        </div>
        <div className="relative">
          <GlassButton onClick={() => setShowDropdownPopup((v) => !v)}>GlassDropdownPopup</GlassButton>
          <GlassDropdownPopup
            show={showDropdownPopup}
            items={["Item A", "Item B", "Item C"]}
            selectedIndex={dropdownIdx}
            onSelectedIndexChange={(i) => {
              setDropdownIdx(i);
              setShowDropdownPopup(false);
            }}
            onDismissRequest={() => setShowDropdownPopup(false)}
          />
        </div>
      </div>

      <SmallTitle text="BlurSurface, ProgressiveBlur, EdgeStrokeBox & Squircle" />
      <Card className="mx-3 p-4 space-y-3">
        <div className="relative h-20 overflow-hidden rounded-[14px] bg-gradient-to-r from-[#3482FF] to-[#AF52DE] p-3 flex items-center justify-between">
          <BlurSurface blurRadius={12} className="rounded-[10px] px-3 py-1.5">
            <Text text="BlurSurface (12px)" variant="body2" color="#FFFFFF" />
          </BlurSurface>
          <ProgressiveBlur direction="topToBottom" blurRadius={14} className="w-36 h-12 rounded-[10px] flex items-center justify-center">
            <Text text="ProgressiveBlur" variant="footnote1" color="#FFFFFF" />
          </ProgressiveBlur>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <EdgeStrokeBox className="rounded-[14px] p-3 bg-[var(--miuix-surface-container-high)]">
            <Text text="EdgeStrokeBox" variant="body2" fontWeight={500} />
          </EdgeStrokeBox>
          <SquircleSurface
            cornerRadius={16}
            color="var(--miuix-primary-container)"
            className="p-3 flex items-center justify-center"
          >
            <Text text="SquircleSurface" variant="body2" color="var(--miuix-on-primary-container)" />
          </SquircleSurface>
        </div>
      </Card>

      <GlassDialog
        show={showDialog}
        title="GlassDialog"
        summary="Refractive dialog surface"
        onDismissRequest={() => setShowDialog(false)}
        dismissText="Cancel"
        confirmText="OK"
      >
        <Text text="This is a GlassDialog instance." variant="body2" />
      </GlassDialog>

      <GlassBottomSheet
        show={showSheet}
        title="GlassBottomSheet"
        onDismissRequest={() => setShowSheet(false)}
      >
        <div className="p-4">
          <Text text="GlassBottomSheet content." variant="body2" />
        </div>
      </GlassBottomSheet>

      <GlassSearchOverlay
        show={showSearchOverlay}
        query={searchQuery}
        onQueryChange={setSearchQuery}
        onDismissRequest={() => setShowSearchOverlay(false)}
        placeholder="Search in GlassSearchOverlay..."
      >
        <div className="p-4">
          <Text
            text={searchQuery ? `Results for "${searchQuery}"` : "Type to search..."}
            variant="body2"
            color="var(--miuix-on-surface-variant-summary)"
          />
        </div>
      </GlassSearchOverlay>
    </div>
  );
}
