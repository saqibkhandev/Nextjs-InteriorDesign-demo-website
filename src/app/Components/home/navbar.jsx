"use client";

import Link from "next/link";
import Image from "next/image";
import styles from "@/app/Modules/navbar.module.css";

export default function Navbar() {
  return (
    <nav
      className={`navbar navbar-expand-lg navbar-light fixed-top bg-white shadow-sm ${styles.navbar}`}
    >
      <div className="container">

        {/* ================= MOBILE LOGO ================= */}
        <Link href="/" className="navbar-brand d-lg-none mx-auto">
          <Image
            src="/images/logo3.png"
            alt="Nextspace Logo"
            width={140}
            height={40}
            priority
            className="img-fluid"
          />
        </Link>

        {/*TOGGLER (Mobile)*/}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* NAV CONTENT */}
        <div
          className="collapse navbar-collapse justify-content-between text-center text-lg-start"
          id="navbarSupportedContent"
        >
          
          <ul className="navbar-nav align-items-lg-center gap-lg-4 mb-3 mb-lg-0">

            {/* ======= DROPDOWN MENU ======= */}
            <li className="nav-item dropdown position-static">
              <a
                className="nav-link dropdown-toggle fw-semibold"
                href="#"
                id="navbarDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                All Pages
              </a>

              <div
                className="dropdown-menu mega-dropdown p-4"
                aria-labelledby="navbarDropdown"
              >
                <div className="row">
                 
                  <div className="col-md-3 text-center mb-3 mb-md-0">
                    <Image
                      src="/images/Dropdown-image.webp"
                      alt="Dropdown Logo"
                      width={150}
                      height={200}
                    />
                  </div>

                  <div className="col-md-3">
                    <Link className="dropdown-item" href="/">Home Page</Link>
                    <Link className="dropdown-item" href="#">Services</Link>
                    <Link className="dropdown-item" href="#">Reviews</Link>
                    <Link className="dropdown-item" href="/works/pages">Projects</Link>
                    <Link className="dropdown-item" href="#">Project Details</Link>
                    <Link className="dropdown-item" href="#">404</Link>
                  </div>

                  <div className="col-md-3">
                    <Link className="dropdown-item" href="#">About</Link>
                    <Link className="dropdown-item" href="#">Blog</Link>
                    <Link className="dropdown-item" href="#">Blog Details</Link>
                    <Link className="dropdown-item" href="#">Gallery</Link>
                    <Link className="dropdown-item" href="#">Career</Link>
                  </div>

                  <div className="col-md-3">
                    <Link className="dropdown-item" href="#">Terms</Link>
                    <Link className="dropdown-item" href="#">Privacy</Link>
                    <Link className="dropdown-item" href="#">FAQs</Link>
                    <Link className="dropdown-item" href="/contact/pages">Contact</Link>
                    <Link className="dropdown-item" href="#">Elements</Link>
                  </div>

                </div>
              </div>
            </li>

            <li className="nav-item">
              <Link className="nav-link fw-semibold" href="/works/pages">
                Works
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link fw-semibold" href="/contact/pages">
                Contact
              </Link>
            </li>
          </ul>

          {/*CENTER LOGO (Desktop Only)*/}
          <Link href="/" className="navbar-brand d-none d-lg-block mx-lg-auto">
            <Image
              src="/images/logo4.png"
              alt="Nextspace Logo"
              width={60}
              height={35}
              priority
              className="img-fluid"
            />
          </Link>

          {/*RIGHT BUTTON*/}
          <div className="mt-3 mt-lg-0">
            <Link
              href="#"
              className={`${styles.btn} btn btn-dark rounded-pill px-4 fw-semibold`}
            >
              Get This Template
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
