import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { ArrowLeft } from 'lucide-react';
import { articlesData } from './data/articles';
import { articleMarkdown, readingMinutes } from './readingTime';
import avatarImg from './assets/profile-avatar.jpg';
import SiteHeader from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';

function stripNode(props) {
  const next = { ...props };
  delete next.node;
  return next;
}

function MarkdownH2(props) { return <h2 {...stripNode(props)} />; }
function MarkdownH3(props) { return <h3 {...stripNode(props)} />; }
function MarkdownH4(props) { return <h4 {...stripNode(props)} />; }
function MarkdownP(props) {
  const clean = stripNode(props);
  const text = Array.isArray(clean.children)
    ? clean.children.filter((child) => typeof child === 'string').join('')
    : clean.children;
  if (typeof text === 'string' && /^[\s_]+$/.test(text) && text.includes('_')) {
    return <hr />;
  }
  return <p {...clean} />;
}
function MarkdownUl(props) { return <ul {...stripNode(props)} />; }
function MarkdownOl(props) { return <ol {...stripNode(props)} />; }
function MarkdownLi(props) { return <li {...stripNode(props)} />; }
function MarkdownQuote(props) { return <blockquote {...stripNode(props)} />; }

function MarkdownImg(props) {
  const clean = stripNode(props);
  return <img {...clean} alt={clean.alt || ''} loading="lazy" />;
}

function MarkdownLink(props) {
  const clean = stripNode(props);
  const href = clean.href || '';
  const children = clean.children;
  delete clean.children;
  delete clean.href;

  if (href.includes('/insights/ai-and-data-lab/')) {
    const parts = href.split('/');
    let slugPart = parts[parts.length - 1] === '' ? parts[parts.length - 2] : parts[parts.length - 1];
    if (slugPart) {
      slugPart = slugPart.toLowerCase();
      const found = articlesData.find((item) => item.slug.toLowerCase() === slugPart);
      if (found) {
        return <Link to={`/articles/${found.slug}`} className="article-link">{children}</Link>;
      }
    }
  }

  return (
    <a {...clean} href={href} className="article-link" target="_blank" rel="noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

const markdownComponents = {
  h2: MarkdownH2,
  h3: MarkdownH3,
  h4: MarkdownH4,
  p: MarkdownP,
  ul: MarkdownUl,
  ol: MarkdownOl,
  li: MarkdownLi,
  blockquote: MarkdownQuote,
  img: MarkdownImg,
  a: MarkdownLink,
};

export default function ArticleView() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const article = articlesData.find((item) => item.slug === slug) ?? null;
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    if (!article) {
      navigate('/articles', { replace: true });
    }
  }, [article, navigate]);

  useEffect(() => {
    if (!article) return undefined;
    document.title = `${article.title} | Monica Odysseos`;
    return undefined;
  }, [article]);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const next = scrollHeight > 0
          ? (document.documentElement.scrollTop / scrollHeight) * 100
          : 0;
        setScrollProgress(Math.min(100, Math.max(0, next)));
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  if (!article) return null;

  const minutes = readingMinutes(article);
  const cleanContent = articleMarkdown(article.content);

  return (
    <>
      <SiteHeader />
      <div
        className="progress-container"
        role="progressbar"
        aria-label="Reading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(scrollProgress)}
      >
        <div className="progress-bar" style={{ width: `${scrollProgress}%` }} />
      </div>
      <main id="main" className="article-shell" tabIndex={-1}>
        <article className="reading-panel">
          <Link to="/articles" className="back-link">
            <ArrowLeft size={16} aria-hidden="true" /> Back to series
          </Link>
          <header className="art-hero">
            <h1 className="art-title">{article.title}</h1>
            <p className="art-excerpt">{article.excerpt}</p>
            <div className="art-byline">
              <img src={avatarImg} width="256" height="256" alt="Monica Odysseos" />
              <div>
                <div className="art-author">Monica Odysseos</div>
                <div className="art-meta">Labs Leader at Grant Thornton Cyprus · {minutes} min read</div>
              </div>
            </div>
          </header>
          <div className="article-content">
            <ReactMarkdown components={markdownComponents}>{cleanContent}</ReactMarkdown>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
