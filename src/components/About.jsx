import AboutImage from "../assets/about.png"

function About() {
  return (
    <section id="about" className="bg-black px-6 py-20 text-white lg:px-20">
      <div className="mb-14 text-center">
        <h2 className="text-4xl">
          About <span className="font-bold">Me</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
        <div className="h-[520px] w-full max-w-md overflow-hidden border-2 border-white">
            <img
                src={AboutImage}
                alt="Hamza working on a project"
                className="h-full w-full origin-top-left scale-[1.12] object-cover object-top"
            />
        </div>

        <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-gray-400">
                A little about me
            </p>

        <div className="mt-8 max-w-2xl space-y-6 text-lg leading-relaxed text-gray-300">
            <p>
                I&apos;m a Data Science and Artificial Intelligence student from Morocco,
                with a growing obsession for software engineering and creating things
                that actually work.
            </p>

            <p>
                I&apos;m not the kind of person who learns best by watching endless
                tutorials. I need to build, make mistakes, break something, get annoyed,
                and then understand why it failed. That&apos;s how most of my real
                learning happens.
            </p>

            <p>
                I enjoy turning rough ideas into simple products, whether that means
                designing an interface, writing the logic behind it, or spending hours
                fixing one stupid bug.
            </p>

            <p>
                Right now, I&apos;m focused on becoming a stronger full-stack developer
                while developing my skills in data and AI. I still have a lot to learn,
                but I&apos;m serious about improving and building work I can genuinely be
                proud of.
            </p>

            <p>
                Outside of code, I&apos;m someone who enjoys music, good conversations,
                creative ideas, and questioning how things works.
            </p>
        </div>
        </div>
      </div>
    </section>
  );
}

export default About;