import Link from "next/link";
import "./navbar.css";

const Navbar = () => {
  const Nav = [
    { title: "Home", href: "/" },
    { title: "About", href: "/about" },
    { title: "Service", href: "/service" },
    { title: "Get Touch", href: "/tuch" },
  ];

  return (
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
  );
};

export default Navbar;
