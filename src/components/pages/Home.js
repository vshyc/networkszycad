import { Link } from 'react-router-dom';
import Header from './Common/Header';
import img from '../assets/img/header-bg.jpg';
import SEO from '../Common/SEO';
import { SOCIAL_LINKS } from '../../config/constants';

const Home = () => {
  return (
    <div>
      <SEO
        title="Lead Test Automation Engineer"
        description="Darek Szyca, Lead Test Automation Engineer and Team Lead at EPAM Systems. Java, test architecture, CI/CD, mentoring and technical training."
        url="/"
        keywords="Dariusz Szyca, Lead Test Automation Engineer, Team Lead, Java, Playwright, Selenium, CI/CD"
      />
      <Header
        title="Hello, I'm Darek Szyca"
        subtitle="Lead Test Automation Engineer"
        buttonText="View my CV"
        link="/CV"
        showButton={true}
        img={img}
      />
      <section className="page-section" id="summary">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 mx-auto">
              <h2 className="section-heading">
                I build test automation that teams trust, and help engineers grow into building it
                themselves.
              </h2>
              <p className="large">
                I&apos;m a Lead Software Test Automation Engineer and Team Lead at EPAM Systems. I
                design automation frameworks, set quality strategy and lead a team with five
                developers. As a Resource Manager, I also support people&apos;s careers.
              </p>
              <p className="large">
                In my current role, test execution time is down 20% and test coverage is up 25%.
              </p>
              <p className="large">
                Since 2020 I&apos;ve been a Java trainer at Software Development Academy, guiding
                career-changers into their first tech jobs. I know that path well: in 2018 I moved
                from working as an electrician to software testing.
              </p>
              <p className="large">
                <Link to="/CV">Experience and skills</Link>
                {' · '}
                <Link to="/about">My journey</Link>
                {' · '}
                <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
