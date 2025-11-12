import Link from "next/link";
import styles from "@/app/Modules/Services.module.css";

export default function Services() {
  return (
    <div className={`container py-5 ${styles.container}`}>
      {/* Section heading */}
      <div className="mb-4 text-center text-md-start">
        <p className="fw-semibold mb-1">SERVICES</p>
        <h2 className="fw-bold mb-3">
          Build your dream space <br /> with expert guidance.
        </h2>
        <div className="d-flex justify-content-center justify-content-md-end">
          <Link href="#" className={`${styles.btn} btn rounded-pill px-4`}>
            Explore All Services
          </Link>
        </div>
      </div>

      {/* Services grid */}
      <div className="row text-center text-md-start">
        <div className="col-12 col-md-6 col-lg-4 mb-4">
          <img
            src="https://images.pexels.com/photos/3797991/pexels-photo-3797991.jpeg?cs=srgb&dl=pexels-houzlook-3797991.jpg&fm=jpg"
            alt="Residential Interior Design"
            className="img-fluid rounded mb-3"
          />
          <h3>Residential Interiors</h3>
          <p className="text-muted">
            Transform your home with layouts and designs that maximize comfort, style, and functionality.
          </p>
        </div>

        <div className="col-12 col-md-6 col-lg-4 mb-4">
          <img
            src="https://brabbu.com/blog/wp-content/uploads/2016/05/11-interior-design-tips-New-York-New-York-City-where-to-stay-best-hotels-hospitality-design-hotel-interior-design-5-star-hotel-boutique-hotel-scandinavian-design-SoHo-district-conscious-hospital-CP.jpg"
            alt="Hospitality Interior Design"
            className="img-fluid rounded mb-3"
          />
          <h3>Hospitality Design</h3>
          <p className="text-muted">
            Create inviting, functional, and elegant spaces for hotels, restaurants, and guest experiences.
          </p>
        </div>

        <div className="col-12 col-md-6 col-lg-4 mb-4">
          <img
            src="https://5.imimg.com/data5/SELLER/Default/2023/5/308162786/SO/WK/AL/59553675/simple-office-interior-design.jpg"
            alt="Office Interior Design"
            className="img-fluid rounded mb-3"
          />
          <h3>Office Interiors</h3>
          <p className="text-muted">
            Design productive and inspiring workspaces that enhance collaboration and efficiency.
          </p>
        </div>
      </div>
    </div>
  );
}
