import Link from "next/link";
import Image from "next/image";
import styles from "@/app/Modules/footer.module.css";

export default function Footer() {
  return (
    <footer className={`${styles.container} container-fluid py-5 px-3 px-md-5`}>
      <div className="row gy-4 align-items-center mb-5 text-center text-md-start">
        <div className="col-12 col-md-6">
          <h2 className="mb-3">Ready To Transform Your Space?</h2>
          <Link href="#" className={`${styles.button} btn btn-secondary rounded-pill px-4`}>
            Get Started
          </Link>
        </div>

        <div className="col-12 col-md-6">
          <div className="row text-center text-md-start">
            <div className="col-6 col-md-6 mb-4 mb-md-0">
              <h5>Quick Links</h5>
              <ul className="list-unstyled">
                <li><Link href="#" className="link-hover">Projects</Link></li>
                <li><Link href="#" className="link-hover">About Us</Link></li>
                <li><Link href="#" className="link-hover">Contact</Link></li>
                <li><Link href="#" className="link-hover">Career</Link></li>
              </ul>
            </div>

            <div className="col-6 col-md-6">
              <h5>Legal & Policy</h5>
              <ul className="list-unstyled">
                <li><Link href="#" className="link-hover">Privacy Policy</Link></li>
                <li><Link href="#" className="link-hover">Terms of Service</Link></li>
                <li><Link href="#" className="link-hover">Contact Us</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="row border-top pt-4 gy-4 text-center text-md-start">
        <div className="col-12 col-md-4">
          <Link href="/" className="navbar-brand fw-bold text-success">
            <Image
              src="/images/logo4.png"
              alt="Nextspace Logo"
              width={100}
              height={50}
              priority
            />
          </Link>
          <p className="mt-3">
            We create inspiring and functional spaces, turning innovative concepts into detailed, actionable designs.
          </p>
        </div>

        <div className="col-12 col-md-4">
          <h5>Contact</h5>
          <ul className="list-unstyled">
            <li><Link href="#" className="link-hover">033-782-12876</Link></li>
            <li><Link href="#" className="link-hover">saqibkhan526272@gmail.com</Link></li>
            <li><Link href="#" className="link-hover">Gulshan-e-Iqbal, Karachi, KI 75300</Link></li>
          </ul>
        </div>

        <div className="col-12 col-md-4">
          <h5>Follow Us</h5>
          <ul className="list-unstyled">
            <li><Link href="#" className="link-hover">Facebook</Link></li>
            <li><Link href="#" className="link-hover">Twitter</Link></li>
            <li><Link href="#" className="link-hover">GitHub</Link></li>
            <li><Link href="#" className="link-hover">LinkedIn</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
