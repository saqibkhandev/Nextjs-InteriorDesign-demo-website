import Link from "next/link";
import styles from "@/app/works/modules/hero.module.css";

export default function Hero() {
  return (
    <div className={`${styles.container} container-fluid d-flex flex-column justify-content-center align-items-center text-center`}>
      <h1>Projects</h1>
      <div className="d-flex flex-column align-items-center">
        <div className="d-flex align-items-center gap-2 mt-2">
          <Link href="/" className={`${styles.link} text-decoration-none`}>Home</Link>
          <span>/</span>
          <span>Projects</span>
        </div>
      </div>
    </div>
  );
}
