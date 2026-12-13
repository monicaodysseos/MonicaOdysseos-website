import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Code, ExternalLink, Mail, PlayCircle, Target, Users } from 'lucide-react';
import profileImg from './assets/profile.jpg';
import SiteHeader from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';

export default function Home() {
  useEffect(() => {
    document.title = 'Monica Odysseos | AI Leader, Educator & Speaker';
  }, []);

  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <section id="home" className="section section-hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="kicker">Based in Cyprus</p>
              <h1 className="hero-title">
                Monica Odysseos<span className="logo-dot">.</span>
              </h1>
              <p className="hero-role">AI Leader, Educator &amp; Speaker</p>
              <p className="hero-lede">
                Working at the intersection of technology, human potential, and organisational change — making AI work in the real world, technically, ethically, and humanly.
              </p>
              <div className="hero-actions">
                <Link className="btn" to="/articles">Read the series</Link>
                <Link className="btn btn-outline" to="/#contact">Get in touch</Link>
              </div>
            </div>
            <figure className="hero-portrait">
              <img
                src={profileImg}
                width="864"
                height="1152"
                alt="Monica Odysseos, smiling with her arms crossed, in a black top against a deep burgundy backdrop."
              />
            </figure>
          </div>
        </section>

        <section id="about" className="section section-band">
          <div className="container">
            <p className="kicker">About</p>
            <h2 className="section-title">Core Expertise</h2>
            <p className="section-intro">
              Monica Odysseos is an AI and Data leader, educator, and speaker working at the intersection of technology, human potential, and organisational change. With a foundation spanning mathematics, computer science, and chartered accountancy, she brings rare cross-disciplinary depth to the challenge of making AI work in the real world, not just technically, but ethically and humanly. Based in Cyprus and active internationally, Monica builds AI-driven solutions for organisations, trains professionals to think critically about intelligent systems, and advocates for a future where technology amplifies human skills rather than replaces them.
            </p>
            <div className="grid-2">
              <article className="card">
                <div className="card-icon"><BookOpen size={22} aria-hidden="true" /></div>
                <h3>AI Training</h3>
                <p>Designing and delivering programmes that actually build AI fluency, not just awareness. Workshops for executives, hands-on sessions for teams, certified courses for entire organisations. People walk away thinking differently about what&apos;s possible.</p>
              </article>
              <article className="card">
                <div className="card-icon"><Code size={22} aria-hidden="true" /></div>
                <h3>AI Development</h3>
                <p>Building AI systems that solve real problems, from custom applications and intelligent automation to decision support tools that change how organisations work. Ideas that become production.</p>
              </article>
              <article className="card">
                <div className="card-icon"><Target size={22} aria-hidden="true" /></div>
                <h3>AI Strategy</h3>
                <p>Helping organisations think through the big questions before they build. Where does AI fit? What&apos;s the roadmap? How do you stay ahead? Advisory work that shapes what comes next.</p>
              </article>
              <article className="card">
                <div className="card-icon"><Users size={22} aria-hidden="true" /></div>
                <h3>Public Speaking</h3>
                <p>Talks and panels on AI&apos;s real impact. The opportunities, the risks, the skills that matter. Speaking at conferences and events locally and internationally. Making the complex feel clear.</p>
              </article>
            </div>
          </div>
        </section>

        <section id="experience" className="section">
          <div className="container">
            <p className="kicker">Experience</p>
            <h2 className="section-title">Professional Journey</h2>
            <div className="timeline">
              <article className="timeline-item">
                <div className="timeline-dot" />
                <p className="timeline-date">Mar 2024 – Present</p>
                <h3>AI Leader</h3>
                <p className="timeline-org">Grant Thornton Cyprus</p>
                <p>Developed and leads Grant Thornton Cyprus&apos;s AI and Data Lab, building intelligent solutions, driving AI adoption across client organisations, and establishing the firm&apos;s capabilities in an entirely new practice area. Bridges the gap between technical possibility and real-world business value.</p>
                <p className="timeline-more">Also founded and leads Grant Thornton Cyprus&apos;s internal AI development, helping the organisation adapt, build firmwide AI capability, and embed intelligent workflows across its teams.</p>
                <div className="role-stack">
                  <div className="role-note">
                    <h4>EU AI Trainer · EULEP <span>(2024)</span></h4>
                    <p>Contributed to building AI training capacity across Europe, with a focus on ethical adoption, regulatory literacy, and preparing professionals to engage critically with intelligent systems. Brought a practitioner&apos;s perspective to pan-European curriculum development.</p>
                  </div>
                  <div className="role-note">
                    <h4>Official AI Trainer · Cyprus Chamber of Commerce and Industry (CCCI) <span>(2024 – Present)</span></h4>
                    <p>Serves as the official AI trainer for CCCI, delivering structured AI literacy and applied AI programmes to business professionals across Cyprus, helping organisations across sectors understand and act on the opportunities and risks that AI presents.</p>
                  </div>
                  <div className="role-note">
                    <h4>Founder &amp; President · Grant Thornton Cyprus Vocational Training Centre (KEK) <span>(2025 – Present)</span></h4>
                    <p>Established and heads Grant Thornton Cyprus&apos; HRDA-accredited Vocational Training Centre. Oversees the design and delivery of subsidised training programmes for Cypriot organisations.</p>
                  </div>
                </div>
                <div className="tag-row">
                  <span className="tag">AI Strategy</span>
                  <span className="tag">Solution Development</span>
                  <span className="tag">Organisational Change</span>
                </div>
              </article>

              <article className="timeline-item">
                <div className="timeline-dot" />
                <p className="timeline-date">Jul 2024 – Present</p>
                <h3>Ethics Standards Committee Member</h3>
                <p className="timeline-org">ICAEW, London</p>
                <p>Shapes professional standards at the intersection of AI and ethics within one of the world&apos;s leading chartered accountancy bodies. Advises on how the profession should respond to the ethical challenges posed by intelligent systems.</p>
                <div className="tag-row">
                  <span className="tag">Professional Standards</span>
                  <span className="tag">AI Governance</span>
                  <span className="tag">Ethics</span>
                </div>
              </article>

              <article className="timeline-item">
                <div className="timeline-dot" />
                <p className="timeline-date">2021 – Present</p>
                <h3>Data Analytics Community Member</h3>
                <p className="timeline-org">ICAEW, London</p>
                <p>Contributes to ICAEW&apos;s Data Analytics Community, helping shape the conversation around how data and AI are transforming the finance and accounting profession. Engages with practitioners and policymakers at the intersection of technical capability and professional practice.</p>
                <div className="tag-row">
                  <span className="tag">Data Analytics</span>
                  <span className="tag">Professional Community</span>
                  <span className="tag">Finance &amp; AI</span>
                </div>
              </article>

              <article className="timeline-item">
                <div className="timeline-dot" />
                <p className="timeline-date">2022 – Present</p>
                <h3>Author — &quot;AI: What Is It Really?&quot; Series</h3>
                <p>A growing body of work exploring what artificial intelligence actually is (and what isn&apos;t). Written for curious readers who are tired of the hype and want to understand AI on their own terms: how it thinks, where it breaks, and what it genuinely means for the way we work and live.</p>
                <div className="tag-row">
                  <span className="tag">Writing</span>
                  <span className="tag">AI Literacy</span>
                  <span className="tag">Thought Leadership</span>
                </div>
                <div className="media-actions">
                  <Link to="/articles" className="btn btn-outline">
                    Read Series <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </article>

              <article className="timeline-item">
                <div className="timeline-dot" />
                <p className="timeline-date">Dec 2020 – Feb 2024</p>
                <h3>Data Scientist, Data and Artificial Intelligence Lab</h3>
                <p className="timeline-org">PwC Cyprus</p>
                <p>Designed and delivered advanced AI models both on local and international level, including a deep learning model developed for the European Food Safety Authority (EFSA) to detect food safety risks and food fraud incidents across EU member states. Operated at the frontier of applied AI in a high-stakes, cross-border setting.</p>
                <div className="tag-row">
                  <span className="tag">Machine Learning</span>
                  <span className="tag">Regulatory AI</span>
                  <span className="tag">EU Institutions</span>
                </div>
              </article>

              <article className="timeline-item">
                <div className="timeline-dot" />
                <p className="timeline-date">2013 – 2020</p>
                <h3>Foundational Roles in Finance, Risk &amp; Software Development</h3>
                <p className="timeline-org">PwC, Computershare, IPL</p>
                <p>Built expertise across financial analysis, risk and quality management, and software development, including UK government-level IT solutions recognised with an IT Innovation of the Year award.</p>
                <div className="tag-row">
                  <span className="tag">Finance</span>
                  <span className="tag">Risk Management</span>
                  <span className="tag">Software Development</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="media" className="section section-band">
          <div className="container">
            <p className="kicker">Speaking &amp; Press</p>
            <h2 className="section-title">Media &amp; Speaking</h2>
            <p className="section-intro">
              Monica speaks, writes, and creates because explaining AI well is just as important as building it. From international keynotes to short-form video, she brings the same commitment to clarity, honesty, and making complex ideas genuinely accessible.
            </p>
            <div className="media-grid">
              <div className="media-col">
                <article className="card media-card">
                  <div className="media-embed">
                    <iframe
                      src="https://www.youtube.com/embed/J0TqP6R8DLo"
                      title="The World of Digital Transformation: Artificial Intelligence Demystified — Prime Analysis"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      loading="lazy"
                    />
                  </div>
                  <div className="media-body">
                    <div className="media-kicker"><PlayCircle size={16} aria-hidden="true" /> Podcast</div>
                    <h3>The World of Digital Transformation: Artificial Intelligence Demystified</h3>
                    <p className="media-meta">Prime Analysis · Strategy International SI Ltd</p>
                    <p>A conversation on what AI actually means for modern organisations, cutting through the noise to focus on practical application, real risk, and the human decisions that still matter most.</p>
                    <p>
                      Shorts on TikTok — <a className="text-link" href="https://www.tiktok.com/@monicaodysseos" target="_blank" rel="noreferrer">Follow here</a>
                    </p>
                    <div className="media-actions">
                      <a className="btn btn-outline" href="https://www.youtube.com/watch?v=J0TqP6R8DLo" target="_blank" rel="noreferrer">
                        Watch on YouTube <ExternalLink size={16} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>

                <article className="card media-card">
                  <div className="media-embed">
                    <iframe
                      src="https://www.youtube.com/embed/J80Xc8Zn-18?start=1154"
                      title="Fostering Inclusion: Being Me — PwC Cyprus, Episode 4"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      loading="lazy"
                    />
                  </div>
                  <div className="media-body">
                    <div className="media-kicker"><PlayCircle size={16} aria-hidden="true" /> Podcast</div>
                    <h3>Fostering Inclusion: Being Me</h3>
                    <p className="media-meta">PwC Cyprus · Episode 4</p>
                    <p>An honest conversation about identity, career path, and what it takes to carve out your own direction in a profession that doesn&apos;t always make space for it. Monica shares her journey, from mathematics, software development to chartered accountancy and AI and what &quot;being me&quot; has meant at each stage.</p>
                    <div className="media-actions">
                      <a className="btn btn-outline" href="https://www.youtube.com/watch?v=J80Xc8Zn-18&t=1154s" target="_blank" rel="noreferrer">
                        Watch on YouTube <ExternalLink size={16} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              </div>

              <div className="media-col">
                <article className="card media-card media-card-plain">
                  <div className="media-kicker"><Users size={16} aria-hidden="true" /> Keynote Speaking</div>
                  <h3>AI &amp; Analytics Live Presentation</h3>
                  <p className="media-meta">ICAEW Event · October 2024</p>
                  <p>A keynote on AI&apos;s real impact on business analytics. What it changes, what it doesn&apos;t, and what finance professionals need to understand right now. Received the highest speaker rating at the event.</p>
                  <div className="media-actions">
                    <a className="btn btn-outline" href="https://www.icaew.com/groups-and-networks/communities/data-analytics-community/community-insights-and-announcements/ai-analytics-live-recap" target="_blank" rel="noreferrer">
                      Read Recap <ExternalLink size={16} aria-hidden="true" />
                    </a>
                  </div>
                </article>

                <article className="card media-card media-card-plain">
                  <div className="media-kicker"><BookOpen size={16} aria-hidden="true" /> Article Series</div>
                  <h3>AI: What Is It Really?</h3>
                  <p>Recognised as the most-read article in ICAEW&apos;s Annual Report 2022. A series for professionals who want to understand AI on their own terms — without the hype, without the fear, and without the jargon.</p>
                  <div className="media-actions">
                    <Link to="/articles" className="btn btn-outline">
                      Read the series <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </article>

                <article className="card media-card media-card-plain">
                  <div className="media-kicker"><PlayCircle size={16} aria-hidden="true" /> Short-Form Video</div>
                  <h3>TikTok</h3>
                  <p>Bite-sized clips from Monica&apos;s podcast and speaking appearances for when you want the insight without the hour-long commitment.</p>
                  <div className="media-actions">
                    <a className="btn btn-outline" href="https://www.tiktok.com/@monicaodysseos" target="_blank" rel="noreferrer">
                      Watch on TikTok <ExternalLink size={16} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section section-contact">
          <div className="container">
            <p className="kicker">Contact</p>
            <h2 className="section-title">Let&apos;s Connect</h2>
            <p className="section-intro">
              Whether you&apos;re looking for AI implementation guidance, a speaker for your next event, or customized training for your team, I&apos;d love to chat.
            </p>
            <div className="contact-actions">
              <a className="btn" href="mailto:monicaodysseos@gmail.com">
                <Mail size={18} aria-hidden="true" />
                Email Me
              </a>
              <a className="btn btn-outline" href="https://www.linkedin.com/in/monica-odysseos-73120a43/" target="_blank" rel="noreferrer">
                <ExternalLink size={18} aria-hidden="true" />
                LinkedIn Profile
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
