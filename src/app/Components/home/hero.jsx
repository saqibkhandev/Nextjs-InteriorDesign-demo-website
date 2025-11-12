import Link from "next/link";
import styles from "@/app/Modules/hero.module.css";

export default function Hero() {
  return (
    <section
      className={`${styles.container} container-fluid d-flex flex-column justify-content-center align-items-center text-center`}
    >
      <h1 className="mt-5">
        Designing the Future <br /> Building with Passion
      </h1>
      <p className="mt-3">
        From concept to completion, we create inspiring spaces that reflect your
        lifestyle, values, and vision.
      </p>
      <Link
        href="/contact/pages"
        className={`${styles.btn} btn btn-lg mt-4 px-5 rounded-pill d-flex justify-content-center align-items-center text-decoration-none`}
      >
        Get a Free Consultation →
      </Link>
    </section>
  );
}
