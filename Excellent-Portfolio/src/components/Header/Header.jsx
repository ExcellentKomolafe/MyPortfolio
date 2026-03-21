import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faXTwitter,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import { useInView } from "react-intersection-observer";
export default function Header() {
  const { ref: navRef, inView: navBar } = useInView({ threshold: 0.2 });
  return (
    <header>
      <div className="bg-linear-to-br from-pink-300/50 to-sky-600/50 shadow-2xl w-fit py-6 px-8 rounded-2xl flex space-x-2.5 fixed top-4 left-1/2 transform  -translate-x-1/2 z-50 backdrop-blur-xl"
        ref={navRef}
        style={{
          opacity: navBar ? 1 : 0,
          transform: navBar ? " rotate(0deg)" : "rotate(80deg)",
          transition: "all 0.6s ease-out",
        }}
      >
        <span>
          <a
            href="https://x.com/Excellent67144?t=6SDp6kMPSmk-Kj2H_dTgnw&s=09"
            className=""
          >
            <FontAwesomeIcon icon={faXTwitter} size="2x" color="black" />
          </a>
        </span>
        <span className="">
          <a href="https://github.com/ExcellentKomolafe" className="">
            <FontAwesomeIcon icon={faGithub} size="2x" color="black" />
          </a>
        </span>
        <span className="">
          <a
            href="https://www.linkedin.com/in/ayoola-komolafe-b0871230a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
            className=""
          >
            <FontAwesomeIcon icon={faLinkedin} size="2x" color="#black" />
          </a>
        </span>
      </div>
    </header>
  );
}
