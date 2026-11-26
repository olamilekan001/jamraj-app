import React from "react";

const AboutceoSection = () => {
  return (
    <>
      <div className="hero section">
        <div className="wrap">
          <div class="hero-text">
            <p class="role">Chief Executive Officer</p>
            <h1>JAMIU OLAITAN OWODUNNI</h1>
            <p class="tagline">
              OWODUNNI has the best vision and eyes for best construction, e.g.
              "Building safe, long lasting infrastructure across Nigeria for
              over 10 years."
            </p>
          </div>
          <div className="portrait">
            <img src="" alt="" width={800} height={1000} />
          </div>
        </div>
      </div>

      <div aria-labelledby="facts-h" className="section">
        <div className="wrap">
          <h2 className="glance">AT A GLANCE</h2>
          <dl class="facts">
            <div>
              <dt>Position</dt>
              <dd>Chief Executive Officer</dd>
            </div>
            <div>
              <dt>With the company since</dt>
              <dd>2016</dd>
            </div>
            <div>
              <dt>Years in construction</dt>
              <dd>10 years</dd>
            </div>
            <div>
              <dt>Professional background</dt>
              <dd>Civil Engineer</dd>
            </div>
            <div>
              <dt>Registrations</dt>
              <dd>CAC Certificate of Company Registration</dd>
            </div>
            <div>
              <dt>Based in</dt>
              <dd>Lagos State</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="message section" aria-labelledby="msg-h">
        <div class="wrap">
          <h2 id="msg-h">A message from the CEO</h2>
          <blockquote>
            <p>
              At Jamraj Builders, we believe that every great structure begins
              with a vision, a strong foundation, and a commitment to
              excellence. As a construction company, our mission goes beyond
              building structures. We are committed to creating lasting value,
              delivering exceptional quality, and transforming our clients'
              ideas into durable, functional, and inspiring spaces. Over the
              years, we have remained focused on the principles that define our
              work: integrity, professionalism, innovation, safety, and customer
              satisfaction. We understand that every project represents an
              important investment and a dream for our clients. That is why we
              approach every assignment with dedication, attention to detail,
              and a responsibility to deliver results that stand the test of
              time. Our success is driven by the dedication of our skilled
              workforce, the trust of our clients, and the strong relationships
              we build with our partners. We continually strive to improve our
              processes, embrace modern construction practices, and maintain the
              highest standards in everything we do. As we look to the future,
              our commitment remains unwavering: to build with purpose, lead
              with integrity, and deliver excellence in every project. Thank you
              for choosing Jamraj Builders. We look forward to building a better
              future together. Warm regards, The Chief Executive Officer (CEO)
              Jamraj Builders
            </p>
          </blockquote>
          <cite>JAMIU OLAITAN OWODUNNI.</cite>
        </div>
      </div>

      <div aria-labelledby="bio-h" className="section">
        <div class="wrap cols">
          <h2 id="bio-h">Biography</h2>
          <div class="prose">
            <p>
              Meet Our CEO JAMIU OLAITAN OWODUNNI – Founder & Chief Executive
              Officer, Jamraj Builders JAMIU is a visionary entrepreneur and
              construction professional whose journey into the building industry
              is driven by a passion for creating lasting structures and
              contributing to the development of communities. Born and raised in
              Lagos State, he developed an early interest in construction. His
              journey into the construction industry began in 2016. Through
              years of experience, dedication, and continuous learning, he
              developed a strong understanding of the construction industry and
              the importance of quality, integrity, and professionalism. Driven
              by a desire to make a meaningful impact, he established Jamraj
              Builders with a vision to deliver reliable construction solutions,
              exceed client expectations, and create structures that stand the
              test of time. Today, he continues to lead the company with a
              commitment to excellence, innovation, and building a lasting
              legacy through quality construction.
            </p>
            {/* <p>
              [Paragraph 2: career highlights, major projects led and the
              sectors they work in (residential, commercial, roads, industrial,
              etc.).]
            </p>
            <p>
              [Paragraph 3: leadership approach, company values, and what the
              CEO is focused on next.]
            </p> */}
          </div>
        </div>
      </div>

      {/* <div aria-labelledby="career-h">
        <div class="wrap cols">
          <h2 id="career-h">Career</h2>
          <ol class="timeline">
            <li>
              <p class="when">[Year] to Present</p>
              <h3>Chief Executive Officer, [Company Name]</h3>
              <p>[One line about responsibilities and achievements.]</p>
            </li>
            <li>
              <p class="when">[Year] to [Year]</p>
              <h3>[Previous Role], [Previous Company]</h3>
              <p>[One line about responsibilities and achievements.]</p>
            </li>
            <li>
              <p class="when">[Year] to [Year]</p>
              <h3>[Earlier Role], [Earlier Company]</h3>
              <p>[One line about responsibilities and achievements.]</p>
            </li>
          </ol>
        </div>
      </div> */}

      {/* <div aria-labelledby="cred-h" className="section">
        <div class="wrap">
          <h2 id="cred-h">Education and recognition</h2>
          <div class="projects">
            <div>
              <h3>Education</h3>
              <ul class="plain">
                <li>
                  <strong>[Degree, e.g. B.Eng. Civil Engineering]</strong>
                  <span>[University], [Year]</span>
                </li>
                <li>
                  <strong>[Postgraduate / MBA, if any]</strong>
                  <span>[Institution], [Year]</span>
                </li>
              </ul>
            </div>
            <div>
              <h3>Professional memberships</h3>
              <ul class="plain">
                <li>
                  <strong>
                    [e.g. Council for the Regulation of Engineering in Nigeria]
                  </strong>
                  <span>Registered Engineer, [Year]</span>
                </li>
                <li>
                  <strong>[e.g. Nigerian Society of Engineers]</strong>
                  <span>[Membership level]</span>
                </li>
              </ul>
            </div>
            <div>
              <h3>Awards</h3>
              <ul class="plain">
                <li>
                  <strong>[Award name]</strong>
                  <span>[Awarding body], [Year]</span>
                </li>
                <li>
                  <strong>[Award name]</strong>
                  <span>[Awarding body], [Year]</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div> */}

      <div aria-labelledby="proj-h" className="section">
        <div class="wrap">
          <h2 id="proj-h">Projects led by [CEO First Name]</h2>
          <div class="projects">
            <article class="project">
              <div class="img">
                <img
                  src="images/project-1.jpg"
                  alt="[Project 1 name]"
                  loading="lazy"
                />
              </div>
              <div class="info">
                <h3>[Project 1 name]</h3>
                <p>[Location, year, and one line on scope or value.]</p>
              </div>
            </article>
            <article class="project">
              <div class="img">
                <img src="" alt="" loading="lazy" />
              </div>
              <div class="info">
                <h3>[Project 2 name]</h3>
                <p>[Location, year, and one line on scope or value.]</p>
              </div>
            </article>
            <article class="project">
              <div class="img">
                <img src="" alt="" loading="lazy" />
              </div>
              <div class="info">
                <h3>[Project 3 name]</h3>
                <p>[Location, year, and one line on scope or value.]</p>
              </div>
            </article>
          </div>
        </div>
      </div>

      <div class="contact section" aria-labelledby="contact-h">
        <div class="wrap">
          <h2 id="contact-h">Contact the CEO's office</h2>
          <address>
            <span>[Company Name], [Street Address], [City, State]</span>
            <span>
              Phone: <a href="tel:+234XXXXXXXXXX">+234 XXX XXX XXXX</a>
            </span>
            <span>
              Email:{" "}
              <a href="mailto:ceo@yourcompany.com">ceo@yourcompany.com</a>
            </span>
          </address>
          <a class="btn" href="/contact">
            Send a message
          </a>
          <div class="social">
            <a href="https://linkedin.com/in/your-ceo">LinkedIn</a>
            <a href="https://x.com/your-ceo">X</a>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutceoSection;
