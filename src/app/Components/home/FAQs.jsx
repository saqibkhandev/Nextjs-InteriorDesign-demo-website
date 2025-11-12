import Link from "next/link";
import styles from "@/app/Modules/FAQs.module.css";

export default function FAQs() {
  return (
    <section className={`${styles.container} container py-5`}>
      <div className="row align-items-start gy-4">
        
        {/* Left Column — Heading + Button */}
        <div className="col-12 col-md-4 text-center text-md-start">
          <p className="fw-semibold text-success mb-2 fs-5">FAQs</p>
          <h2 className="fw-bold mb-4 lh-base">
            Have Questions? <br className="d-none d-md-block" />
            We’ve Got Answers.
          </h2>
          <Link
            href="#"
            className={`${styles.button} btn btn-success rounded-pill px-4 py-2 fw-semibold`}
          >
            See All FAQs
          </Link>
        </div>

        {/* Right Column — FAQ Accordion */}
        <div className="col-12 col-md-8">
          <div className="accordion" id="faqAccordion">
            
            {[
              {
                id: 1,
                question: "What services do you offer?",
                answer:
                  "We specialize in residential and commercial architecture, interior design, space planning, and project management tailored to your vision.",
              },
              {
                id: 2,
                question: "How long does a project typically take?",
                answer:
                  "Project timelines vary depending on scope and complexity. We provide a detailed schedule during the initial consultation to ensure transparency.",
              },
              {
                id: 3,
                question: "Do you provide 3D renderings?",
                answer:
                  "Yes, we create realistic 3D visualizations of your spaces to help you see the final design before construction begins.",
              },
              {
                id: 4,
                question: "Can you work within my budget?",
                answer:
                  "Absolutely! We tailor designs and material selections to fit your budget without compromising style or quality.",
              },
              {
                id: 5,
                question: "Do you handle permits and approvals?",
                answer:
                  "Yes, we manage all necessary permits and approvals to ensure a smooth construction process from start to finish.",
              },
              {
                id: 6,
                question: "Do you provide post-project support?",
                answer:
                  "Yes, we offer ongoing support and consultation to address any adjustments or maintenance needs after project completion.",
              },
            ].map((faq) => (
              <div key={faq.id} className="card mb-3 border-0 shadow-sm">
                <div className="card-header bg-light border-0">
                  <button
                    className="btn w-100 text-start d-flex align-items-center justify-content-between"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target={`#faq${faq.id}`}
                  >
                    <div className="d-flex align-items-center">
                      <span className="me-3 fw-bold text-success">{`0${faq.id}`}</span>
                      <h6 className="mb-0 fw-semibold">{faq.question}</h6>
                    </div>
                    <i className="bi bi-chevron-down text-muted"></i>
                  </button>
                </div>
                <div
                  id={`faq${faq.id}`}
                  className="collapse"
                  data-bs-parent="#faqAccordion"
                >
                  <div className="card-body">
                    <p className="mb-0 text-muted">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
}
