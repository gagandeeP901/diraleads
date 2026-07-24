
import Herosection from "./components/Herosection";
import Aboutsection from "./components/Aboutsection";
import Soyousection from "./components/Soyousection";
import Entersection from "./components/Entersection";
import Advantages from "./components/Advantages";
import Property from "./components/Property";
import Promise from "./components/Promise";
import Featuressection from "./components/Featuressection";

export default function OwnersPage() {
  return (
    <main>
      <Herosection />
      <Aboutsection />
      <Soyousection />
      <Entersection />
      <Advantages />
      <Property />
      <Promise />
      <Featuressection />
    </main>
  );
}