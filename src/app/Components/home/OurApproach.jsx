import styles from "@/app/Modules/OurApproach.module.css";

export default function OurApproach() {
  return (
    <div className={`container-fluid py-5 ${styles.container}`}>
      <div className="container">
        <div className="row g-4">
          <div className="col-md-4 mb-4">
            <p>OUR APPROACH</p>
            <h2>How We Bring Ideas to Life</h2>
          </div>

          <div className="col-md-4">
            <p>01</p>
            <h6 className="mt-2">Discovery</h6>
            <p>
              We explore your vision, goals, and inspiration to create a clear project direction.
            </p>
          </div>

          <div className="col-md-4">
            <p>02</p>
            <h6 className="mt-2">Planning</h6>
            <p>
              Our team develops a strategic plan, outlining layouts, materials, and timelines.
            </p>
          </div>

          <div className="col-md-4 mt-5">
            <p>03</p>
            <h6 className="mt-2">Design & Visualization</h6>
            <p>
              We craft detailed designs and 3D visualizations so you can see your project before it begins.
            </p>
          </div>

          <div className="col-md-4 mt-5">
            <p>04</p>
            <h6 className="mt-2">Execution</h6>
            <p>
              Our experts bring designs to life with precision, ensuring quality and efficiency every step of the way.
            </p>
          </div>

          <div className="col-md-4 mt-5">
            <p>05</p>
            <h6 className="mt-2">Delivery & Support</h6>
            <p>
              We finalize the project with thorough inspections and provide ongoing support to guarantee satisfaction.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
