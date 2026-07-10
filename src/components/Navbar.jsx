import { IoDownloadOutline } from "react-icons/io5";

function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 md:px-8">
      <a href="#home" aria-label="Go to homepage">
        <h1 className="text-2xl font-bold">
          H<span>.</span>
        </h1>
      </a>

      <ul className="hidden items-center gap-8 font-semibold md:flex">
        <li>
          <a className="transition hover:opacity-50" href="#about">
            About Me
          </a>
        </li>

        <li>
          <a className="transition hover:opacity-50" href="#skills">
            Skills
          </a>
        </li>

        <li>
          <a className="transition hover:opacity-50" href="#projects">
            Projects
          </a>
        </li>

        <li>
          <a className="transition hover:opacity-50" href="#contact">
            Contact Me
          </a>
        </li>
      </ul>

      <a
        href="/Hamza-Ait-Mansour-Resume.pdf"
        download
        className="flex items-center gap-2 rounded-md border-2 border-black bg-black px-4 py-2 text-white transition hover:bg-white hover:text-black"
      >
        Resume
        <IoDownloadOutline className="text-xl" />
      </a>
    </nav>
  );
}

export default Navbar;