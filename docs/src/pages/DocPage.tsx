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

  const breadcrumbs: Array<{ text: string; onClick?: () => void }> = [
    { text: "Miuix", onClick: () => onNavigate("#/") },
  ];
  if (isGuide) {
    breadcrumbs.push({ text: "Guide", onClick: () => onNavigate("#/guide/getting-started") });
    breadcrumbs.push({ text: doc.title });
  } else if (doc.route === "components") {
    breadcrumbs.push({ text: "Components" });
  } else {
    breadcrumbs.push({ text: "Components", onClick: () => onNavigate("#/components") });
    const category = doc.route.startsWith("components/basic")
      ? { label: "Basic Components", route: "components/basic" }
      : doc.route.startsWith("components/extended")
        ? { label: "Extended Components", route: "components/extended" }
        : doc.route.startsWith("components/glass")
          ? { label: "Glass Components", route: "components/glass" }
          : null;
    if (category) {
      if (doc.route === category.route) {
        breadcrumbs.push({ text: category.label });
      } else {
        breadcrumbs.push({
          text: category.label,
          onClick: () => onNavigate(`#/${category.route}`),
        });
        breadcrumbs.push({ text: doc.title });
      }
    } else {
      breadcrumbs.push({ text: doc.title });
    }
  }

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
