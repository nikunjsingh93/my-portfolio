import { jobs, links } from "../content";
import Arrow from "../components/Arrow";
export default function Experience() {
  return (
    <section
      id="experience"
      className="experience-section section-space"
      aria-labelledby="experience-title"
    >
      <div className="shell experience-layout">
        <div>
          <p className="eyebrow">02 / EXPERIENCE</p>
          <h2 id="experience-title">
            Considered design.
            <br />
            <em>Measured impact.</em>
          </h2>
          <p className="section-intro">
            The same care I bring to personal projects, applied to the
            complexity of enterprise software.
          </p>
          <a
            className="text-link"
            href={links.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            Full experience on LinkedIn <Arrow />
          </a>
        </div>
        <div className="experience-detail">
          {jobs.map((job) => (
            <article className="job" key={job.company} aria-label={job.company}>
              <h3>
                {job.company} {job.unit && <span>/ {job.unit}</span>}
              </h3>
              <p className="role">
                <span>{job.role}</span>
                <span className="job-dates">{job.dates}</span>
              </p>
              {job.impact.map((item) => (
                <div className="impact-row" key={item.title}>
                  <strong>
                    {item.value}
                    <span>%</span>
                  </strong>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.detail}</p>
                  </div>
                </div>
              ))}
              <ul className="job-points">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
