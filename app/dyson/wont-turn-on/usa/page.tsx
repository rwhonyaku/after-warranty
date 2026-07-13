import type { Metadata } from "next";
import {
  DysonSymptomPage,
  dysonSymptomPages,
} from "../../../../components/DysonSymptomPage";

const page = dysonSymptomPages["wont-turn-on"];

export const metadata: Metadata = {
  title: page.metadataTitle,
  description: page.metadataDescription,
  alternates: {
    canonical: "/dyson/wont-turn-on/usa",
  },
};

export default function DysonWontTurnOnPage() {
  return <DysonSymptomPage page={page} />;
}
