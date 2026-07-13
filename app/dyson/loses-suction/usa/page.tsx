import type { Metadata } from "next";
import {
  DysonSymptomPage,
  dysonSymptomPages,
} from "../../../../components/DysonSymptomPage";

const page = dysonSymptomPages["loses-suction"];

export const metadata: Metadata = {
  title: page.metadataTitle,
  description: page.metadataDescription,
  alternates: {
    canonical: "/dyson/loses-suction/usa",
  },
};

export default function DysonLosesSuctionPage() {
  return <DysonSymptomPage page={page} />;
}
