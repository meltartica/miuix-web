import { type CSSProperties } from "react";

export interface MiuixTextStyles {
  main: CSSProperties;
  paragraph: CSSProperties;
  body1: CSSProperties;
  body2: CSSProperties;
  button: CSSProperties;
  footnote1: CSSProperties;
  footnote2: CSSProperties;
  headline1: CSSProperties;
  headline2: CSSProperties;
  subtitle: CSSProperties;
  title1: CSSProperties;
  title2: CSSProperties;
  title3: CSSProperties;
  title4: CSSProperties;
}

export function defaultTextStyles(overrides?: Partial<MiuixTextStyles>): MiuixTextStyles {
  return {
    main: { fontSize: 17, fontWeight: 400 },
    paragraph: { fontSize: 17, fontWeight: 400, lineHeight: 1.2 },
    body1: { fontSize: 16, fontWeight: 400 },
    body2: { fontSize: 14, fontWeight: 400 },
    button: { fontSize: 17, fontWeight: 400 },
    footnote1: { fontSize: 13, fontWeight: 400 },
    footnote2: { fontSize: 11, fontWeight: 400 },
    headline1: { fontSize: 17, fontWeight: 400 },
    headline2: { fontSize: 16, fontWeight: 400 },
    subtitle: { fontSize: 14, fontWeight: 700 },
    title1: { fontSize: 32, fontWeight: 400 },
    title2: { fontSize: 24, fontWeight: 400 },
    title3: { fontSize: 20, fontWeight: 400 },
    title4: { fontSize: 18, fontWeight: 400 },
    ...overrides,
  };
}
