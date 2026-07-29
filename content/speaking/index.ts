export type SpeakingItem = {
  title: string;
  eventOrPublication: string;
  format: "podcast" | "talk" | "panel" | "workshop" | "lecture";
  date?: string;
  location?: string;
  premise: string;
  image?: { src: string; alt: string };
  recordingHref?: string;
  slidesHref?: string;
  eventHref?: string;
};

// Kept empty until a real speaking engagement exists. Add entries using
// the SpeakingItem shape above once there's something real to show.
export const speaking: SpeakingItem[] = [];
