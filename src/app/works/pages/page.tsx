import Navbar from "@/app/Components/home/navbar";
import Hero from "../pages/hero";
import OurProjects from "@/app/Components/home/OurProjects";
import YourDreamHome from "@/app/Components/home/YourDreamHome";
import FAQs from "@/app/Components/home/FAQs";
import Footer from "@/app/Components/footer/footer";

export default function Home() {
  return (
    <div>
      <Navbar />
     <Hero />
     <OurProjects />
     <YourDreamHome />
     <FAQs />
     <Footer />
    </div>
  );
}
