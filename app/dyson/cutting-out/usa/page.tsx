import type { Metadata } from "next";
import {
  DysonSymptomPage,
  dysonSymptomPages,
} from "../../../../components/DysonSymptomPage";

const page = dysonSymptomPages["cutting-out"];

export const metadata: Metadata = {
  title: page.metadataTitle,
  description: page.metadataDescription,
  alternates: {
    canonical: "/dyson/cutting-out/usa",
  },
};

export default function DysonCuttingOutPage() {
  return <DysonSymptomPage page={page} />;
}
