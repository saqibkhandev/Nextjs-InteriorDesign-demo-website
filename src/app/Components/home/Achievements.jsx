import styles from "@/app/Modules/Achievements.module.css";

export default function Achievements() {
  return (
    <section className={`${styles.container} container py-5 `}>
      <div className="row text-center text-lg-start">
        {/*CARD 1*/}
        <div className="col-12 col-md-6 col-lg-3 mb-4">
          <h1>10K+</h1>
          <h6>Completed Interiors</h6>
          <p>
            Beautifully designed and executed spaces across homes and offices.
          </p>
        </div>

        {/*CARD 2*/}
        <div className="col-12 col-md-6 col-lg-3 mb-4">
          <h1>40</h1>
          <h6>Years of Excellence</h6>
          <p>
            Decades of experience delivering timeless architecture and
            interiors.
          </p>
        </div>

        {/*CARD 3*/}
        <div className="col-12 col-md-6 col-lg-3 mb-4">
          <h1>15K+</h1>
          <h6>Happy Clients</h6>
          <p>Trusted by thousands who value creativity, quality, and detail.</p>
        </div>

        {/*CARD 4*/}
        <div className="col-12 col-md-6 col-lg-3 mb-4">
          <h1>99%</h1>
          <h6>Client Satisfaction</h6>
          <p>Consistently exceeding expectations through design and service.</p>
        </div>
      </div>
    </section>
  );
}
