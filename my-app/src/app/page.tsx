"use client";
import "./home.css";
import { useThem } from "@/context/toggle/toggle";
import Link from "next/link";
import { usePars } from "@/context/languge/lanContext";

const Home = () => {
  const { isDark } = useThem();
  const { isPars } = usePars();
  return (
    <section className="homePage">
      <section
        className="personal"
        style={
          isDark
            ? { background: "#131313", color: "#fff" }
            : { background: "#fff", color: "#000" }
        }
      >
        <div className="personal-container">
          <div data-aos="fade-up-right" className="personalImage"></div>

          <div className="personalInfo">
            {isPars ? (
              <h1 data-aos="fade-up-left" style={isDark ? { color: "#fff" } : { color: "#000" }}>
                خدمات طراحی و توسئه وب سایت وب‌جن
              </h1>
            ) : (
              <h1 data-aos="fade-up-left">Introducing My Personal Brand</h1>
            )}
            {isPars ? (
              <p data-aos="zoom-in-left" style={isDark ? { color: "#fff" } : { color: "#808080" }}>
                به وب‌جن خوش اومدی در ادامه خدمات طراحی و توسعه انواع وب‌ سایت
                ها به شما نشان داده میشوند
              </p>
            ) : (
              <p data-aos="zoom-in-left" style={isDark ? { color: "#fff" } : { color: "#808080" }}>
                Welcome to my personal website, where I showcase my expertise,
                services
              </p>
            )}
            <button data-aos="zoom-out-right" className="personal-btn">
              {isPars ? (
                <h4>تماس باما</h4>
              ) : (
                <h4>Get in Touck</h4>
              )}
            </button>

            <div className="personal-items">
              <div
                data-aos="fade-left"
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
                    className="bi bi-briefcase-fill"
                    viewBox="0 0 16 16"
                  >
                    <path d="M6.5 1A1.5 1.5 0 0 0 5 2.5V3H1.5A1.5 1.5 0 0 0 0 4.5v1.384l7.614 2.03a1.5 1.5 0 0 0 .772 0L16 5.884V4.5A1.5 1.5 0 0 0 14.5 3H11v-.5A1.5 1.5 0 0 0 9.5 1zm0 1h3a.5.5 0 0 1 .5.5V3H6v-.5a.5.5 0 0 1 .5-.5" />
                    <path d="M0 12.5A1.5 1.5 0 0 0 1.5 14h13a1.5 1.5 0 0 0 1.5-1.5V6.85L8.129 8.947a.5.5 0 0 1-.258 0L0 6.85z" />
                  </svg>
                </div>
                <div className="part">
                  {isPars ? (
                    <h4>با وب‌جن کسب و کار خود را توصعه و گسترش دهید</h4>
                  ) : (
                    <h4>Empowering Individuals and Businesses</h4>
                  )}
                  {isPars ? (
                    <p>
                      با وب‌جن میتوانید برای کسب و کار خود وب سایت های مختلفی
                      طراحی کنید و از رقیب های تان جلوتر باشید در وب‌جن ما
                      چگونگی این را به شما خواهیم گفت
                    </p>
                  ) : (
                    <p>
                      As an experienced professional, I leverage my diverse
                      skills and knowledge to deliver tailored solutions that
                      address your unique
                    </p>
                  )}
                </div>
              </div>
              <div
                data-aos="fade-left"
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
                    className="bi bi-file-person"
                    viewBox="0 0 16 16"
                  >
                    <path d="M12 1a1 1 0 0 1 1 1v10.755S12 11 8 11s-5 1.755-5 1.755V2a1 1 0 0 1 1-1zM4 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2z" />
                    <path d="M8 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6" />
                  </svg>
                </div>
                <div className="part">
                  {isPars ? <h4>درباره وب‌جن</h4> : <h4>About us</h4>}
                  {isPars ? (
                    <p>
                      وب‌جن یک تیم معتبر طراحی و توصع وب سایت هست که برنام
                      نویسان زیادی شبانه روز درحال فعالیت برای آن میباشند
                    </p>
                  ) : (
                    <p>
                      I am a passionate and driven individual dedicated to
                      empowering others
                    </p>
                  )}
                </div>
              </div>
              <div
                data-aos="fade-left"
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
                    className="bi bi-bank2"
                    viewBox="0 0 16 16"
                  >
                    <path d="M8.277.084a.5.5 0 0 0-.554 0l-7.5 5A.5.5 0 0 0 .5 6h1.875v7H1.5a.5.5 0 0 0 0 1h13a.5.5 0 1 0 0-1h-.875V6H15.5a.5.5 0 0 0 .277-.916zM12.375 6v7h-1.25V6zm-2.5 0v7h-1.25V6zm-2.5 0v7h-1.25V6zm-2.5 0v7h-1.25V6zM8 4a1 1 0 1 1 0-2 1 1 0 0 1 0 2M.5 15a.5.5 0 0 0 0 1h15a.5.5 0 1 0 0-1z" />
                  </svg>
                </div>
                <div className="part">
                  {isPars ? (
                    <h4>دیجیتال مارکتینگ</h4>
                  ) : (
                    <h4>Digital Marketing</h4>
                  )}
                  {isPars ? (
                    <p>
                      ما در وب‌‌جن خدمات دیجیتال مارکتینگ و توسعه کسب و کار های
                      مختلفی را برنامه ریزی و هدایت میکنیم
                    </p>
                  ) : (
                    <p>
                      Elevate your online presence and reach with our
                      data-driven digital marketing strategies
                    </p>
                  )}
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
            {isPars ? <h1 data-aos="fade-right">پروژه های وب جن</h1> : <h1 data-aos="fade-right">our Exprince</h1>}

            {isPars ? (
              <p data-aos="fade-right" style={isDark ? { color: "#fff" } : { color: "#808080" }}>
                در هسته خدمات ما، درک عمیقی از چشم‌انداز دیجیتالِ همواره در حال
                تکامل نهفته است. ما از قافله عقب نمی‌مانیم، پیوسته مهارت‌های خود
                را بهبود می‌بخشیم و جدیدترین تکنیک‌ها را به کار می‌گیریم تا
                اطمینان حاصل کنیم که مشتریان ما به طور مداوم به اهداف خود دست
                می‌یابند.
              </p>
            ) : (
              <p data-aos="fade-right" style={isDark ? { color: "#fff" } : { color: "#808080" }}>
                At the core of our services lies a deep understanding of the
                ever-evolving digital landscape. We stay ahead of the curve,
                continuously refining our skills and adopting the latest
                techniques to ensure our clients consistently achieve their
                objectives
              </p>
            )}

            <button data-aos="zoom-in-right" className="BTN">
              {isPars ? (
                <h4>الان جستوجو کن</h4>
              ) : (
                <h4>Explore Now</h4>
              )}
            </button>

            <div className="exprinceItem">
              <div className="exprinceItamValue">
                <div className="item-box">
                  {isPars ? <h3 data-aos="fade-up">طراحی وب</h3> : <h3 data-aos="fade-up">Web Design</h3>}
                  {isPars ? <p data-aos="fade-up">برندسازی</p> : <p data-aos="fade-up">Branding</p>}
                </div>
                <div className="item-box">
                  {isPars ? <h3 data-aos="fade-left">استراتژی</h3> : <h3 data-aos="fade-left">Strategy</h3>}
                  {isPars ? <p data-aos="fade-left">پیاده‌سازی</p> : <p data-aos="fade-left">Implementation</p>}
                </div>
              </div>
              <div className="exprinceItamValue">
                <div className="item-box">
                  {isPars ? (
                    <h3 data-aos="fade-up">دیجیتال مارکتینگ</h3>
                  ) : (
                    <h3 data-aos="fade-up">Digital Marketing</h3>
                  )}
                  {isPars ? <p data-aos="fade-up">مشاوره</p> : <p data-aos="fade-up">Consulting</p>}
                </div>
                <div className="item-box">
                  {isPars ? <h3 data-aos="fade-left">پشتیبانی</h3> : <h3 data-aos="fade-left">Support</h3>}
                  {isPars ? <p data-aos="fade-left">دسرسی ۲۴ ساعته</p> : <p data-aos="fade-left">can call 24 H</p>}
                </div>
              </div>
            </div>
          </div>

          <div className="exprinceImage" data-aos="fade-up-left"></div>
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
        {isPars ? (
          <h1 className="chooseText" data-aos="flip-up">دلیل انتخاب ما</h1>
        ) : (
          <h1 className="chooseText" data-aos="flip-up">Why Choose Us</h1>
        )}
        {isPars ? (
          <p
            data-aos="fade-up-left"
            className="choosePar"
            style={isDark ? { color: "#fff" } : { color: "#808080" }}
          >
            تعهد ما به تعالی، رویکرد شخصی‌سازی‌شده و سابقه‌ی درخشان در ارائه
            نتایج موفقیت‌آمیز، ما را متمایز می‌کند.
          </p>
        ) : (
          <p
            data-aos="fade-up-left"
            className="choosePar"
            style={isDark ? { color: "#fff" } : { color: "#808080" }}
          >
            Our commitment to excellence, personalized approach, and track
            record of delivering successful outcomes set us apart
          </p>
        )}
        <div className="personal-container" style={{ margin: "30px 0" }}>
          <div className="personalInfo">
            <div className="personal-items">
              <div
                data-aos="zoom-in-right"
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
                    className="bi bi-file-code-fill"
                    viewBox="0 0 16 16"
                  >
                    <path d="M12 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2M6.646 5.646a.5.5 0 1 1 .708.708L5.707 8l1.647 1.646a.5.5 0 0 1-.708.708l-2-2a.5.5 0 0 1 0-.708zm2.708 0 2 2a.5.5 0 0 1 0 .708l-2 2a.5.5 0 0 1-.708-.708L10.293 8 8.646 6.354a.5.5 0 1 1 .708-.708" />
                  </svg>
                </div>
                <div className="part">
                  {isPars ? <h4>طراحی</h4> : <h4>Design</h4>}
                  {isPars ? (
                    <p>
                      تیم طراحان با استعداد ما، تجربیات دیجیتالی خیره‌کننده و
                      کاربرپسندی را خلق می‌کنند.
                    </p>
                  ) : (
                    <p>
                      Our team of talented designers crafts visually stunning
                      and user-friendly digital experiences
                    </p>
                  )}
                </div>
              </div>

              <div
                data-aos="zoom-in-right"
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
                  {isPars ? <h4>برندسازی</h4> : <h4>Branding</h4>}
                  {isPars ? (
                    <p>
                      هویت برند خود را با خدمات برندسازی استراتژیک ما ارتقا
                      دهید. ما به شما کمک خواهیم کرد تا منحصر به فرد بودن خود را
                      تعریف کنید.
                    </p>
                  ) : (
                    <p>
                      Elevate your brand identity with our strategic branding
                      services. We'll help you define your unique
                    </p>
                  )}
                </div>
              </div>

              <div
                data-aos="zoom-in-right"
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
                    className="bi bi-truck-flatbed"
                    viewBox="0 0 16 16"
                  >
                    <path d="M11.5 4a.5.5 0 0 1 .5.5V5h1.02a1.5 1.5 0 0 1 1.17.563l1.481 1.85a1.5 1.5 0 0 1 .329.938V10.5a1.5 1.5 0 0 1-1.5 1.5H14a2 2 0 1 1-4 0H5a2 2 0 1 1-4 0 1 1 0 0 1-1-1v-1h11V4.5a.5.5 0 0 1 .5-.5M3 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2m9 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2m1.732 0h.768a.5.5 0 0 0 .5-.5V8.35a.5.5 0 0 0-.11-.312l-1.48-1.85A.5.5 0 0 0 13.02 6H12v4a2 2 0 0 1 1.732 1" />
                  </svg>
                </div>
                <div className="part">
                  {isPars ? <h4>تحویل پروژه</h4> : <h4>Project delivery</h4>}
                  {isPars ? (
                    <p>
                      با ما در سریع ترین زمان ممکن وب سایت خود را طراحی و یا
                      گسترش و توصعه دهید
                    </p>
                  ) : (
                    <p>
                      Design or develop your website with us as quickly as
                      possible.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* how to conect us ...! */}

      <section
        className="conectUs"
        id="contact-section"
        style={
          isDark
            ? { background: "#131313", color: "#fff" }
            : { background: "#fff", color: "#000" }
        }
      >
        <div id="contact-container">
          {isPars ? (
            <h1 data-aos="zoom-out-down" id="contact-title">تماس باما</h1>
          ) : (
       
            <h1  data-aos="zoom-out-down" id="contact-title">How to Connect Us</h1>
          )}
          {isPars ? (
            <p
              data-aos="zoom-out-down"
              id="contact-subtitle"
              style={isDark ? { color: "#fff" } : { color: "#808080" }}
            >
              راهی برای ارتباط با ما انتخاب کنید. تیم ما 24 ساعته در دسترس است.
              با ما تماس بگیرید.
            </p>
          ) : (
            <p
              data-aos="zoom-out-down"
              id="contact-subtitle"
              style={isDark ? { color: "#fff" } : { color: "#808080" }}
            >
              choose a way for conecting us our team availble at 24-hour we are
              here call us
            </p>
          )}
          <div id="contact-ways">
            <Link
              href={
                "sms:+989944770666?body=سلام راجب طراحی وب سایت خودم نیاز به مشاوره دارم"
              }
              id="sms-link"
            >
              <div
                data-aos="zoom-out-down"
                className="contact-item"
                id="sms-item"
                style={
                  isDark
                    ? { background: "#fafafa" }
                    : { background: "#808080", color: "#fff" }
                }
              >
                <div className="contact-icon" data-aos="zoom-out-down" id="sms-icon">
                  <svg
                    style={isDark ? { color: "#000" } : { color: "#fff" }}
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    className="bi bi-chat-left-dots-fill"
                    viewBox="0 0 16 16"
                  >
                    <path d="M0 2a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4.414a1 1 0 0 0-.707.293L.854 15.146A.5.5 0 0 1 0 14.793zm5 4a1 1 0 1 0-2 0 1 1 0 0 0 2 0m4 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0m3 1a1 1 0 1 0 0-2 1 1 0 0 0 0 2" />
                  </svg>
                </div>
                <div className="contact-content" id="sms-content">
                  <h4 style={isDark ? { color: "#000" } : { color: "#fff" }}>
                    SMS
                  </h4>
                </div>
              </div>
            </Link>

            <Link
              href={
                "https://wa.me/989944770666?text=سلام راجب طراحی وب سایت خودم به مشاوره نیاز دارم"
              }
              id="whatsapp-link"
            >
              <div
                data-aos="zoom-out-down"
                className="contact-item"
                id="whatsapp-item"
                style={
                  isDark
                    ? { background: "#fafafa", border: "none" }
                    : { background: "#808080", color: "#fff" }
                }
              >
                <div className="contact-icon" data-aos="zoom-out-down" id="whatsapp-icon">
                  <svg
                    style={isDark ? { color: "#000" } : { color: "#fff" }}
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    className="bi bi-whatsapp"
                    viewBox="0 0 16 16"
                  >
                    <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232" />
                  </svg>
                </div>
                <div className="contact-content" id="whatsapp-content">
                  <h4 style={isDark ? { color: "#000" } : { color: "#fff" }}>
                    WhatsApp
                  </h4>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </section>
  );
};

export default Home;
