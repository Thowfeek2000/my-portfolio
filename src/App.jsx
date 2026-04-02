// import React from "react";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "./style.css";
// import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

// export default function App() {
//   return (
//     <div className="portfolio-bg">
//       {/* NAVBAR */}
//       <nav className="navbar navbar-expand-lg navbar-dark fixed-top premium-nav">
//         <div className="container">
//           {/* Removed the brand name MTR */}
//           <button
//             className="navbar-toggler"
//             type="button"
//             data-bs-toggle="collapse"
//             data-bs-target="#navbarNav"
//           >
//             <span className="navbar-toggler-icon"></span>
//           </button>

//           <div className="collapse navbar-collapse" id="navbarNav">
//             <ul className="navbar-nav ms-auto fw-semibold">
//               <li className="nav-item">
//                 <a className="nav-link" href="#about">
//                   About
//                 </a>
//               </li>
//               <li className="nav-item">
//                 <a className="nav-link" href="#experience">
//                   Experience
//                 </a>
//               </li>
//               <li className="nav-item">
//                 <a className="nav-link" href="#skills">
//                   Skills
//                 </a>
//               </li>
//               <li className="nav-item">
//                 <a className="nav-link" href="#languages">
//                   Languages
//                 </a>
//               </li>
//               <li className="nav-item">
//                 <a className="nav-link" href="#projects">
//                   Projects
//                 </a>
//               </li>
//               <li className="nav-item">
//                 <a className="nav-link" href="#awards">
//                   Awards
//                 </a>
//               </li>
//               <li className="nav-item">
//                 <a className="nav-link" href="#contact">
//                   Contact
//                 </a>
//               </li>
//             </ul>
//           </div>
//         </div>
//       </nav>

//       {/* HERO SECTION */}
//       <header className="hero-container container" id="hero">
//         <div className="row align-items-center">
//           <div className="col-md-7">
//             <h1 className="fw-bold display-4 text-white hero-name">
//               Mohamed Thowfeek Rahman
//             </h1>
//             <h3 className="fw-semibold text-primary mb-3 hero-title">
//               Full Stack Developer
//             </h3>

//             <p className="text-light mb-4 hero-description">
//               I build modern, scalable, user-centric web applications using{" "}
//               <strong>React.js, Django, Python, and MySQL.</strong>
//             </p>

//             <a href="#contact" className="btn btn-primary btn-lg me-3">
//               Hire Me
//             </a>
//             <a
//               href="https://github.com/Thowfeek2000"
//               target="_blank"
//               className="btn btn-outline-light btn-lg"
//             >
//               View GitHub
//             </a>
//           </div>

//           <div className="col-md-5 text-center mt-4 mt-md-0">
//             <img
//               src="/profile.png"
//               alt="profile"
//               className="profile-img shadow"
//             />
//           </div>
//         </div>
//       </header>

//       {/* ABOUT SECTION */}
//       <section id="about" className="section container">
//         <h2 className="section-title">About Me</h2>
//         <p className="text-light fs-5 about-description">
//           I have 3+ years of experience delivering end-to-end full stack
//           solutions. I focus on performance, clean code, UI/UX, and scalable
//           backend systems. I am passionate about creating modern web
//           applications that provide seamless user experiences and efficient
//           backend performance. My expertise spans React.js, Django, Python, REST
//           APIs, and MySQL, allowing me to build robust and maintainable
//           applications. I enjoy collaborating with cross-functional teams to
//           deliver high-quality software solutions and continuously learning new
//           technologies to stay at the forefront of the industry.
//           Problem-solving, clean architecture, and code optimization are key
//           principles I follow in every project.
//         </p>
//       </section>

//       {/* EXPERIENCE SECTION */}
//       <section id="experience" className="section container">
//         <h2 className="section-title">Experience</h2>
//         <div className="experience-card p-4 mb-4">
//           <h4>Full Stack Developer</h4>
//           <p className="mb-1">
//             <strong>Company:</strong> Vulture Lines Tech Management Pvt Ltd
//           </p>
//           <p className="mb-1">
//             <strong>Duration:</strong> 08/2022 - 10/2025
//           </p>
//           <p className="mb-1">
//             <strong>Location:</strong> Chennai, India
//           </p>
//           <p>
//             Led the end-to-end design and development of full-stack web
//             applications including HRMS, ESS, and WOW HR platforms. Developed
//             RESTful APIs using Django REST Framework ensuring secure data
//             communication. Built interactive, responsive, and reusable UI
//             components using React.js. Managed MySQL database lifecycle,
//             implemented authentication, authorization, role-based access, and
//             integrated third-party APIs. Used Git for version control and team
//             collaboration.
//           </p>
//         </div>
//       </section>

//       {/* SKILLS SECTION */}
//       <section id="skills" className="section container">
//         <h2 className="section-title">Skills</h2>
//         <div className="row g-3">
//           {[
//             "React.js",
//             "JavaScript",
//             "Python",
//             "Django",
//             "REST API",
//             "MySQL",
//             "HTML",
//             "CSS",
//             "Bootstrap",
//             "Git",
//             "API Integration",
//           ].map((skill) => (
//             <div className="col-6 col-md-3" key={skill}>
//               <div className="skill-box">{skill}</div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* LANGUAGES SECTION */}
//       <section id="languages" className="section container">
//         <h2 className="section-title">Languages</h2>
//         <div className="row g-3">
//           <div className="col-md-6 language-box">
//             <h5>English</h5>
//             <div className="stars">
//               {[...Array(4)].map((_, i) => (
//                 <FaStar key={i} color="#FFD700" />
//               ))}
//               <FaRegStar />
//             </div>
//           </div>
//           <div className="col-md-6 language-box">
//             <h5>Tamil</h5>
//             <div className="stars">
//               {[...Array(5)].map((_, i) => (
//                 <FaStar key={i} color="#FFD700" />
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* PROJECTS SECTION */}
//       <section id="projects" className="section container">
//         <h2 className="section-title">Projects</h2>
//         <div className="row g-4">
//           {/* WoW HR Platform */}
//           <div className="col-md-6">
//             <div className="col-md-6">
//               <div className="project-card">
//                 <h4>WoW HR Platform</h4>
//                 <p>
//                   Developed complete full-stack architecture using Django
//                   (backend) and React.js (frontend). Built responsive and
//                   engaging UI aligned with WoW HR’s mission of skill
//                   development. Designed RESTful APIs and integrated them with
//                   the frontend using Axios. Managed MySQL database, relational
//                   data structures, and secure record handling. Created reusable
//                   React components, routing flows, and interactive learning
//                   modules. Enabled content publishing, event promotion, and
//                   community engagement features. Participated in deployment,
//                   debugging, maintenance, and performance optimization.
//                   Collaborated with stakeholders to translate educational goals
//                   into digital experiences.{" "}
//                   <a
//                     href="https://wowhr.in/"
//                     target="_blank"
//                     className="text-info"
//                   >
//                     Live Link
//                   </a>
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* HRMS */}
//           <div className="col-md-6">
//             <div className="project-card mb-4">
//               <h4>HRMS - Human Resource Management System</h4>
//               <p>
//                 Developed responsive UI using React.js, Bootstrap, Tailwind CSS.
//                 Integrated frontend with Django REST APIs using Axios. Created
//                 reusable UI components and global state management with React
//                 Hooks.
//               </p>
//             </div>
//             <div className="project-card">
//               <h4>ESS - Employee Self Service Platform</h4>
//               <p>
//                 Designed backend architecture and business logic using Python &
//                 Django. Developed scalable RESTful APIs using Django REST
//                 Framework. Built dynamic employee dashboards and UI interfaces
//                 using React.js. Integrated frontend and backend with Axios,
//                 ensured secure data handling.
//               </p>
//             </div>
//           </div>

//           {/* ESS */}
//           <div className="col-md-6">
//             {/* <div className="project-card">
//               <h4>ESS - Employee Self Service Platform</h4>
//               <p>
//                 Designed backend architecture and business logic using Python &
//                 Django. Developed scalable RESTful APIs using Django REST
//                 Framework. Built dynamic employee dashboards and UI interfaces
//                 using React.js. Integrated frontend and backend with Axios,
//                 ensured secure data handling.
//               </p>
//             </div> */}
//           </div>
//         </div>
//       </section>

//       {/* AWARDS SECTION */}
//       <section id="awards" className="section container">
//         <h2 className="section-title">Awards</h2>
//         <div className="row g-3">
//           <div className="col-md-6">
//             <div className="award-card p-3">
//               <img
//                 src="/profile.png"
//                 alt="Employee of the Year"
//                 className="award-img mb-2"
//               />
//               <h5>Employee of the Year</h5>
//               <p>Vulture Lines Tech Management Pvt Ltd</p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* CONTACT */}
//       <section id="contact" className="section container">
//         <h2 className="section-title">Contact</h2>
//         <p className="text-light">
//           Email:{" "}
//           <a href="mailto:thowfeek.py2000@gmail.com" className="text-info">
//             thowfeek.py2000@gmail.com
//           </a>
//         </p>
//         <p className="text-light">
//           Phone: <span className="text-info">8056675131</span>
//         </p>
//         <p>
//           <a
//             href="https://www.linkedin.com/in/mohamed-thowfeek-rahman-258834390/"
//             target="_blank"
//             className="btn btn-light"
//           >
//             LinkedIn
//           </a>
//         </p>
//       </section>

//       <footer className="footer text-center py-3">
//         <p className="text-secondary mb-0">
//           © 2025 Mohamed Thowfeek Rahman — All Rights Reserved.
//         </p>
//       </footer>
//     </div>
//   );
// }

import React, { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./style.css";
import { FaStar, FaRegStar } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

export default function App() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <div className="portfolio-bg">
      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg navbar-dark fixed-top premium-nav">
        <div className="container">
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto fw-semibold">
              {[
                "About",
                "Experience",
                "Skills",
                "Languages",
                "Projects",
                "Awards",
                "Contact",
              ].map((item) => (
                <li className="nav-item" key={item}>
                  <a className="nav-link" href={`#${item.toLowerCase()}`}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header className="hero-container container" id="hero">
        <div className="row align-items-center">
          <div className="col-md-7" data-aos="fade-right">
            <h1 className="fw-bold display-4 text-white hero-name">
              Mohamed Thowfeek Rahman
            </h1>
            <h3 className="hero-title mb-3">Full Stack Developer</h3>

            <p className="text-light hero-description">
              I build scalable web applications using{" "}
              <strong>React.js, Django, Python, MySQL</strong>
            </p>

            <a href="#contact" className="btn btn-primary btn-lg me-3">
              Hire Me
            </a>
            <a
              href="https://github.com/Thowfeek2000"
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline-light btn-lg"
            >
              GitHub
            </a>
          </div>

          <div className="col-md-5 text-center mt-4" data-aos="zoom-in">
            <img src="/profile.png" alt="profile" className="profile-img" />
          </div>
        </div>
      </header>

      {/* ABOUT */}
      <section id="about" className="section container">
        <h2 className="section-title">About Me</h2>
        <p className="about-description">
          3+ years experience in full-stack development with expertise in
          React.js, Django, REST APIs, and MySQL. I build scalable,
          performance-driven applications with clean architecture and modern UI.
        </p>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="section container">
        <h2 className="section-title">Experience</h2>
        <div className="experience-card" data-aos="fade-up">
          <h4>Full Stack Developer</h4>
          <p>
            <strong>Company:</strong> Vulture Lines Tech
          </p>
          <p>
            <strong>Duration:</strong> 08/2022 - 10/2025
          </p>
          <p>
            Developed HRMS, ESS, and WOW HR platforms with Django & React. Built
            REST APIs, secure authentication, and scalable UI systems.
          </p>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section container">
        <h2 className="section-title">Skills</h2>
        <div className="row g-3">
          {[
            "React.js",
            "JavaScript",
            "Python",
            "Django",
            "REST API",
            "MySQL",
            "Bootstrap",
            "Git",
          ].map((skill) => (
            <div className="col-6 col-md-3" key={skill}>
              <div className="skill-box">{skill}</div>
            </div>
          ))}
        </div>
      </section>

      {/* LANGUAGES */}
      <section id="languages" className="section container">
        <h2 className="section-title">Languages</h2>
        <div className="row g-3">
          <div className="col-md-6 language-box">
            <h5>English</h5>
            {[...Array(4)].map((_, i) => (
              <FaStar key={i} color="#FFD700" />
            ))}
            <FaRegStar />
          </div>

          <div className="col-md-6 language-box">
            <h5>Tamil</h5>
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} color="#FFD700" />
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section container">
        <h2 className="section-title">Projects</h2>

        <div className="row g-4">
          <div className="col-md-6" data-aos="fade-up">
            <div className="project-card">
              <h4>WoW HR Platform</h4>
              <p>
                Full-stack app using Django + React. Built APIs, UI components,
                and database systems.
              </p>
              <a href="https://wowhr.in/" target="_blank" rel="noreferrer">
                Live Link
              </a>
            </div>
          </div>

          <div className="col-md-6 d-flex flex-column gap-4">
            <div className="project-card" data-aos="fade-up">
              <h4>HRMS</h4>
              <p>
                Built UI with React, integrated APIs using Axios, and developed
                reusable components.
              </p>
            </div>

            <div className="project-card" data-aos="fade-up">
              <h4>ESS Platform</h4>
              <p>
                Backend architecture using Django, REST APIs, and dashboards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AWARDS ✅ ADDED BACK */}
      <section id="awards" className="section container">
        <h2 className="section-title">Awards</h2>

        <div className="row g-4">
          <div className="col-md-4" data-aos="zoom-in">
            <div className="award-card">
              <img src="/profile.png" alt="award" className="award-img" />
              <h5>Employee of the Year</h5>
              <p>Vulture Lines Tech</p>
            </div>
          </div>

          {/* <div className="col-md-4" data-aos="zoom-in">
            <div className="award-card">
              <img src="/profile.png" alt="award" className="award-img" />
              <h5>Best Performer</h5>
              <p>Project Excellence</p>
            </div>
          </div> */}

          <div className="col-md-4" data-aos="zoom-in">
            <div className="award-card">
              <img src="/profile.png" alt="award" className="award-img" />
              <h5>Team Star</h5>
              <p>Outstanding Contribution</p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section container">
        <h2 className="section-title">Contact</h2>
        <p>Email: thowfeek.py2000@gmail.com</p>
        <p>Phone: 8056675131</p>

        <a
          href="https://www.linkedin.com"
          className="btn btn-light"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>
      </section>

      <footer className="footer text-center py-3">
        <p>© 2025 Mohamed Thowfeek Rahman</p>
      </footer>
    </div>
  );
}