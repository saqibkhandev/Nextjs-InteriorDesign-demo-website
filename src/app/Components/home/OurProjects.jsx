import Link from "next/link";
import styles from "@/app/Modules/OurProjects.module.css";

export default function OurProjects() {
  return (
    <div className={`${styles.container} container py-5`}>
      <div className="text-center mb-5">
        <p className="fs-3">Our Projects</p>
        <h2 className="fw-bold">Explore Our Recent Projects & Designs</h2>
      </div>

      <div className="row g-4">
        <div className="col-md-6">
          <img
            src="https://www.realestate.com.au/news-image/w_1920,h_1200/v1657696293/news-lifestyle-content-assets/wp-content/production/HOLD9998_Cobden-St_IN12_Double-Height-Penthouse-Void.jpg?_i=AA"
            className="img-fluid w-100 rounded"
            alt="Luxe Urban Apartment"
          />
          <div className="pt-3">
            <h3 className="fw-semibold">Luxe Urban Apartment</h3>
            <p className="text-muted">Modern Interior Design</p>
          </div>
        </div>

        <div className="col-md-6">
          <img
            src="https://images.adsttc.com/media/images/5a16/8aa1/b22e/388f/e900/00cf/large_jpg/2.jpg?1511426716"
            className="img-fluid w-100 rounded"
            alt="Seaside Villa Renovation"
          />
          <div className="pt-3">
            <h3 className="fw-semibold">Seaside Villa Renovation</h3>
            <p className="text-muted">Architectural Planning</p>
          </div>
        </div>

        <div className="col-md-6">
          <img
            src="https://onekindesign.com/wp-content/uploads/2021/05/Tahoe-Ski-Cabin-Retreat-Studio-Bergtraun-Architects-01-1-Kindesign-1.jpg"
            className="img-fluid w-100 rounded"
            alt="Mountain Cabin Retreat"
          />
          <div className="pt-3">
            <h3 className="fw-semibold">Mountain Cabin Retreat</h3>
            <p className="text-muted">Interior & Exterior Design</p>
          </div>
        </div>

        <div className="col-md-6">
          <img
            src="https://cdn-klmof.nitrocdn.com/qwEKzfZlawVbivmwyMhZsSeDSDXrDIQn/assets/images/optimized/rev-c3c7455/designbuild.villas/wp-content/uploads/2024/10/67649-1.jpg"
            className="img-fluid w-100 rounded"
            alt="Eco-Friendly Home"
          />
          <div className="pt-3">
            <h3 className="fw-semibold">Eco-Friendly Home</h3>
            <p className="text-muted">Sustainable Interior Design</p>
          </div>
        </div>

        <div className="col-md-6">
          <img
            src="https://www.daftardecor.com/_next/image?url=https%3A%2F%2Fcargaison-brands.stream.prepr.io%2Fw_1200%2F703bu5fq5myw-capitolis-offices-tel-aviv-1-1200x800-compact-1.jpg&w=3840&q=75"
            className="img-fluid w-100 rounded"
            alt="Corporate Office Space"
          />
          <div className="pt-3">
            <h3 className="fw-semibold">Corporate Office Space</h3>
            <p className="text-muted">Commercial Interior Design</p>
          </div>
        </div>

        <div className="col-md-6">
          <img
            src="https://images.dwell.com/photos-6133487957277564928/6491456201491996672-large/inserting-a-mix-of-texture-raw-materials-and-functional-elements-shed-architecture-and-design-was-able-to-artfully-marry-the-new-additions-with-the-original-industrial-construction-in-capitol-hill-loft-by-using-a-palette-of-concrete-brick-stainless-steel-.jpg"
            className="img-fluid w-100 rounded"
            alt="Contemporary Loft Studio"
          />
          <div className="pt-3">
            <h3 className="fw-semibold">Contemporary Loft Studio</h3>
            <p className="text-muted">Modern Exterior Design</p>
          </div>
        </div>

        <div className="col-md-6">
          <img
            src="https://www.realestate.com.au/news-image/w_1920,h_1200/v1657696293/news-lifestyle-content-assets/wp-content/production/HOLD9998_Cobden-St_IN12_Double-Height-Penthouse-Void.jpg?_i=AA"
            className="img-fluid w-100 rounded"
            alt="Luxury Penthouse Interior"
          />
          <div className="pt-3">
            <h3 className="fw-semibold">Luxury Penthouse Interior</h3>
            <p className="text-muted">High-End Interior Design</p>
          </div>
        </div>

        <div className="col-md-6">
          <img
            src="https://onekindesign.com/wp-content/uploads/2020/09/Luxury-Modern-Hillside-Home-SAOTA-01-1-Kindesign.jpg"
            className="img-fluid w-100 rounded"
            alt="Luxury Skyline Residence"
          />
          <div className="pt-3">
            <h3 className="fw-semibold">Luxury Skyline Residence</h3>
            <p className="text-muted">Modern Architectural Concept</p>
          </div>
        </div>
      </div>

      <div className="text-center mt-5 d-flex justify-content-center align-items-center">
        <Link href="#" className={`${styles.button} btn btn-success rounded-pill px-4`}>
          View All Projects
        </Link>
      </div>
    </div>
  );
}
