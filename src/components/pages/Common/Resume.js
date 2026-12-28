import PropTypes from 'prop-types';
import SEO from '../../Common/SEO';
import { SOCIAL_LINKS } from '../../../config/constants';

const Resume = ({ data }) => {
  return (
    <>
      <SEO
        title="CV"
        description="CV of Darek Szyca, Lead Test Automation Engineer and Team Lead at EPAM Systems, previously at Amazon. Experience, skills and certificates."
        url="/CV"
        keywords="CV, Resume, Dariusz Szyca, Lead Test Automation Engineer, Team Lead, Java, Playwright, Selenium"
      />
      <section className="page-section resume" id="resume">
        <div className="container">
          <h1>Darek Szyca</h1>
          {!data ? (
            <p>
              The CV could not be loaded. You can see my experience on{' '}
              <a href={SOCIAL_LINKS.linkedin}>LinkedIn</a>.
            </p>
          ) : (
            <>
              <p className="lead">{data.summary}</p>

              <h2>Experience</h2>
              {data.work.map((job) => (
                <div className="resume-job" key={`${job.company}-${job.years}`}>
                  <h3>{job.title}</h3>
                  <p className="text-muted">
                    {job.company} &bull; {job.years}
                  </p>
                  {job.highlights.length > 0 && (
                    <ul>
                      {job.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}

              <h2>Skills</h2>
              {data.skills.map(({ group, items }) => (
                <p key={group}>
                  <strong>{group}:</strong> {items.join(', ')}
                </p>
              ))}

              <h2>Certificates</h2>
              <ul>
                {data.certificates.map((cert) => (
                  <li key={cert.name}>
                    {cert.name}, {cert.issuer} ({cert.date})
                  </li>
                ))}
              </ul>
              <p>
                <a
                  href={`${SOCIAL_LINKS.linkedin}details/certifications/`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  All certificates on LinkedIn
                </a>
              </p>

              <h2>Education</h2>
              <ul>
                {data.education.map((edu) => (
                  <li key={edu.school}>
                    {edu.school} ({edu.graduated})
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>
    </>
  );
};

Resume.propTypes = {
  data: PropTypes.shape({
    summary: PropTypes.string.isRequired,
    work: PropTypes.arrayOf(
      PropTypes.shape({
        company: PropTypes.string.isRequired,
        title: PropTypes.string.isRequired,
        years: PropTypes.string.isRequired,
        highlights: PropTypes.arrayOf(PropTypes.string).isRequired,
      })
    ).isRequired,
    skills: PropTypes.arrayOf(
      PropTypes.shape({
        group: PropTypes.string.isRequired,
        items: PropTypes.arrayOf(PropTypes.string).isRequired,
      })
    ).isRequired,
    certificates: PropTypes.arrayOf(
      PropTypes.shape({
        name: PropTypes.string.isRequired,
        issuer: PropTypes.string.isRequired,
        date: PropTypes.string.isRequired,
      })
    ).isRequired,
    education: PropTypes.arrayOf(
      PropTypes.shape({
        school: PropTypes.string.isRequired,
        graduated: PropTypes.string.isRequired,
      })
    ).isRequired,
  }),
};

export default Resume;
