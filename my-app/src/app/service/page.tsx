'use client'
import Container from "@/components/container/container";
import "./page.css";
import { useThem } from "@/context/toggle/toggle";

const Service = () => {
  const { isDark } = useThem();
  return (
    <Container>
      <div className="servicesWrapper">
        <div className="services">
          <div className="serviceColem">
            <div
              className="personalText"
              style={
                isDark
                  ? { background: "#131313", border: "none", color: '#fff' }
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
                <h4>News website design</h4>
              </div>
            </div>
            <div
              className="personalText"
              style={
                isDark
                  ? { background: "#131313", border: "none", color: '#fff' }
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
                <h4>Personal website design</h4>
                
              </div>
            </div>
          </div>

          <div className="servicesLine">
            <hr />
          </div>

          <div className="serviceColem">
            <div
              className="personalText"
              style={
                isDark
                  ? { background: "#131313", border: "none", color: '#fff' }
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
                <h4>Shopping website design</h4>
                {/* <p>
                  Our team of talented designers crafts visually stunning and
                  user-friendly digital experiences
                </p> */}
              </div>
            </div>

            <div
              className="personalText"
              style={
                isDark
                  ? { background: "#131313", border: "none", color: '#fff' }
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
                <h4>Corporate website design</h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}

export default Service;
