"use client";
import { useThem } from "@/context/toggle/toggle";
import "./page.css";
import { usePars } from "@/context/languge/lanContext";

const About = () => {
  const { isDark } = useThem();
  const { isPars } = usePars();
  return (
    <div
      className="AboutContainer"
      style={
        isDark
          ? { background: "#131313", color: "#fff" }
          : { background: "#fff", color: "#000" }
      }
    >
      <div className="wrapper">
        <div className="aboutSection">
          <section className="about">
            <div className="aboutPart">
              <div
                className="aboutBase"
                style={{
                  backgroundImage:
                    "url(https://digitaloft.co.uk/wp-content/uploads/2023/11/about-us.png)",
                }}
              ></div>
              <div className="aboutBase"></div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default About;
