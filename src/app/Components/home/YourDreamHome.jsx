import Link from "next/link";
import styles from "@/app/Modules/YourDreamHome.module.css";

export default function YourDreamHome() {
  return (
    <section className={`${styles.container} container-fluid py-5`}>
      <div className="container">
        <div className="row align-items-center text-center text-md-start">
          
          {/* Left Column - Heading */}
          <div className="col-md-6 mb-4 mb-md-0">
            <h2 className="fw-bold text-white display-6">
              Make Your Dream Home a Reality Today!
            </h2>
          </div>

          {/* Right Column - Text + Buttons */}
          <div className="col-md-6">
            <p className="text-white mb-4 fs-5">
              Our team works closely with you to bring your vision to life.
              Share your ideas, preferences, and watch your dream home take shape.
            </p>
            <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center justify-content-md-start">
              <Link
                href="#"
                className={`${styles.button} btn btn-success rounded-pill px-4 py-2 fw-semibold`}
              >
                Schedule a Consultation
              </Link>
              <Link
                href="tel:03378212876"
                className="btn btn-outline-light rounded-pill px-4 py-2 fw-semibold"
              >
                Call Us: 0337 8212876
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
