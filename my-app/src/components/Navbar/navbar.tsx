import Link from "next/link";
import "./navbar.css";

const Navbar = () => {
  const Nav = [
    {
      title: "Home",
      href: "/",
    },
    {
      title: "About",
      href: "/about",
    },
    {
      title: "Service",
      href: "/service",
    },
    {
      title: "Get Touch",
      href: "/tuch",
    },
  ];

//   const handelNav = () => {
//     let NavB = document.getElementById("NavBtn")
//     let NavM = document.getElementById("NavM")

//     if (NavM?.style)

//   }

  return (
    <nav className="navbar-container">
      <div className="navbar-wrapper">
        <div className="navbar-inner">
          {/* Logo */}
          <div className="logo-container">
            <Link href="/" className="logo-link">
              <div className="NavLeft">
                <span className="logo-text">WebGen</span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="desktop-nav">
            {Nav.map((item) => (
              <Link key={item.href} href={item.href} className="nav-link">
                {item.title}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          {/* <button id="NavBtn" className="mobile-menu-button">
            <svg
              className="mobile-menu-icon"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button> */}
        </div>

        {/* Mobile Navigation */}
        {/* <div id="NavM" className="mobile-nav">
          <div className="mobile-nav-inner">
            {Nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="mobile-nav-link"
              >
                {item.title}
              </Link>
            ))}
          </div>
        </div> */}
      </div>
    </nav>
  );
};

export default Navbar;
