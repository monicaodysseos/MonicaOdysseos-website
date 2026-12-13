const SERIES_HOST = 'https://www.grantthornton.com.cy';
const WORDS_PER_MINUTE = 220;

export function articleBody(raw) {
  let clean = raw || '';
  const marker = '/insights/ai-and-data-lab/';
  const navEndingIndex = clean.indexOf(marker);
  if (navEndingIndex !== -1) {
    const nextDoubleNewline = clean.indexOf('\n\n', navEndingIndex);
    if (nextDoubleNewline !== -1) {
      clean = clean.slice(nextDoubleNewline + 2).trim();
    }
  }
  return clean;
}

export function articleMarkdown(raw) {
  let clean = articleBody(raw);
  clean = clean.replace(/\]\(\/(?!cdn-cgi)/g, `](${SERIES_HOST}/`);
  clean = clean.replace(/\]\(\/cdn-cgi/g, `](${SERIES_HOST}/cdn-cgi`);
  return clean;
}

export function readingMinutes(article) {
  const body = articleBody(article.content)
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/https?:\/\/\S+/g, ' ');
  const bodyNorm = body.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
  const excerptNorm = (article.excerpt || '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
  const text = excerptNorm && bodyNorm.includes(excerptNorm)
    ? bodyNorm
    : `${excerptNorm} ${bodyNorm}`.trim();
  const words = text.split(' ').filter((word) => /[A-Za-z0-9]/.test(word));
  return Math.max(1, Math.round(words.length / WORDS_PER_MINUTE));
}
