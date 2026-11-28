import Hero from "@/components/home/Hero";
import Anatomie from "@/components/home/Anatomie";
import { Categories, CtaFinal, GalerieAuthentiques, Marquee, Nouveautes, Pourquoi, Selection, TikTokBloc } from "@/components/home/Sections";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Categories />
      <Anatomie />
      <Selection />
      <Nouveautes />
      <Pourquoi />
      <GalerieAuthentiques />
      <TikTokBloc />
      <CtaFinal />
    </>
  );
}
