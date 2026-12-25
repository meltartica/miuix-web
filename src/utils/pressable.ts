export type PressFeedbackType = "None" | "Sink" | "Tilt";

export const PressFeedbackType = {
  None: "None" as const,
  Sink: "Sink" as const,
  Tilt: "Tilt" as const,
};

export type PagerInterceptionMode = "CrossAxis" | "Native";

export const PagerInterceptionMode = {
  CrossAxis: "CrossAxis" as const,
  Native: "Native" as const,
};
