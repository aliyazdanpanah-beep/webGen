"use client";
import Link from "next/link";
import "./navbar.css";
import Container from "../container/container";
import { useContext } from "react";
import { ThemContext, useThem } from "@/context/toggle/toggle";
import { usePars } from "@/context/languge/lanContext";

const Navbar = () => {
  const { ToggleThem, isDark } = useThem();
  const {change, isPars} = usePars()

  const Nav = [
    { title: "Home", href: "/" },
    { title: "About", href: "/about" },
  ];

  return (
    <Container>
      <nav
        className="navbar-container"
        style={
          isDark
            ? { background: "#131313", color: "#fff" }
            : { background: "#fff", color: "#000" }
        }
      >
        <div className="navbar-wrapper">
          <div className="navbar-inner">
            <div className="logo-container">
              <Link href="/" className="logo-link">
                <span
                  className="logo-text"
                  style={isDark ? { color: "#fff" } : { color: "#000" }}
                >
                  WebGen
                </span>
              </Link>
            </div>

            <div className="desktop-nav">
              {Nav.map((item) => (
                <Link key={item.href} href={item.href} className="nav-link">
                  <div
                    className="NavText"
                    style={isDark ? { color: "#fff" } : { color: "#000" }}
                  >
                    {item.title}
                  </div>
                </Link>
              ))}
              <span className="NavText" onClick={change}>
                {isPars ? (
                  <div><p>English</p></div>
                ) : (
                  <div><p>Persion</p></div>
                )}
              </span>
              <span className="toggle" onClick={ToggleThem}>
                {isDark ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    className="bi bi-moon-fill"
                    viewBox="0 0 16 16"
                  >
                    <path d="M6 .278a.77.77 0 0 1 .08.858 7.2 7.2 0 0 0-.878 3.46c0 4.021 3.278 7.277 7.318 7.277q.792-.001 1.533-.16a.79.79 0 0 1 .81.316.73.73 0 0 1-.031.893A8.35 8.35 0 0 1 8.344 16C3.734 16 0 12.286 0 7.71 0 4.266 2.114 1.312 5.124.06A.75.75 0 0 1 6 .278" />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    className="bi bi-brightness-high-fill"
                    viewBox="0 0 16 16"
                  >
                    <path d="M12 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M8 0a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 0m0 13a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 13m8-5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2a.5.5 0 0 1 .5.5M3 8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2A.5.5 0 0 1 3 8m10.657-5.657a.5.5 0 0 1 0 .707l-1.414 1.415a.5.5 0 1 1-.707-.708l1.414-1.414a.5.5 0 0 1 .707 0m-9.193 9.193a.5.5 0 0 1 0 .707L3.05 13.657a.5.5 0 0 1-.707-.707l1.414-1.414a.5.5 0 0 1 .707 0m9.193 2.121a.5.5 0 0 1-.707 0l-1.414-1.414a.5.5 0 0 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .707M4.464 4.465a.5.5 0 0 1-.707 0L2.343 3.05a.5.5 0 1 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .708" />
                  </svg>
                )}
              </span>
            </div>
          </div>
        </div>
      </nav>
    </Container>
  );
};

export default Navbar;
