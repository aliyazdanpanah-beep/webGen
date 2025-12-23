"use client";
import Link from "next/link";
import "./navbar.css";
import Container from "../container/container";
import { useContext } from "react";
import { ThemContext, useThem } from "@/context/toggle/toggle";

const Navbar = () => {
  const { ToggleThem, isDark } = useThem();

  const Nav = [
    { title: "Home", href: "/" },
    { title: "About", href: "/about" },
    { title: "Service", href: "/service" },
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
                    {" "}
                    {item.title}{" "}
                  </div>
                </Link>
              ))}
              <button onClick={ToggleThem}>Dark</button>
            </div>
          </div>
        </div>
      </nav>
    </Container>
  );
};

export default Navbar;
