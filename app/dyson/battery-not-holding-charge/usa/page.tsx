import type { Metadata } from "next";
import {
  DysonSymptomPage,
  dysonSymptomPages,
} from "../../../../components/DysonSymptomPage";

const page = dysonSymptomPages["battery-not-holding-charge"];

export const metadata: Metadata = {
  title: page.metadataTitle,
  description: page.metadataDescription,
  alternates: {
    canonical: "/dyson/battery-not-holding-charge/usa",
  },
};

export default function DysonBatteryNotHoldingChargePage() {
  return <DysonSymptomPage page={page} />;
}
