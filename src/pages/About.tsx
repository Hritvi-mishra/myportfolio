export default function About() {
  return (
    <main className="about-page">
      <section id="about" className="about">
        <div className="about-left">
          <p className="eyebrow"></p>
          <h2>Hey, I'm Hritvi</h2>

          <p>
           Computer Science undergraduate with a strong interest in front-end development. I enjoy experimenting with UI/UX, learning through iteration, and enhancing academic projects to resemble real-world products with clean design and usability in mind.
          </p>

          <div className="about-grid">
            <div className="about-block">
              <h3>What I do</h3>
              <p>
                Build small web apps, experiment with layouts, obsess over spacing, and turn “just a project” into a portfolio-worthy experience.
              </p>
            </div>

            <div className="about-block">
              <h3>What I&apos;m learning</h3>
              <p>
                Focusing on React, component-driven architecture, cleaner CSS, and writing maintainable, future-proof code.
              </p>
            </div>
          </div>

          <div className="skills">
            <p className="skills-label">Tech I vibe with</p>
            <ul className="skills-list">
              <li>Frontend: HTML, CSS, JavaScript, React, TypeScript, Figma, Canva</li>
              <li>Programming: Python, C++/C, Java, Data Structures and Algorithms</li>
              <li>Database: MySQL, MongoDB</li>
              <li>Tools: VS Code, Git, GitHub, Linux, MS-365</li>
            </ul>
          </div>
        </div>

        {/* RIGHT CARD */}
        <aside className="about-card">
          <h3>Open to collabs</h3>
          <p>
            Open to Internships, UI enhancements, and constructive feedback exchanges. I enjoy refining ideas and turning early concepts into polished, functional designs.
          </p>

          <ul className="about-facts">
            <li>Currently balancing college life while refining frontend skills one div at a time.</li>
            <li>Thrives under pressure, with a knack for producing refined work on short timelines.</li>
            <li>Focused on consistently shipping projects and following through on ideas.</li>
          </ul>
        </aside>
      </section>
    </main>
  );
}
