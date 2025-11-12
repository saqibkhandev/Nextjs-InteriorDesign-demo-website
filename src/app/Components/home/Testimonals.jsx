import styles from "@/app/Modules/Testimonals.module.css";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function Testimonals() {
  return (
    <section className={`${styles.reviews} container-fluid`}>
      <div className="container py-5">
        <div className="row align-items-stretch g-0">
          
          {/* Left column */}
          <div className="col-12 col-md-6 d-flex flex-column justify-content-center position-relative p-4 p-md-5">
            <h6 className="text-uppercase mb-2 fw-semibold">Testimonials</h6>
            <h1 className="fw-bold mb-4 mb-md-5 display-6">What Our Clients Say</h1>

            <div id="reviewsCarousel" className="carousel slide" data-bs-ride="carousel">
              <div className="carousel-inner">

                <div className={`carousel-item active ${styles.carouselItem}`}>
                  <p className="lead mb-3 mb-md-4">
                    “Working with Haven Studio was a wonderful experience. 
                    Their design sense and attention to detail brought my dream home to life.”
                  </p>
                  <h5 className="fw-semibold mb-0">Emma Richardson</h5>
                  <p>Homeowner</p>
                </div>

                <div className={`carousel-item ${styles.carouselItem}`}>
                  <p className="lead mb-3 mb-md-4">
                    “They transformed our office into a modern, functional, and inspiring workspace. 
                    The results exceeded our expectations.”
                  </p>
                  <h5 className="fw-semibold mb-0">Jonathan Carter</h5>
                  <p>Business Owner</p>
                </div>

                <div className={`carousel-item ${styles.carouselItem}`}>
                  <p className="lead mb-3 mb-md-4">
                    “Professional, creative, and reliable — their team handled everything seamlessly 
                    from concept to completion.”
                  </p>
                  <h5 className="fw-semibold mb-0">Sophia Patel</h5>
                  <p>Interior Designer</p>
                </div>
              </div>

              <div className="d-flex mt-3">
                <button
                  className="btn p-0 me-3"
                  type="button"
                  data-bs-target="#reviewsCarousel"
                  data-bs-slide="prev"
                  aria-label="Previous"
                >
                  <ArrowLeft size={22} className="text-white" />
                </button>
                <button
                  className="btn p-0"
                  type="button"
                  data-bs-target="#reviewsCarousel"
                  data-bs-slide="next"
                  aria-label="Next"
                >
                  <ArrowRight size={22} className="text-white" />
                </button>
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="col-12 col-md-6 p-0">
            <img
              src="https://media.houseandgarden.co.uk/photos/68933205f078771e2eb18c55/master/w_1600%2Cc_limit/Shot-04-055_RT_LR.jpg"
              alt="Client Testimonials"
              className="img-fluid w-100 h-100 object-fit-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
