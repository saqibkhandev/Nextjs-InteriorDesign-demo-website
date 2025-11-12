import Image from "next/image";
import styles from "./page.module.css";
import Navbar from "./Components/home/navbar";
import Hero from "./Components/home/hero";
import ArchitectureInterior from "./Components/home/WhoWeAre"
import Carousel from "./Components/home/Carousel"
import Performance from "./Components/home/Achievements"
import Reviews from "./Components/home/Testimonals"
import GetYourDreamHome from "./Components/home/Services"
import OurWorkingProcess from "./Components/home/OurApproach"
import OurProjectsAndDesigns from "./Components/home/OurProjects"
import UnlockYourDreamHome from "./Components/home/YourDreamHome"
import FAQs from "./Components/home/FAQs"
import footer from "./Components/footer/footer"
import Footer from "./Components/footer/footer";

export default function Home() {
  return (
    <div>
     <Navbar />
     <Hero />
     <ArchitectureInterior />
     <Carousel />
     <Performance />
     <Reviews />
     <GetYourDreamHome />
     <OurWorkingProcess />
     <OurProjectsAndDesigns />
     <UnlockYourDreamHome />
     <FAQs />
     <Footer />
    </div>
  );
}
