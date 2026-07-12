import {
  FaGitAlt,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJava,
  FaPython,
} from "react-icons/fa";

import { IoLogoJavascript } from "react-icons/io5";
import { SiSpringboot } from "react-icons/si";
import { BiLogoPostgresql } from "react-icons/bi";
import { BsTypescript } from "react-icons/bs";

function Skills() {
  const skills = [
    {
      name: "Git",
      icon: FaGitAlt,
    },
    {
      name: "HTML",
      icon: FaHtml5,
    },
    {
      name: "CSS",
      icon: FaCss3Alt,
    },
    {
      name: "JavaScript",
      icon: IoLogoJavascript,
    },
    {
        name: "TypeScript",
        icon: BsTypescript,
    },
    {
      name: "React",
      icon: FaReact,
    },
    {
        name: "Java",
        icon: FaJava,
    },
    {
        name: "SpringBoot",
        icon: SiSpringboot,
    },
    {
        name: "PostgreSQL",
        icon: BiLogoPostgresql,
    },
    {
        name: "Python",
        icon: FaPython,
    },
  ];

  return (
    <section id="skills" className="px-6 py-20 lg:px-20">
      <h2 className="mb-10 text-center text-4xl">
        My <span className="font-bold">Skills</span>
      </h2>

      <ul className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
        {skills.map((skill) => {
          const Icon = skill.icon;

          return (
            <li
              key={skill.name}
              className="flex min-h-36 flex-col items-center justify-center gap-4 border-2 border-black transition duration-300 hover:-translate-y-2 hover:bg-black hover:text-white"
            >
              <Icon className="text-5xl" />
              <span className="font-semibold">{skill.name}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default Skills;