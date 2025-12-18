import Container from "@/components/container/container";
import "./home.css";

const Home = () => {
  return (
    <Container>
      <section className="personal">
        <div className="personalImage"></div>

        <div className="personalInfo">
          <h1>Introducing My Personal Brand</h1>
          <p>
            Welcome to my personal website, where I showcase my expertise,
            services
          </p>
          <button>Get in Touch</button>

          <div className="personalText">
            <h4>Empowering Individuals and Businesses</h4>
            <p>
              As an experienced professional, I leverage my diverse skills and
              knowledge to deliver tailored solutions that address your unique
            </p>
          </div>
          <div className="personalText">
            <h4>About Me</h4>
            <p>
              I am a passionate and driven individual dedicated to empowering
              others
            </p>
          </div>
        </div>
      </section>
    </Container>
  );
};

export default Home;
