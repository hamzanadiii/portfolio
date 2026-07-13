import { FaGithub, FaLinkedin } from "react-icons/fa6";
import HeroImage from "../assets/hero.png";

function Hero() {
  return (
    <section className="grid min-h-screen grid-cols-1 items-center gap-12 px-6 py-16 md:grid-cols-2 lg:px-20">
      <div>
        <p className="mb-4 text-sm">
          Data Science & AI Student{" "}
          <span className="font-bold">• Full-Stack Developer</span>
        </p>

        <h1 className="text-4xl leading-tight md:text-5xl">
          Hi, I'm <span className="font-bold">Hamza</span>. I build{" "}
          <span className="font-bold">clean</span> web experiences.
        </h1>

        <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-600">
          I'm learning software engineering by building real projects. I like
          turning messy ideas into simple, useful products.
        </p>

        <div className="mt-8 flex gap-4">
          <a
            href="https://github.com/hamzanadiii"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Hamza's GitHub profile"
            className="border-2 border-black p-2 transition hover:-translate-y-1 hover:bg-black hover:text-white"
          >
            <FaGithub className="text-3xl" />
          </a>

          <a
            href="https://linkedin.com/in/aitmansourmz"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Hamza's LinkedIn profile"
            className="border-2 border-black p-2 transition hover:-translate-y-1 hover:bg-black hover:text-white"
          >
            <FaLinkedin className="text-3xl" />
          </a>
        </div>
      </div>

        <div className="flex justify-center md:justify-end">
            <div className="h-[520px] w-full max-w-[460px] overflow-hidden rounded-3xl">
            <img
                src={HeroImage}
                alt="Portrait of Hamza"
                className="h-full w-full object-cover object-[center_20%]"
            />
        </div>
        </div>
    </section>
  );
}

export default Hero;