import React from "react";
import { Back, ChevronBackward } from "miuix-web/icons";
import {
  ArrowPreference,
  Card,
  GlassTopAppBar,
  GlassIconButton,
  IconButton,
  Scaffold,
  SymbolIcon,
  TopAppBar,
} from "miuix-web";

interface LicenseLibrary {
  name: string;
  version: string;
  license: string;
  website: string;
}

const LIBRARIES: LicenseLibrary[] = [
  {
    name: "Miuix",
    version: "0.9.5-rc02",
    license: "Apache-2.0",
    website: "https://github.com/compose-miuix-ui/miuix",
  },
  {
    name: "React",
    version: "19.x",
    license: "MIT",
    website: "https://react.dev",
  },
  {
    name: "Tailwind CSS",
    version: "4.x",
    license: "MIT",
    website: "https://tailwindcss.com",
  },
  {
    name: "TypeScript",
    version: "5.x",
    license: "Apache-2.0",
    website: "https://www.typescriptlang.org",
  },
  {
    name: "Vite",
    version: "6.x",
    license: "MIT",
    website: "https://vite.dev",
  },
  {
    name: "material-color-utilities",
    version: "0.3.0",
    license: "Apache-2.0",
    website: "https://github.com/material-foundation/material-color-utilities",
  },
];

export interface LicensePageProps {
  onBack: () => void;
  useGlassTopBar?: boolean;
  expandable?: boolean;
  centerObstructionStart?: number;
  enableBlur?: boolean;
}

export function LicensePage({ onBack, expandable, centerObstructionStart, useGlassTopBar = false, enableBlur = true }: LicensePageProps) {
  const navIcon = useGlassTopBar ? (
    <GlassIconButton onClick={onBack} aria-label="Back">
      <SymbolIcon symbol={ChevronBackward} size={28} />
    </GlassIconButton>
  ) : (
    <IconButton onClick={onBack} aria-label="Back">
      <SymbolIcon symbol={Back} size={24} />
    </IconButton>
  );

  const topBar = useGlassTopBar ? (
    <GlassTopAppBar title="Third Party Licenses" expandable={expandable} centerObstructionStart={centerObstructionStart} navigationIcon={navIcon} progressiveBlur={enableBlur} />
  ) : (
    <TopAppBar title="Third Party Licenses" expandable={expandable} centerObstructionStart={centerObstructionStart} navigationIcon={navIcon} />
  );

  return (
    <Scaffold enableMouseDrag scrollMode="container" topBar={topBar}>
      <div className="mx-auto max-w-4xl pb-3">
        {LIBRARIES.map((lib) => (
          <Card key={lib.name} className="mx-3 mt-3">
            <ArrowPreference
              title={lib.name}
              summary={`${lib.version}, ${lib.license}`}
              href={lib.website}
            />
          </Card>
        ))}
      </div>
    </Scaffold>
  );
}
