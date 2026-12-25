import React from "react";
import {
  Card,
  HorizontalDivider,
  type MiuixTextVariant,
  SmallTitle,
  Text,
} from "miuix-web";

interface TextStyleEntry {
  name: MiuixTextVariant;
  description: string;
}

const SAMPLE_TEXT_CN = "天地玄黄 宇宙洪荒";
const SAMPLE_TEXT_EN = "The Quick Brown Fox Jumps";
const SAMPLE_TEXT_NUM = "0123456789 !@#$%&";

const STYLE_ENTRIES: TextStyleEntry[] = [
  { name: "title1", description: "32sp" },
  { name: "title2", description: "24sp" },
  { name: "title3", description: "20sp" },
  { name: "title4", description: "18sp" },
  { name: "headline1", description: "17sp" },
  { name: "headline2", description: "16sp" },
  { name: "subtitle", description: "14sp / Bold" },
  { name: "main", description: "17sp" },
  { name: "paragraph", description: "17sp / lineHeight 1.2em" },
  { name: "body1", description: "16sp" },
  { name: "body2", description: "14sp" },
  { name: "button", description: "17sp" },
  { name: "footnote1", description: "13sp" },
  { name: "footnote2", description: "11sp" },
];

function TextStyleSection({
  title,
  entries,
}: {
  title: string;
  entries: TextStyleEntry[];
}) {
  return (
    <div className="mb-3">
      <SmallTitle text={title} />
      <Card className="mx-3 px-4">
        {entries.map((entry, idx) => (
          <div key={`${title}-${entry.name}`}>
            {idx > 0 ? <HorizontalDivider className="my-0.5" /> : null}
            <div className="py-2.5">
              <div className="flex items-center justify-between">
                <Text
                  text={entry.name}
                  variant="footnote1"
                  color="var(--miuix-on-surface)"
                />
                <Text
                  text={entry.description}
                  variant="footnote2"
                  color="var(--miuix-on-surface-variant-summary)"
                />
              </div>
              <div className="mt-2 space-y-0.5">
                <Text
                  text={SAMPLE_TEXT_CN}
                  variant={entry.name}
                  color="var(--miuix-on-surface)"
                  className="block"
                />
                <Text
                  text={SAMPLE_TEXT_EN}
                  variant={entry.name}
                  color="var(--miuix-on-surface)"
                  className="block"
                />
                <Text
                  text={SAMPLE_TEXT_NUM}
                  variant={entry.name}
                  color="var(--miuix-on-surface-variant-summary)"
                  className="block"
                />
              </div>
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
}

export function TextStylePage() {
  return (
    <div className="pt-1 pb-3">
      <TextStyleSection title="Title Styles" entries={STYLE_ENTRIES.slice(0, 4)} />
      <TextStyleSection title="Headline Styles" entries={STYLE_ENTRIES.slice(4, 6)} />
      <TextStyleSection title="Body Styles" entries={STYLE_ENTRIES.slice(6, 12)} />
      <TextStyleSection title="Footnote Styles" entries={STYLE_ENTRIES.slice(12, 14)} />
      <TextStyleSection title="All Styles Overview" entries={STYLE_ENTRIES} />
    </div>
  );
}
