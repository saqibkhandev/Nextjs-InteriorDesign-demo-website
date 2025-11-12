import styles from "@/app/Modules/WhoWeAre.module.css";

export default function WhoWeAre() {
  return (
    <section className={`${styles.container} container py-5 `}>
      <div className="row align-items-center">

        {/*LEFT CONTENT (HEADINGS)*/}
        <div className="col-md-6 mb-4 mb-md-0 text-center text-md-start">
          <h6 className="text-uppercase">
            Who We Are
          </h6>

          <h1 className="fw-normal text-wrap">
            Innovative <br className="d-none d-lg-block" /> 
            Architecture & Interior Design.
          </h1>
        </div>

        {/*RIGHT CONTENT (PARAGRAPH)*/}
        <div className="col-md-6">
          <p className="text-center text-md-start w-100 w-md-75 mx-auto mx-md-0">
            We bring creativity and functionality together to craft spaces that inspire. 
            From modern architecture to timeless interiors, our designs reflect harmony, 
            purpose, and style.
          </p>
        </div>

      </div>
    </section>
  );
}
