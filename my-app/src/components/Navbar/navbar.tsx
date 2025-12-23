"use client"
import Link from "next/link";
import "./navbar.css";
import Container from "../container/container";
import { useContext } from "react";
import { ThemContext, useThem } from "@/context/toggle/toggle";

const Navbar = () => {
  const {ToggleThem, isDark} = useThem()

  const Nav = [
    { title: "Home", href: "/" },
    { title: "About", href: "/about" },
    { title: "Service", href: "/service" },
    { title: "Get Touch", href: "/tuch" },
  ];


  return (
    <Container>
      <nav className="navbar-container">
        <div className="navbar-wrapper">
          <div className="navbar-inner">
            {/* Logo */}
            <div className="logo-container">
              <Link href="/" className="logo-link">
                <span className="logo-text">WebGen</span>
              </Link>
            </div>

            {/* Navigation Links - Always visible */}
            <div className="desktop-nav">
              {Nav.map((item) => (
                <Link key={item.href} href={item.href} className="nav-link">
                  <div className="NavText"> {item.title} </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </Container>
  );
};

export default Navbar;
