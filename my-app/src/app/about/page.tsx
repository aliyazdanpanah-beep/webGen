"use client";
import "./page.css";
import { useThem } from "@/context/toggle/toggle";

const About = () => {
  const { isDark } = useThem();
  return (
    <div
      className="AboutWrapper"
      style={
        isDark
          ? { background: "#131313", color: "#fff" }
          : { background: "#fff", color: "#000" }
      }
    >
      <div className="Wrapper">
        <div className="animationLine">
          <div className="fixedText">
            <h1>We are doing </h1>
          </div>
          <div className="varibelText"
            style={isDark? {color: '#ff4500'} : {color: '#000'}}
          >
            <h1>Developed Web</h1>
            <h1>Backend developping</h1>
            <h1>Frontend developping</h1>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
