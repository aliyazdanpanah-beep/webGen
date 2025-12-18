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

  return (
    <div className="NavWrapper">
      {Nav.map((item) => (
        <Link href={item.href}> {item.title} </Link>
      ))}
    </div>
  );
};

export default Navbar;
