import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Brain, Cpu, Fingerprint, Network, Scale, Sparkles } from 'lucide-react';
import SiteHeader from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';

const articles = [
  {
    title: 'AI: What is it really?',
    description: 'An exploration into the foundations of Artificial Intelligence and its rapidly evolving real-world implications.',
    slug: 'ai-what-is-it-really',
    icon: <Brain size={22} aria-hidden="true" />,
  },
  {
    title: 'ML: What is it really?',
    description: 'Demystifying Machine Learning, exploring how modern algorithms find patterns in data without explicit programming.',
    slug: 'ml-what-is-it-really',
    icon: <Cpu size={22} aria-hidden="true" />,
  },
  {
    title: 'DL: What is it really?',
    description: 'A deep dive into Deep Learning and the complex neural networks powering next-generation computational solutions.',
    slug: 'dl-what-is-it-really',
    icon: <Network size={22} aria-hidden="true" />,
  },
  {
    title: 'GenAI: What is it really?',
    description: 'Unpacking Generative AI, from creating unprecedented new content to its profound impact on business creativity.',
    slug: 'genai-what-is-it-really',
    icon: <Sparkles size={22} aria-hidden="true" />,
  },
  {
    title: 'Superintelligence: What is it really?',
    description: 'Looking towards the horizon at Artificial Superintelligence, understanding the crucial leap beyond generic cognitive capabilities.',
    slug: 'superintelligence-what-is-it-really',
    icon: <Fingerprint size={22} aria-hidden="true" />,
  },
  {
    title: 'AI Ethics: What are they really?',
    description: 'By becoming overly reliant on AI tools, we risk losing our ability to generate original ideas. Explore the ethical implications, biases, and regulations surrounding AI.',
    slug: 'ai-ethics-what-are-they-really',
    icon: <Scale size={22} aria-hidden="true" />,
  },
  {
    title: 'AI Literacy: Key to Thriving in an AI-Driven World',
    description: 'Why understanding AI is no longer optional for professionals, and how to stay highly relevant in an automated landscape.',
    slug: 'ai-literacy-key-thriving-in-an-ai-driven-world',
    icon: <BookOpen size={22} aria-hidden="true" />,
  },
];

export default function Articles() {
  useEffect(() => {
    document.title = 'AI: What is it really? | Monica Odysseos';
  }, []);

  return (
    <>
      <SiteHeader />
      <main id="main" className="page-main" tabIndex={-1}>
        <div className="container">
          <p className="kicker page-kicker">The series</p>
          <h1>AI: What is it really?</h1>
          <p className="page-intro">
            A growing body of work exploring what artificial intelligence actually is (and what isn&apos;t). Written for curious readers who are tired of the hype and want to understand AI on their own terms: how it thinks, where it breaks, and what it genuinely means for the way we work and live.
          </p>
          <div className="grid-2">
            {articles.map((item) => (
              <Link to={`/articles/${item.slug}`} className="card article-card" key={item.slug}>
                <div className="card-icon">{item.icon}</div>
                <h2 className="card-title">{item.title}</h2>
                <p>{item.description}</p>
                <span className="card-cta">
                  Read article <ArrowRight size={16} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
