export default function Contact() {
  return (
    <main className="about-page">
      <section id="contact" className="about">
        <div className="about-left">
          <p className="eyebrow"></p>
          <h2>Get in touch</h2>

          <p>
            I&apos;m open to internships, collaborations, and freelance frontend
            work. Below are the best ways to reach me based on what you&apos;d like to
            discuss.
          </p>

          <div className="about-grid" style={{ marginTop: '1rem' }}>
            <div className="about-block">
              <h3>Email</h3>
              <p>
                For direct messages, proposals, or quick questions 
                <br />
                <a href="mailto:mishrahritvi@gmail.com">mishrahritvi@gmail.com</a>
              </p>
              <p style={{ marginTop: '0.5rem' }}>
                <a className="btn primary" href="mailto:mishrahritvi@gmail.com">Email Me</a>
              </p>
            </div>

            <div className="about-block">
              <h3>Professional Profiles</h3>
              <p>
                <a href="https://www.linkedin.com/in/hritvi-mishra-280bb42b0?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noreferrer">LinkedIn</a>
                <br />
                <a href="https://github.com/Hritvi-mishra" target="_blank" rel="noreferrer">GitHub</a>
              </p>
              <p style={{ marginTop: '0.5rem' }}>
                <a className="btn" href="https://github.com/Hritvi-mishra" target="_blank" rel="noreferrer">View GitHub</a>
                <a className="btn" href="https://www.linkedin.com/in/hritvi-mishra-280bb42b0?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noreferrer">View LinkedIn</a>
              </p>
            </div>
          </div>

          <section style={{ marginTop: '1.25rem' }}>
            <h3>Location</h3>
            <p>Bangalore, India ,open to remote roles and relocations depending on the opportunity.</p>
          </section>
        </div>

        
      </section>
    </main>
  );
}
