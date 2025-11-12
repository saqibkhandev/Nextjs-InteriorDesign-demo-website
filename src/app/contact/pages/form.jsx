import styles from "@/app/contact/modules/form.module.css";

export default function Form() {
  return (
    <div className={`${styles.container} container py-5`}>
      <div className="row g-5 align-items-start">
        {/* Left Column: Form */}
        <div className="col-lg-7">
          <div className={`${styles.card} card shadow-sm p-4`}>
            <h2 className="mb-3">Let's Connect With Us!</h2>
            <p className="text-muted small mb-4">
              We believe in collaboration and value your input throughout the design process. 
              We encourage clients to actively participate in discussions, share their ideas, 
              preferences, and feedback.
            </p>

            <form>
              {/* Full Name */}
              <div className="mb-3 form-floating">
                <input
                  type="text"
                  className="form-control"
                  id="fullName"
                  placeholder="Full Name"
                  required
                />
                <label htmlFor="fullName">Full Name</label>
              </div>

              {/* Email */}
              <div className="mb-3 form-floating">
                <input
                  type="email"
                  className="form-control"
                  id="email"
                  placeholder="name@example.com"
                  required
                />
                <label htmlFor="email">Email Address</label>
              </div>

              {/* Subject */}
              <div className="mb-3 form-floating">
                <input
                  type="text"
                  className="form-control"
                  id="subject"
                  placeholder="Subject"
                  required
                />
                <label htmlFor="subject">Inquiry Subject</label>
              </div>

              {/* Message */}
              <div className="mb-3 form-floating">
                <textarea
                  className="form-control"
                  id="message"
                  placeholder="Your message"
                  style={{ height: "150px" }}
                  required
                ></textarea>
                <label htmlFor="message">Message</label>
              </div>

              {/* Button */}
              <button
                type="submit"
                className={`${styles.btn} btn btn-lg mt-3 px-5 rounded-pill`}
              >
                Send a Message →
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Contact Info */}
        <div className="col-lg-5">
          <div className={`${styles.contactInfo} ps-lg-4`}>
            <h3>Interested in Working With Us?</h3>
            <p className="text-muted mt-3">
              We encourage our team to fearlessly challenge conventions and pioneer new paths.
            </p>

            <div className="mt-5">
              <h4>Working Mail</h4>
              <p className="text-muted mb-4">saqibkhan526272@gmail.com</p>

              <h4>Office Address</h4>
              <p className="text-muted mb-4">Gulshan e Iqbal, Karachi, KI 75300</p>

              <h4>Office Phone</h4>
              <p className="text-muted">033-782-12876</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
