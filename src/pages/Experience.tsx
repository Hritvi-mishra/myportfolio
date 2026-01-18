export default function Experience() {
  return (
    <main className="about-page">
      <section id="experience" className="about">
        <div className="about-left">
          <p className="eyebrow"></p>
          <h2>Projects & Experience</h2>
          <section>
            <h3>Object Identification Using Python (Mini Project)</h3>
            <p>This project uses YOLOv3 to detect objects in each video frame and Deep SORT to track those detected objects across frames. YOLOv3 provides fast and accurate object detection, while Deep SORT assigns unique IDs and maintains object identity using motion prediction and appearance features.</p>
          </section>
          

          <section>
            <h3>Mastersolis – Recruitment & Resume Builder Web Application</h3>
            <p>Built a recruitment and resume-building web application using React, TypeScript, and Vite. Implemented admin and candidate dashboards with authentication, and a resume builder/editor interface focused on reusable components and clean frontend architecture.</p>
          </section>



          <section>
            <h3>GitBounty</h3>
            <p>Worked on the frontend development of GitBounty, building responsive UI components with React and Tailwind CSS and improving overall usability.</p>
          </section>

          <section>
            <h2>Hackathons & Achievements</h2>
            <ul>
              <li>Smart India Hackathon (SIH): first in college</li>
              <li>CICADA Hackathon: Finalist</li>
              <li>Code Club: Technical Team Member</li>
            </ul>
          </section>
        </div>

        
      </section>
    </main>
  );
}
