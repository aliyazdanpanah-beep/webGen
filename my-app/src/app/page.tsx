"use client";
import Container from "@/components/container/container";
import "./home.css";
import { useThem } from "@/context/toggle/toggle";

const Home = () => {
  const { isDark } = useThem();
  return (
    <Container>
      <section
        className="personal"
        style={
          isDark
            ? { background: "#131313", color: "#fff" }
            : { background: "#fff", color: "#000" }
        }
      >
        <div className="personal-container">
          <div
            className="personalImage"
            style={
              isDark
                ? { background: "#fafafa", color: "#000" }
                : { background: "#131313", color: "#fff" }
            }
          ></div>

          <div className="personalInfo">
            <h1 style={isDark ? { color: "#fff" } : { color: "#000" }}>
              Introducing My Personal Brand
            </h1>
            <p style={isDark ? { color: "#fff" } : { color: "#808080" }}>
              Welcome to my personal website, where I showcase my expertise,
              services
            </p>
            <button className="personal-btn">Get in Touch</button>

            <div className="personal-items">
              <div
                className="personalText"
                style={
                  isDark
                    ? { background: "#131313", border: "none" }
                    : { background: "#fff" }
                }
              >
                <div className="icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    className="bi bi-person-fill"
                    viewBox="0 0 16 16"
                  >
                    <path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6" />
                  </svg>
                </div>
                <div className="part">
                  <h4>Empowering Individuals and Businesses</h4>
                  <p>
                    As an experienced professional, I leverage my diverse skills
                    and knowledge to deliver tailored solutions that address
                    your unique
                  </p>
                </div>
              </div>
              <div
                className="personalText"
                style={
                  isDark
                    ? { background: "#131313", border: "none" }
                    : { background: "#fff" }
                }
              >
                <div className="icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    className="bi bi-person-fill"
                    viewBox="0 0 16 16"
                  >
                    <path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6" />
                  </svg>
                </div>
                <div className="part">
                  <h4>About Me</h4>
                  <p>
                    I am a passionate and driven individual dedicated to
                    empowering others
                  </p>
                </div>
              </div>
              <div
                className="personalText"
                style={
                  isDark
                    ? { background: "#131313", border: "none" }
                    : { background: "#fff" }
                }
              >
                <div className="icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    className="bi bi-person-fill"
                    viewBox="0 0 16 16"
                  >
                    <path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6" />
                  </svg>
                </div>
                <div className="part">
                  <h4>Digital Marketing</h4>
                  <p>
                    Elevate your online presence and reach with our data-driven
                    digital marketing strategies
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="exprince"
        style={
          isDark
            ? { background: "#131313", color: "#fff" }
            : { background: "#fff", color: "#000" }
        }
      >
        <div className="EXWrapper">
          <div className="exprinceText">
            <h1>our Exprince</h1>

            <p style={isDark ? { color: "#fff" } : { color: "#808080" }}>
              At the core of our services lies a deep understanding of the
              ever-evolving digital landscape. We stay ahead of the curve,
              continuously refining our skills and adopting the latest
              techniques to ensure our clients consistently achieve their
              objectives
            </p>

            <button className="BTN">Explore Now</button>

            <div className="exprinceItem">
              <div className="exprinceItamValue">
                <div className="item-box">
                  <h3>Web Design</h3>
                  <p>Branding</p>
                </div>
                <div className="item-box">
                  <h3>Strategy</h3>
                  <p>Implementation</p>
                </div>
              </div>
              <div className="exprinceItamValue">
                <div className="item-box">
                  <h3>Digital Marketing</h3>
                  <p>Consulting</p>
                </div>
                <div className="item-box">
                  <h3>Support</h3>
                  <p>can call 24 H</p>
                </div>
              </div>
            </div>
          </div>

          <div
            className="exprinceImage"
            style={isDark ? { background: "#fff" } : { background: "#131313" }}
          ></div>
        </div>
      </section>

      {/* why chose Us ? */}

      <section
        className="personal"
        style={
          isDark
            ? { background: "#131313", color: "#fff" }
            : { background: "#fff", color: "#000" }
        }
      >
        <h1 className="chooseText">Why Choose Us</h1>
        <p
          className="choosePar"
          style={isDark ? { color: "#fff" } : { color: "#808080" }}
        >
          Our commitment to excellence, personalized approach, and track record
          of delivering successful outcomes set us apart
        </p>
        <div className="personal-container" style={{ margin: "30px 0" }}>
          <div className="personalInfo">
            <div className="personal-items">
              <div
                className="personalText"
                style={
                  isDark
                    ? { background: "#131313", border: "none" }
                    : { background: "#fff" }
                }
              >
                <div className="icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    className="bi bi-person-fill"
                    viewBox="0 0 16 16"
                  >
                    <path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6" />
                  </svg>
                </div>
                <div className="part">
                  <h4>Design</h4>
                  <p>
                    Our team of talented designers crafts visually stunning and
                    user-friendly digital experiences
                  </p>
                </div>
              </div>

              <div
                className="personalText"
                style={
                  isDark
                    ? { background: "#131313", border: "none" }
                    : { background: "#fff" }
                }
              >
                <div className="icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    className="bi bi-person-fill"
                    viewBox="0 0 16 16"
                  >
                    <path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6" />
                  </svg>
                </div>
                <div className="part">
                  <h4>Branding</h4>
                  <p>
                    Elevate your brand identity with our strategic branding
                    services. We'll help you define your unique
                  </p>
                </div>
              </div>

              <div
                className="personalText"
                style={
                  isDark
                    ? { background: "#131313", border: "none" }
                    : { background: "#fff" }
                }
              >
                <div className="icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    className="bi bi-person-fill"
                    viewBox="0 0 16 16"
                  >
                    <path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6" />
                  </svg>
                </div>
                <div className="part">
                  <h4>Digital Marketing</h4>
                  <p>
                    Our data-driven digital marketing strategies ensure your
                    online presence reaches and resonates
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* how to conect us ...! */}

      <section>
        <a
          href="https://wa.me/989944770666?text=سلام%20من%20از%20سایت%20شما%20دیدم%20و%20سوالی%20دارم"
          target="_blank"
          className="whatsapp-btn"
        >
          💬 پیام در واتساپ
        </a>
      </section>
    </Container>
  );
};

export default Home;
