import type { Metadata } from "next";
import {
  DysonSymptomPage,
  dysonSymptomPages,
} from "../../../../components/DysonSymptomPage";

const page = dysonSymptomPages["keeps-pulsing"];

export const metadata: Metadata = {
  title: page.metadataTitle,
  description: page.metadataDescription,
  alternates: {
    canonical: "/dyson/keeps-pulsing/usa",
  },
};

export default function DysonKeepsPulsingPage() {
  return <DysonSymptomPage page={page} />;
}
