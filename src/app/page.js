import Beware from "./Components/Beware";
import HeroSection from "./Components/Hero";
import Marquee from "./Components/Marquee";
import Monsters from "./Components/Monsters";

export default function Home() {
  return (
    <>
      <HeroSection />
      <Beware />
      <Marquee />
      <Monsters />
    </>
  );
}
