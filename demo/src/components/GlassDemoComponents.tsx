import React, { useState } from "react";
import { Close1, Ok } from "miuix-web/icons";
import {
  BasicComponent,
  GlassBottomSheet,
  GlassCard,
  GlassDialog,
  GlassDialogButton,
  GlassIconButton,
  GlassSegmentedTabRow,
  GlassTextField,
  IconButton,
  SymbolIcon,
  type GlassMaterialVariant,
} from "miuix-web";
import { HorizontalPager } from "./HorizontalPager";

/** 1:1 with `GlassDemoDefaults.kt` */
export const GLASS_MATERIAL_NAMES = [
  "Component default",
  "Pured Thin Glass Light",
  "Pured Thin Glass Dark",
  "Popup View Glass Light",
  "Popup View Glass Dark",
  "Action Bar Mask Light",
  "Action Bar Mask Dark",
] as const;

export const GLASS_MATERIAL_VARIANTS: (GlassMaterialVariant | undefined)[] = [
  undefined,
  "PuredThinGlassLight",
  "PuredThinGlassDark",
  "PopupViewGlassLight",
  "PopupViewGlassDark",
  "ActionBarMaskLight",
  "ActionBarMaskDark",
];

export const GLASS_STROKE_NAMES = ["None", "Small", "Middle", "Big"] as const;

/** 1:1 with `GlassDialogDemo.kt` */
export function GlassDialogDemo({
  show,
  onDismissRequest,
  cornerRadius,
  material,
  stroke,
  alpha,
}: {
  show: boolean;
  onDismissRequest: () => void;
  cornerRadius?: number;
  material?: GlassMaterialVariant;
  stroke?: string | null;
  alpha?: number;
}) {
  const [dialogText, setDialogText] = useState("");
  const [showNestedDialog, setShowNestedDialog] = useState(false);

  return (
    <GlassDialog
      show={show}
      title="Glass Dialog"
      summary="Blurred background with the dialog's own three-layer material."
      cornerRadius={cornerRadius}
      material={material}
      stroke={stroke}
      alpha={alpha}
      onDismissRequest={onDismissRequest}
    >
      <div className="space-y-3">
        <GlassTextField
          value={dialogText}
          onValueChange={setDialogText}
          label="Input something..."
          useLabelAsPlaceholder
          className="w-full"
        />
        <GlassDialogButton
          onClick={() => setShowNestedDialog(true)}
          className="w-full"
        >
          Show Another Dialog
        </GlassDialogButton>
        <div className="flex gap-3">
          <GlassDialogButton onClick={onDismissRequest} className="flex-1">
            Cancel
          </GlassDialogButton>
          <GlassDialogButton
            onClick={onDismissRequest}
            role="Primary"
            className="flex-1"
          >
            Confirm
          </GlassDialogButton>
        </div>
      </div>

      <GlassDialog
        show={showNestedDialog}
        title="Another Glass Dialog"
        summary="Stacked over the first dialog."
        cornerRadius={cornerRadius}
        material={material}
        stroke={stroke}
        alpha={alpha}
        onDismissRequest={() => setShowNestedDialog(false)}
      >
        <GlassDialogButton
          onClick={() => setShowNestedDialog(false)}
          role="Primary"
          className="w-full"
        >
          Close
        </GlassDialogButton>
      </GlassDialog>
    </GlassDialog>
  );
}

/** 1:1 with `GlassBottomSheetDemo.kt` */
export function GlassBottomSheetDemo({
  show,
  onDismissRequest,
  cornerRadius,
  material,
  stroke,
  alpha,
}: {
  show: boolean;
  onDismissRequest: () => void;
  cornerRadius?: number;
  material?: GlassMaterialVariant;
  stroke?: string | null;
  alpha?: number;
}) {
  const [selectedTab, setSelectedTab] = useState(0);
  const [featuredScroll, setFeaturedScroll] = useState(0);
  const [shortcutsScroll, setShortcutsScroll] = useState(0);

  const activeScroll = selectedTab === 0 ? featuredScroll : shortcutsScroll;
  const isScrolled = activeScroll > 0;

  return (
    <GlassBottomSheet
      show={show}
      title="Glass BottomSheet"
      progressiveBlur
      scrollOffset={activeScroll}
      insideMargin={{ width: 0, height: 0 }}
      cornerRadius={cornerRadius}
      material={material}
      stroke={stroke}
      alpha={alpha}
      onDismissRequest={onDismissRequest}
      startAction={
        <div className="pl-3">
          <GlassIconButton
            onClick={onDismissRequest}
            material={material}
            stroke={stroke}
            surfaceAlpha={alpha}
            aria-label="Close"
          >
            <SymbolIcon symbol={Close1} size={24} />
          </GlassIconButton>
        </div>
      }
      endAction={
        <div className="pr-3">
          <GlassIconButton
            onClick={onDismissRequest}
            material={material}
            stroke={stroke}
            surfaceAlpha={alpha}
            aria-label="Confirm"
          >
            <SymbolIcon symbol={Ok} size={24} />
          </GlassIconButton>
        </div>
      }
      headerBottomContent={
        <div className="px-3 pb-3">
          <GlassSegmentedTabRow
            tabs={["Featured", "Shortcuts"]}
            selectedIndex={selectedTab}
            onSelect={setSelectedTab}
            surfaceAlpha={isScrolled ? 1 : 0}
            trackColor="color-mix(in srgb, var(--miuix-on-surface) 6%, transparent)"
            material={material}
            stroke={stroke}
            alpha={alpha}
          />
        </div>
      }
    >
      {(innerPaddingTop) => (
        <HorizontalPager
          pageIndex={selectedTab}
          onPageChange={setSelectedTab}
          className="relative w-full min-h-0 flex-1 overflow-hidden"
          pages={[
            <div
              key="featured"
              onScroll={(e) => setFeaturedScroll(e.currentTarget.scrollTop)}
              style={{ paddingTop: innerPaddingTop }}
              className="h-full max-h-[calc(100dvh-env(safe-area-inset-top,0px))] overflow-y-auto px-3 pb-4 space-y-3"
            >
              <GlassCard className="w-full">
                <BasicComponent
                  title="Drag or scroll"
                  summary="Drag the handle or scroll the content to try the sheet material."
                  onClick={() => {}}
                />
              </GlassCard>
              {[0, 1, 2, 3].map((group) => (
                <GlassCard key={group} className="w-full">
                  {[0, 1, 2, 3].map((index) => (
                    <BasicComponent
                      key={index}
                      title={`Sheet item ${group * 4 + index + 1}`}
                      summary="Content stays sharp above the blurred page."
                      onClick={() => {}}
                    />
                  ))}
                </GlassCard>
              ))}
              <GlassDialogButton
                onClick={onDismissRequest}
                role="Primary"
                className="w-full"
              >
                Done
              </GlassDialogButton>
            </div>,
            <div
              key="shortcuts"
              onScroll={(e) => setShortcutsScroll(e.currentTarget.scrollTop)}
              style={{ paddingTop: innerPaddingTop }}
              className="h-full max-h-[calc(100dvh-env(safe-area-inset-top,0px))] overflow-y-auto px-3 pb-4 space-y-3"
            >
              {[0, 1, 2, 3].map((group) => (
                <GlassCard key={group} className="w-full">
                  {[0, 1, 2, 3].map((index) => (
                    <BasicComponent
                      key={index}
                      title={`Shortcut ${group * 4 + index + 1}`}
                      summary="Swipe horizontally or tap tabs to switch pages."
                      onClick={() => {}}
                    />
                  ))}
                </GlassCard>
              ))}
            </div>,
          ]}
        />
      )}
    </GlassBottomSheet>
  );
}

/** 1:1 with `GlassHalfBottomSheetDemo` in `GlassBottomSheetDemo.kt` */
export function GlassHalfBottomSheetDemo({
  show,
  onDismissRequest,
  cornerRadius,
  material,
  stroke,
  alpha,
}: {
  show: boolean;
  onDismissRequest: () => void;
  cornerRadius?: number;
  material?: GlassMaterialVariant;
  stroke?: string | null;
  alpha?: number;
}) {
  const [text, setText] = useState("");

  return (
    <GlassBottomSheet
      show={show}
      title="Half BottomSheet"
      cornerRadius={cornerRadius}
      material={material}
      stroke={stroke}
      alpha={alpha}
      onDismissRequest={onDismissRequest}
      startAction={
        <IconButton onClick={onDismissRequest} aria-label="Close">
          <SymbolIcon symbol={Close1} size={24} />
        </IconButton>
      }
      endAction={
        <IconButton onClick={onDismissRequest} aria-label="Confirm">
          <SymbolIcon symbol={Ok} size={24} />
        </IconButton>
      }
    >
      <div className="space-y-3 pb-4">
        <GlassTextField
          value={text}
          onValueChange={setText}
          label="Text field"
          useLabelAsPlaceholder
          className="w-full"
        />
        <GlassCard className="w-full">
          {[0, 1, 2, 3, 4].map((index) => (
            <BasicComponent
              key={index}
              title={`Setting ${index + 1}`}
              onClick={() => {}}
            />
          ))}
        </GlassCard>
        <GlassCard className="w-full">
          <BasicComponent
            title="More settings"
            onClick={onDismissRequest}
          />
        </GlassCard>
      </div>
    </GlassBottomSheet>
  );
}
