import type { Metadata } from "next";
import ShowcaseCarousel from "@/components/ShowcaseCarousel";
import Footer from "@/components/Footer";
import AOSWrapper from "@/utils/AOSWrapper";

export const metadata: Metadata = {
  title: "Showcase | Matthew McDaniel",
  description: "A closer look at Matthew McDaniel’s web development projects, interfaces, and experiments.",
};

export default function ShowcasePage() {
  return (
    <AOSWrapper>
      <div className="relative left-1/2 w-screen -translate-x-1/2 bg-[#faf7f0]">
        <div className="mx-auto max-w-[1600px] px-5 pb-8 pt-10 sm:px-8 sm:pt-14 lg:px-10">
          <h1 className="font-mono text-xs font-normal uppercase tracking-[0.12em]">Showcase / Selected work</h1>
          <ShowcaseCarousel />
          <div className="mx-auto max-w-6xl">
            <Footer />
          </div>
        </div>
      </div>
    </AOSWrapper>
  );
}
