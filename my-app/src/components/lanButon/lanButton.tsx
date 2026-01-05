"use client";
import { usePars } from "@/context/languge/lanContext";
import "./lanButtun.css";

const ChangeLan = () => {
  const { change, isPars } = usePars();

  return (
    <div className="buttonWrapper">
      <div
        className="flag"
        onClick={change}
        style={
          isPars
            ? {
                backgroundImage: 
                  "url(https://img.freepik.com/free-photo/union-jack-flag-background_1048-6002.jpg?semt=ais_hybrid&w=740&q=80)",
              }
            : {
                backgroundImage:
                  "url(https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Flag_of_Iran.svg/330px-Flag_of_Iran.svg.png)",
              }
        }
      ></div>
    </div>
  );
};

export default ChangeLan;