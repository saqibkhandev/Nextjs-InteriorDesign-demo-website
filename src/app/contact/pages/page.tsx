import Navbar from "@/app/Components/home/navbar";
import Hero from "@/app/contact/pages/hero";
import Form from "@/app/contact/pages/form";
import YourDreamHome from "@/app/Components/home/YourDreamHome";
import Footer from "@/app/Components/footer/footer";


export default function Home() {
  return (
    <div>
      <Navbar />
     <Hero />
     <Form />
     <YourDreamHome />
     <Footer />
    </div>
  );
}
