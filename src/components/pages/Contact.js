import SEO from '../Common/SEO';
import { SITE_CONFIG, SOCIAL_LINKS } from '../../config/constants';

const Contact = () => {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact Dariusz Szyca',
    url: `${SITE_CONFIG.url}/contact`,
    mainEntity: {
      '@type': 'Person',
      name: 'Dariusz Szyca',
      email: SITE_CONFIG.email,
      sameAs: [SOCIAL_LINKS.linkedin, SOCIAL_LINKS.github],
    },
  };

  return (
    <>
      <SEO
        title="Contact"
        description="Contact Darek Szyca about test automation, QA leadership or moving into IT."
        url="/contact"
        keywords="Contact Dariusz Szyca, Lead Test Automation Engineer, QA leadership"
        structuredData={structuredData}
      />
      <section className="page-section">
        <div className="container text-center">
          <h2 className="section-heading text-uppercase">Contact</h2>
          <p className="large">
            Happy to talk about test automation, QA leadership or moving into IT. Email me or
            send a message on LinkedIn.
          </p>
          <a className="btn btn-primary btn-xl" href={`mailto:${SITE_CONFIG.email}`}>
            {SITE_CONFIG.email}
          </a>
          <p className="mt-4">
            <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer">
              Message me on LinkedIn
            </a>
            {' · '}
            <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer">
              See my code on GitHub
            </a>
          </p>
        </div>
      </section>
    </>
  );
};

export default Contact;
