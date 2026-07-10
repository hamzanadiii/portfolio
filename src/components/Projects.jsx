import { FiExternalLink } from "react-icons/fi";

function Projects() {
  const projects = [
    {
      number: "01",
      title: "Crypto Screener Application",
      description:
        "A cryptocurrency dashboard that helps users explore market data, track prices, and discover useful information through a clean interface.",
      image: "/images/projects/crypto-project.jpg",
      link: "https://your-project-link.com",
    },
    {
      number: "02",
      title: "Euphoria — Ecommerce Website",
      description:
        "A modern ecommerce interface built to provide a simple shopping experience with product browsing, categories, and responsive layouts.",
      image: "/images/projects/ecommerce-project.jpg",
      link: "https://your-project-link.com",
    },
    {
      number: "03",
      title: "Blog Website",
      description:
        "A responsive blog platform designed for publishing articles through a clean, readable, and visually structured interface.",
      image: "/images/projects/blog-project.jpg",
      link: "https://your-project-link.com",
    },
  ];

  return (
    <section
      id="projects"
      className="bg-white px-6 py-20 text-black lg:px-20"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-20 text-center text-4xl">
          My <span className="font-bold">Projects</span>
        </h2>

        <div className="space-y-24">
          {projects.map((project, index) => (
            <article
              key={project.number}
              className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-16"
            >
              <div className={index % 2 !== 0 ? "md:order-2" : ""}>
                <img
                  src={project.image}
                  alt={project.title}
                  className="aspect-[4/3] w-full rounded-lg border border-black object-cover"
                />
              </div>

              <div className={index % 2 !== 0 ? "md:order-1" : ""}>
                <span className="text-4xl font-bold">
                  {project.number}
                </span>

                <h3 className="mt-5 text-2xl font-bold">
                  {project.title}
                </h3>

                <p className="mt-5 max-w-lg leading-relaxed text-gray-600">
                  {project.description}
                </p>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 border-b border-black pb-1 transition hover:opacity-50"
                >
                  View project
                  <FiExternalLink />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;