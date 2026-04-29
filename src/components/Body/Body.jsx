import profilePic from "../../assets/image/profilePic.jpg";
import { useInView } from "react-intersection-observer";
import ProjectCard from "./ProjectCard";
import AboutMe from "./AboutMe";
import Contact from "./Contact";
import IlearnAcademy from "../../assets/ilearnAcademy.png";
import HagioCare from "../../assets/HagioCare.png"
function Body() {
  const { ref: introRef, inView: introVeiw } = useInView({ threshold: 0.2 });
  const { ref: projectRef, inView: projectVeiw } = useInView({
    threshold: 0.2,
  });
  return (
    <>
      <div
        className="w-full mt-40 "
        ref={introRef}
        style={{
          opacity: introVeiw ? 1 : 0,
          transform: introVeiw ? "translateX(0)" : "translateX(-100px)",
          transition: "all 0.6s ease-out",
        }}
      >
        <img
          src={profilePic}
          alt="profile pic"
          className="rounded-img mx-auto transition-all"
        />
        <button className="mx-auto block my-6  py-3 px-4 rounded-2xl border shadow-sm cursor-pointer">
          Frontend Developer
        </button>

        <p className="mx-auto w-4/5">
          I build great, accessible, responsive, SEO-friendly web app using
          React.js, HTML, CSS, Javascript, Git and Tailwindcss. i have 2+ years
          of experience I am passionate about creating smooth user interfaces,
          maintaining excellent UI/UX, and writing clean, maintainable code. I
          craft modern user experiences
        </p>
        <div className="flex w-full items-center justify-center space-x-4">
          <a href="#contact">
            <button className="bg-slate-900  my-6 py-3 px-4 rounded-2xl border shadow-sm cursor-pointer text-white hover:-translate-y-1 transition-all ease-in-out">
              Get In Touch
            </button>
          </a>

          <button
            className="my-6 bg-slate-100 py-3 px-4 rounded-2xl border shadow-sm cursor-pointer hover:-translate-y-1 transition-all ease-in-out"
            onClick={() =>
              (document.location.href =
                "https://drive.google.com/file/d/1QfXFL-WB6p8xrekBoKptZKz_5TPJOBol/view")
            }
          >
            Download CV
          </button>
        </div>
      </div>
      <AboutMe />

      <h2 className="text-3xl text-center mb-4">My projects</h2>
      <div
        className="projects"
        ref={projectRef}
        style={{
          opacity: projectVeiw ? 1 : 0,
          transform: projectVeiw ? `translateY(0px)` : "translateY(10px)",
          transition: "all 0.7s",
        }}
      >
        <ProjectCard
          imgURL={IlearnAcademy}
          desTitle="Ilearn Academy"
          des="A study website for a client, it main aim is to provide access to exams past questions using aloc API"
          Link={
            <a
              href="https://ilearnacademyprototype.netlify.app/"
              target="_blank"
            >
              View Site
            </a>
          }
        />

        <ProjectCard
          imgURL={HagioCare}
          desTitle="HagioCare"
          des="A  website built to create awareness about Hygiene, I collaborated with a few others in create this website"
          Link={
            <a
              href="https://excell-ent.github.io/HagioCare"
              target="_blank"
            >
              View Site
            </a>
          }
        />
        <br />
        <br />
      </div>
      <Contact />
      <footer className="text-center mt-10 mb-2">
        &copy; {new Date().getFullYear()} Excellent All rights reserved
      </footer>
    </>
  );
}

export default Body;
