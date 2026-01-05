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
              data-aos="fade-up-right"
                className="aboutBase"
                style={{
                  backgroundImage:
                    "url(https://svmsolutions.com/wp-content/uploads/2020/01/converting-about-us-page.jpg)",
                }}
              ></div>
              <div style={{ textAlign: "center" }} className="aboutBase">
                {isPars ? <h1 data-aos="fade-up-left">درباره ما</h1> : <h1 data-aos="fade-up-left">How are we</h1>}

                {isPars ? (
                  <p data-aos="zoom-in-right" style={isDark ? { color: "#808080" } : { color: "#000" }}>
                    در وب‌جن تنها وضیفه ما انجام پروژه های طراحی سایت و گسترش
                    آنها میباشد که با رضایت و نظارت شما دوست عزیز صورت میگیرد.
                    در وب‌جن تیمی از برنامه نویس ها به صورت شبانه روز درحال
                    انجام کار بر روی پروژه ها میباشند. طراحی وب سایت های مدرن و
                    ریپانسیو با سئو بالا توست تکنلوژی های روز دنیا بخش کوچک و
                    بسیار قابل انعتاف از خدمات ما میباشد
                  </p>
                ) : (
                  <p data-aos="fade-up" style={isDark ? { color: "#808080" } : { color: "#808080" }}>
                    At Webjen, our only job is to carry out website design and
                    development projects, which are carried out with your
                    consent and supervision, dear friend. At Webjen, a team of
                    programmers are working on projects day and night. Designing
                    modern and responsive websites with high SEO using the
                    latest technologies is a small and very flexible part of our
                    services.
                  </p>
                )}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default About;
