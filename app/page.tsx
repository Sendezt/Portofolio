export default function Home() {
  return (
    <>
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 border-b border-[#e2e7ff] bg-white/85 backdrop-blur-xl shadow-sm transition-all duration-300">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-5 py-4 md:px-12">
          <a
            className="text-lg font-semibold uppercase tracking-[0.24em] text-[#131b2e]"
            href="#home"
          >
            Lark Portofolio
          </a>
          <div className="hidden md:flex items-center gap-8 text-sm text-[#434655]">
            <a
              className="font-medium text-[#131b2e] border-b-2 border-[#2563eb] pb-1"
              href="#home"
            >
              Home
            </a>
            <a className="hover:text-[#2563eb] transition-colors" href="#about">
              About
            </a>
            <a
              className="hover:text-[#2563eb] transition-colors"
              href="#experience"
            >
              Experience
            </a>
            <a
              className="hover:text-[#2563eb] transition-colors"
              href="#projects"
            >
              Projects
            </a>
            <a
              className="hover:text-[#2563eb] transition-colors"
              href="#skills"
            >
              Skills
            </a>
            <a
              className="hover:text-[#2563eb] transition-colors"
              href="#contact"
            >
              Contact
            </a>
          </div>
          <button className="hidden md:inline-flex items-center gap-2 rounded-full bg-[#2563eb] px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90">
            Resume
            <span className="material-symbols-outlined text-[18px]">
              download
            </span>
          </button>
          <button className="md:hidden text-[#131b2e]">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </nav>

      <main className="mx-auto max-w-[1200px] px-5 md:px-12 pt-28 pb-20 space-y-[120px] overflow-x-hidden text-[#434655]">
        {/* 1. Hero Section */}
        <section
          id="home"
          className="grid gap-10 lg:grid-cols-[1.2fr_0.9fr] lg:items-center"
        >
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.24em] text-[#2563eb]">
              Hello, I&apos;m
            </p>
            <div className="space-y-4">
              <h1 className="max-w-3xl text-[64px] font-semibold tracking-[-0.03em] text-[#131b2e] sm:text-[72px]">
                Bima Afka
              </h1>
              <p className="max-w-3xl text-[26px] leading-[1.2] text-[#434655]">
                Fresh Graduate in Informatics Engineering | Technology
                Enthusiast
              </p>
            </div>
            <p className="max-w-2xl text-base leading-8 text-[#434655]">
              A Computer Engineering graduate passionate about building scalable
              web applications. Experienced in developing fullstack solutions
              using modern technologies while focusing on clean code,
              performance, and intuitive user experiences.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                className="inline-flex items-center gap-2 rounded-full bg-[#2563eb] px-6 py-3 text-sm font-semibold text-white transition hover:shadow-[0_10px_30px_rgba(15,23,42,0.15)]"
                href="#projects"
              >
                View Projects
                <span className="material-symbols-outlined text-[18px]">
                  arrow_forward
                </span>
              </a>
              <a
                className="inline-flex items-center gap-2 rounded-full border border-[#e2e7ff] bg-white px-6 py-3 text-sm font-medium text-[#131b2e] transition hover:border-[#2563eb] hover:text-[#2563eb]"
                href="#"
              >
                Download CV
                <span className="material-symbols-outlined text-[18px]">
                  description
                </span>
              </a>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <div className="relative h-80 w-80 overflow-hidden rounded-[1.5rem] border-4 border-white bg-[#f2f3ff] shadow-2xl sm:h-[28rem] sm:w-[28rem]">
              <div className="absolute inset-0 rounded-[1.5rem] bg-[#2563eb]/10 blur-3xl" />
              <img
                className="relative h-full w-full object-cover"
                alt="Professional portrait of a software engineer in a bright, minimalist studio setting."
                src="meguri.jpg"
              />
            </div>
          </div>
        </section>

        {/* 2. About Section */}
        <section
          id="about"
          className="grid gap-10 md:grid-cols-12 md:items-start"
        >
          <div className="md:col-span-4">
            <h2 className="text-3xl font-bold tracking-tight text-[#131b2e]">
              About Me
            </h2>
          </div>
          <div className="md:col-span-8 space-y-6 text-[#434655]">
            <p>
              I am an Informatics Engineering graduate from Dian Nuswantoro
              University (UDINUS) with a passion for building modern and
              scalable software solutions. My interests lie in software
              engineering, backend development, and designing efficient systems
              that solve real-world problems.
            </p>

            <p>
              Through academic projects and professional experience, I have
              developed fullstack web applications using modern technologies
              while applying clean architecture principles and best development
              practices. I am looking forward to contributing to a collaborative
              engineering team and continuously improving my skills.
            </p>
            <div className="rounded-[1.5rem] border border-[#e2e7ff] bg-white p-8 shadow-sm">
              <h3 className="text-xl font-semibold text-[#131b2e] mb-4">
                Core Strengths
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex items-center gap-3 text-[#434655]">
                  <span className="material-symbols-outlined text-[#2563eb]">
                    check_circle
                  </span>
                  Analytical Problem Solving
                </div>

                <div className="flex items-center gap-3 text-[#434655]">
                  <span className="material-symbols-outlined text-[#2563eb]">
                    check_circle
                  </span>
                  Clean Code & Maintainability
                </div>

                <div className="flex items-center gap-3 text-[#434655]">
                  <span className="material-symbols-outlined text-[#2563eb]">
                    check_circle
                  </span>
                  Backend Development
                </div>

                <div className="flex items-center gap-3 text-[#434655]">
                  <span className="material-symbols-outlined text-[#2563eb]">
                    check_circle
                  </span>
                  Effective Communication
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Experience Section */}
        <section id="experience" className="space-y-10">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-[#131b2e]">
              Experience
            </h2>
          </div>

          <div className="relative rounded-[1.5rem] border border-[#e2e7ff] bg-white p-8 shadow-sm sm:p-10">
            <div className="absolute left-6 top-8 h-4 w-4 rounded-full bg-[#2563eb] shadow-lg"></div>

            <div className="space-y-4 pl-10 sm:pl-14">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-2xl font-semibold text-[#131b2e]">
                    Software Engineer Intern
                  </h3>

                  <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-[#737686]">
                    <span className="material-symbols-outlined text-base">
                      business
                    </span>
                    PT Jasa Raharja
                    <span className="mx-2 text-[#737686]">•</span>
                    <span className="material-symbols-outlined text-base">
                      calendar_month
                    </span>
                    August 2025 - October 2025
                  </p>
                </div>
              </div>

              <p className="max-w-3xl text-[#434655] leading-8">
                Developed a fullstack internal dashboard application to
                centralize data from multiple Google Sheets into a single web
                platform, allowing employees to access information more
                efficiently. Built the frontend using Next.js and developed
                backend services with Express.js, utilizing MySQL and Prisma ORM
                for database management. Integrated Google Cloud APIs to
                retrieve and synchronize data from Google Sheets.
              </p>

              <div className="flex flex-wrap gap-2">
                {[
                  "Next.js",
                  "Express.js",
                  "MySQL",
                  "Prisma ORM",
                  "Google Cloud API",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#e2e7ff] bg-[#f2f3ff] px-3 py-1 text-sm text-[#434655]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Projects Section */}
        <section id="projects" className="space-y-10">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-[#131b2e]">
              Featured Work
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <article className="group overflow-hidden rounded-[1.5rem] border border-[#e2e7ff] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(15,23,42,0.05)]">
              <div className="relative h-64 overflow-hidden bg-[#f2f3ff]">
                <img
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  alt="Finance management dashboard interface."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCb1ecM1hK8aDQlkrYipaLRcdfSplrMrejX-a1sXrjCahUeqWAO_xzXKHyd2GX5Ck9KlTXInJpiWx163qMtiim9S2jv1YZ_NAddZM9cDcoLLS5sYqWti_DVBbgFPNU8XyrEdmz8kFP2i4oBHxtNMqZGCeooOATB9Dbi-jpraGhf9C4OsF_2xQV6BYl2q7CGnU5jthnrHFke_Uet5CQ94I8IyP8HRWjsI_aKuOVhAwSaHlLD5ekXwsUP"
                />
              </div>

              <div className="p-6 md:p-8">
                <h3 className="text-2xl font-semibold text-[#131b2e] mb-3">
                  Financecibination
                </h3>

                <p className="text-[#434655] mb-6 leading-7">
                  A personal finance management application that helps users
                  track and organize transactions across multiple bank accounts
                  in one centralized platform. Provides financial summaries and
                  expense tracking features to help users monitor their spending
                  habits and manage their finances more effectively.
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {["React.js", "Express.js", "Tailwind CSS", "Supabase"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#e2e7ff] bg-[#f2f3ff] px-3 py-1 text-sm text-[#434655]"
                      >
                        {tag}
                      </span>
                    ),
                  )}
                </div>

                <div className="flex flex-wrap gap-4 border-t border-[#e2e7ff] pt-4 text-sm text-[#434655]">
                  <a
                    className="inline-flex items-center gap-2 transition hover:text-[#2563eb]"
                    href="https://github.com/rznive/FE-Financecibination"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      code
                    </span>
                    GitHub
                  </a>

                  <a
                    className="inline-flex items-center gap-2 transition hover:text-[#2563eb]"
                    href="https://fe-financecibination.vercel.app/"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      open_in_new
                    </span>
                    Live Demo
                  </a>
                </div>
              </div>
            </article>

            <article className="group overflow-hidden rounded-[1.5rem] border border-[#e2e7ff] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(15,23,42,0.05)]">
              <div className="relative h-64 overflow-hidden bg-[#f2f3ff]">
                <img
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  alt="Healthcare management system dashboard interface."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuArjgfiVib97Ph4fbS-n9CtRiNNiBxGa0ETwkdGKkrH83ID8ZS-rKVyXUtm3vqEVkbkPNw0yfA87TZ8odFrgNPeqw4pXLnCaiD442FWbQ1ryXAeoWqCxIBhOeK60LtIfFt25PIc-fAAWYp_XzoLSh4hROnF5tVwpLVc3RnjYLoFoBkTRt6yMW5z-L4rwNXkrLOcFS41zFmLL1ubmRQU4cwiOGKUic--YHw2P0AVdJ6cLJgf_jTan8oe"
                />
              </div>

              <div className="p-6 md:p-8">
                <h3 className="text-2xl font-semibold text-[#131b2e] mb-3">
                  Bengtix
                </h3>

                <p className="text-[#434655] mb-6 leading-7">
                  A healthcare management platform designed to streamline
                  polyclinic operations by managing patient data, medical
                  services, and administrative workflows in a centralized
                  system. Built to improve data organization and accessibility
                  for healthcare staff.
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {["Laravel", "Tailwind", "MySQL", "Prisma"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#e2e7ff] bg-[#f2f3ff] px-3 py-1 text-sm text-[#434655]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4 border-t border-[#e2e7ff] pt-4 text-sm text-[#434655]">
                  <a
                    className="inline-flex items-center gap-2 transition hover:text-[#2563eb]"
                    href="https://github.com/Sendezt/Bengtix"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      code
                    </span>
                    GitHub
                  </a>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section
          id="skills"
          className="grid gap-10 md:grid-cols-12 md:items-start"
        >
          <div className="md:col-span-4">
            <h2 className="text-3xl font-semibold tracking-tight text-[#131b2e]">
              Skills
            </h2>
          </div>
          <div className="md:col-span-8 grid gap-4 sm:grid-cols-2">
            {[
              {
                title: "Frontend",
                list: ["React", "Next.js", "Tailwind", "TypeScript"],
              },
              {
                title: "Backend",
                list: ["Node.js", "Express", "MySQL"],
              },
            ].map((group) => (
              <div
                key={group.title}
                className="rounded-[1.5rem] border border-[#e2e7ff] bg-white p-6 shadow-sm"
              >
                <h3 className="text-xl font-semibold text-[#131b2e] mb-4">
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.list.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[#e2e7ff] bg-[#f2f3ff] px-3 py-1 text-sm text-[#434655]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. CTA Section */}
        <section className="rounded-[1.5rem] border border-[#e2e7ff] bg-[#f2f3ff] p-8 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl font-semibold tracking-tight text-[#131b2e]">
              Let&apos;s build something great.
            </h2>
            <p className="text-base leading-8 text-[#434655]">
              I&apos;m currently looking for new opportunities. Whether you have
              a question or just want to say hi, I&apos;ll try my best to get
              back to you.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:shadow-lg"
                href="#contact"
              >
                Get In Touch
                <span className="material-symbols-outlined text-[18px]">
                  mail
                </span>
              </a>
              <a
                className="inline-flex items-center gap-2 rounded-full border border-[#e2e7ff] bg-white px-6 py-3 text-sm font-medium text-[#434655] transition hover:border-[#2563eb] hover:text-[#2563eb]"
                href="#"
              >
                Download Resume
                <span className="material-symbols-outlined text-[18px]">
                  download
                </span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#e2e7ff] bg-white py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 md:flex-row md:items-center md:justify-between md:px-10">
          <p className="text-sm text-[#737686]">
            © 2026 Informatics Engineering Portfolio. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-6 text-sm text-[#434655]">
            <a
              className="hover:text-[#2563eb] transition"
              href="https://www.linkedin.com/in/bima-afka/"
            >
              LinkedIn
            </a>
            <a
              className="hover:text-[#2563eb] transition"
              href="https://github.com/Sendezt"
            >
              GitHub
            </a>
            {/* <a className="hover:text-[#2563eb] transition" href="#">
              Twitter
            </a> */}
          </div>
        </div>
      </footer>
    </>
  );
}
