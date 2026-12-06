import { setRequestLocale } from "next-intl/server";

import CtaBand from "@/components/CtaBand";
import Hero from "@/components/home/Hero";
import {
  FaqPreviewSection,
  ProcessSection,
  PropertiesSection,
  TrustSection,
  WhySection,
} from "@/components/home/HomeSections";
import HomeInquirySection from "@/components/HomeInquirySection";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <TrustSection />
      <ProcessSection />
      <WhySection />
      <PropertiesSection />
      <HomeInquirySection />
      <FaqPreviewSection />
      <CtaBand />
    </>
  );
}
