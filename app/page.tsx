
import HeroSearch from "./components/HeroSearch";
import SearchSection from "./components/SearchSection";
import AdvantageTabs from "./components/AdvantageTabs";
import RentalsSlider from "./components/RentalsSlider";
import Locations from "./components/Locations";
import Subscribe from "./components/Subscribe";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <main>
      <HeroSearch />
      <SearchSection />
      <AdvantageTabs />
      <RentalsSlider />
      <Locations />
      <Subscribe />
      <Contact />
    </main>
  );
}