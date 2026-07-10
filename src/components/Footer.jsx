import { FaGithub, FaLinkedin } from "react-icons/fa6";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-800 bg-black px-6 py-8 text-white lg:px-20">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
        
        <a href="#home" aria-label="Go back to the homepage">
          <h2 className="text-2xl font-bold">H.</h2>
        </a>

        <ul className="flex flex-wrap justify-center gap-6 text-sm">
          <li>
            <a href="#about" className="transition hover:opacity-50">
              About
            </a>
          </li>

          <li>
            <a href="#skills" className="transition hover:opacity-50">
              Skills
            </a>
          </li>

          <li>
            <a href="#projects" className="transition hover:opacity-50">
              Projects
            </a>
          </li>

          <li>
            <a href="#contact" className="transition hover:opacity-50">
              Contact
            </a>
          </li>
        </ul>

        <div className="flex gap-4">
          <a
            href="https://github.com/hamzanadiii"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="transition hover:opacity-50"
          >
            <FaGithub className="text-2xl" />
          </a>

          <a
            href="https://linkedin.com/in/aitmansourmz"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="transition hover:opacity-50"
          >
            <FaLinkedin className="text-2xl" />
          </a>
        </div>
      </div>

      <p className="mx-auto mt-8 max-w-6xl text-center text-sm text-gray-500">
        © {currentYear} Hamza. Built with React and stubbornness.
      </p>
    </footer>
  );
}

export default Footer;