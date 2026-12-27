import React from "react";
import { ArrowPreference, BreadcrumbBar, Card, SmallTitle } from "miuix-web";
import { MarkdownRenderer } from "../components/MarkdownRenderer";
import {
  ALL_DOCS,
  COMPONENTS_SIDEBAR,
  GUIDE_SIDEBAR,
  type GeneratedDoc,
} from "../data/generatedDocs";

export function DocPage({
  doc,
  onNavigate,
  onToast,
}: {
  doc: GeneratedDoc;
  onNavigate: (hash: string) => void;
  onToast: (msg: string) => void;
}) {
  const isGuide = doc.route.startsWith("guide/");
  const isGlass = doc.route.startsWith("components/glass");
  const sidebar = isGuide ? GUIDE_SIDEBAR : COMPONENTS_SIDEBAR;
  const flatItems = sidebar.flatMap((g) => g.items);
  const idx = flatItems.findIndex((i) => i.route === doc.route);
  const prev = idx > 0 ? flatItems[idx - 1] : undefined;
  const next = idx >= 0 && idx < flatItems.length - 1 ? flatItems[idx + 1] : undefined;

  const breadcrumbs = [{ text: "Miuix", onClick: () => onNavigate("#/") }];
  if (isGuide) {
    breadcrumbs.push({ text: "Guide", onClick: () => onNavigate("#/guide/getting-started") });
  } else {
    breadcrumbs.push({ text: "Components", onClick: () => onNavigate("#/components") });
  }
  breadcrumbs.push({ text: doc.title, onClick: () => {} });

  const prevDoc = prev ? ALL_DOCS[prev.route] : undefined;
  const nextDoc = next ? ALL_DOCS[next.route] : undefined;

  return (
    <div className="space-y-4 pb-12">
      <BreadcrumbBar items={breadcrumbs} />

      <MarkdownRenderer
        markdown={doc.markdown}
        route={doc.route}
        isGlassPage={isGlass}
        onNavigate={onNavigate}
        onToast={onToast}
      />

      {prevDoc || nextDoc ? (
        <section className="pt-4">
          <SmallTitle text="Continue Reading" />
          <Card>
            {prevDoc ? (
              <ArrowPreference
                title={`Previous: ${prevDoc.title}`}
                onClick={() => onNavigate(`#/${prevDoc.route}`)}
              />
            ) : null}
            {nextDoc ? (
              <ArrowPreference
                title={`Next: ${nextDoc.title}`}
                onClick={() => onNavigate(`#/${nextDoc.route}`)}
              />
            ) : null}
          </Card>
        </section>
      ) : null}
    </div>
  );
}
