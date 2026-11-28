import type { Metadata } from "next";
import { PranayamClientPage } from "./PranayamClientPage";

export const metadata: Metadata = {
  title: "Pranayam (പ്രണയം) | Malayalam Romantic Stories & Audio App",
  description:
    "Read and listen to original Malayalam romantic stories — first loves, slow burns, heartbreaks and second chances. Free offline reading, weekly chapters, and gentle audio narration.",
  keywords: [
    "Pranayam App",
    "Malayalam Romantic Stories",
    "പ്രണയം",
    "Malayalam Love Stories",
    "Malayalam Story App",
    "Malayalam Audio Narration",
    "Malayalam Short Stories",
    "Kerala Love Stories",
    "Romance Stories Malayalam",
    "Pranayam Stories",
  ],
  openGraph: {
    title: "Pranayam (പ്രണയം) | Malayalam Romantic Stories",
    description:
      "Fall in love, one chapter at a time. Original Malayalam romance — read offline or listen at night.",
    type: "website",
    locale: "ml_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pranayam (പ്രണയം) | Malayalam Romance Stories App",
    description:
      "First loves, slow burns and second chances — original Malayalam romantic stories, free to read and listen.",
  },
};

export default function PranayamPage() {
  return <PranayamClientPage />;
}
