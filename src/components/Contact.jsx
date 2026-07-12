import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { FiMail } from "react-icons/fi";

function Contact() {
  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");

    const subject = encodeURIComponent(`Portfolio message from ${name}`);

    const body = encodeURIComponent(
      `Name: ${name}
Email: ${email}

Message:
${message}`
    );

    window.location.href = `mailto:hamzaaitmansour8@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <section
      id="contact"
      className="bg-black px-6 py-20 text-white lg:px-20"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-16 text-center text-4xl">
          Contact <span className="font-bold">Me</span>
        </h2>

        <div className="grid grid-cols-1 items-start gap-14 md:grid-cols-2">
          <div>
            <h3 className="text-4xl font-bold leading-tight">
              Let&apos;s build something useful together.
            </h3>

            <p className="mt-6 max-w-md leading-relaxed text-gray-400">
              Have a project, an opportunity, or just want to talk about
              software and ideas? Send me a message.
            </p>

            <a
              href="mailto:hamzaaitmansour8@gmail.com"
              className="mt-8 flex w-fit items-center gap-3 font-semibold transition hover:opacity-60"
            >
              <FiMail className="text-2xl" />
              hamzaaitmansour8@gmail.com
            </a>

            <div className="mt-8 flex gap-4">
              <a
                href="https://github.com/hamzanadiii"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="border-2 border-white p-3 transition hover:bg-white hover:text-black"
              >
                <FaGithub className="text-2xl" />
              </a>

              <a
                href="https://linkedin.com/in/aitmansourmz"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="border-2 border-white p-3 transition hover:bg-white hover:text-black"
              >
                <FaLinkedin className="text-2xl" />
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="name"
                className="mb-2 block font-semibold"
              >
                Name
              </label>

              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Your name"
                className="w-full border-2 border-white bg-black px-4 py-3 text-white outline-none placeholder:text-gray-500 focus:bg-white focus:text-black"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-2 block font-semibold"
              >
                Email
              </label>

              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="your@email.com"
                className="w-full border-2 border-white bg-black px-4 py-3 text-white outline-none placeholder:text-gray-500 focus:bg-white focus:text-black"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-2 block font-semibold"
              >
                Message
              </label>

              <textarea
                id="message"
                name="message"
                rows="6"
                required
                placeholder="Tell me about your idea..."
                className="w-full resize-none border-2 border-white bg-black px-4 py-3 text-white outline-none placeholder:text-gray-500 focus:bg-white focus:text-black"
              />
            </div>

            <button
              type="submit"
              className="w-full cursor-pointer border-2 border-white bg-white px-6 py-3 font-semibold text-black transition hover:bg-black hover:text-white"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;