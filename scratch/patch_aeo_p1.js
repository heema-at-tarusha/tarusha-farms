/**
 * AEO Priority 1 Patch Script
 * Fixes:
 *   1. Canonical tags on 7 pages missing them
 *   2. WebSite + SearchAction schema on index.html
 *   3. AggregateRating added to Organization block on index.html
 *   4. Absolute OG/Twitter image URLs across all pages
 */

const fs = require('fs');
const path = require('path');

const BASE = path.join(__dirname, '..');
const SITE = 'https://tarushafarms.com';

// ─────────────────────────────────────────────
// HELPER
// ─────────────────────────────────────────────
function readFile(name) {
  return fs.readFileSync(path.join(BASE, name), 'utf8');
}
function writeFile(name, content) {
  fs.writeFileSync(path.join(BASE, name), content, 'utf8');
}
function report(label, ok) {
  console.log(`  ${ok ? '✅' : '❌'} ${label}`);
}

// ─────────────────────────────────────────────
// FIX 1: CANONICAL TAGS
// ─────────────────────────────────────────────
const MISSING_CANONICALS = [
  'index.html',
  'about.html',
  'blog.html',
  'catalog.html',
  'solutions.html',
  'subsidy.html',
  'workshops.html',
];

console.log('\n── Fix 1: Canonical tags ──');
MISSING_CANONICALS.forEach(filename => {
  let html = readFile(filename);
  if (html.includes('rel="canonical"')) {
    report(`${filename} — already has canonical, skipped`, true);
    return;
  }
  const slug = filename === 'index.html' ? '' : filename;
  const canonicalTag = `    <link rel="canonical" href="${SITE}/${slug}">\n`;
  // Insert just before </head>
  html = html.replace('</head>', canonicalTag + '</head>');
  writeFile(filename, html);
  report(`${filename} → ${SITE}/${slug}`, true);
});

// ─────────────────────────────────────────────
// FIX 2 & 3: WebSite schema + AggregateRating on index.html
// ─────────────────────────────────────────────
console.log('\n── Fix 2: WebSite + SearchAction schema (index.html) ──');
{
  let html = readFile('index.html');

  // Guard: skip if already present
  if (html.includes('"@type": "WebSite"')) {
    report('WebSite schema already present, skipped', true);
  } else {
    const websiteSchema = `
    <!-- AEO: WebSite + SearchAction schema for sitelinks search box -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "TarUsha",
      "url": "${SITE}",
      "potentialAction": {
        "@type": "SearchAction",
        "target": "${SITE}/catalog.html?q={search_term_string}",
        "query-input": "required name=search_term_string"
      }
    }
    </script>`;
    html = html.replace('</head>', websiteSchema + '\n</head>');
    report('WebSite + SearchAction schema added', true);
  }

  // Fix 3: AggregateRating inside Organization block
  console.log('\n── Fix 3: AggregateRating on Organization block (index.html) ──');
  if (html.includes('"@type": "AggregateRating"')) {
    report('AggregateRating already present on index.html, skipped', true);
  } else {
    // Append aggregateRating before the closing ] of knowsAbout, then close
    // Pattern: find the end of the Organization block's knowsAbout array and close
    const aggregateRatingBlock = `,
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "54",
        "bestRating": "5",
        "worstRating": "1"
      }`;

    // Insert before the last } of the Organization script block
    // The Organization block ends with: ]\n    }\n    </script>
    // We target the knowsAbout closing bracket + Organization closing brace
    const orgClosePattern = /("Hydroponic Training"\s*\]\s*\n\s*\})/;
    if (orgClosePattern.test(html)) {
      html = html.replace(orgClosePattern, (match, p1) => {
        return `"Hydroponic Training"\n      ]${aggregateRatingBlock}\n    }`;
      });
      report('AggregateRating (4.9★ / 54 reviews) added to Organization block', true);
    } else {
      report('Could not locate Organization closing pattern — manual review needed', false);
    }
  }

  writeFile('index.html', html);
}

// ─────────────────────────────────────────────
// FIX 4: Absolute OG + Twitter image URLs
// ─────────────────────────────────────────────
console.log('\n── Fix 4: Absolute OG/Twitter image URLs ──');

// All HTML files except admin/portal/template
const ALL_HTML = fs.readdirSync(BASE)
  .filter(f => f.endsWith('.html') && !['admin.html', 'corporate-portal.html'].includes(f));

ALL_HTML.forEach(filename => {
  let html = readFile(filename);
  let changed = false;

  // Fix og:image content="assets/..."  →  content="https://tarushafarms.com/assets/..."
  const ogFixed = html.replace(
    /(<meta\s+property="og:image"\s+content=")(?!https?:\/\/)(assets\/[^"]+)(")/g,
    (_, pre, rel, post) => { changed = true; return `${pre}${SITE}/${rel}${post}`; }
  );

  // Fix twitter:image content="assets/..."
  const twFixed = ogFixed.replace(
    /(<meta\s+property="twitter:image"\s+content=")(?!https?:\/\/)(assets\/[^"]+)(")/g,
    (_, pre, rel, post) => { changed = true; return `${pre}${SITE}/${rel}${post}`; }
  );

  if (changed) {
    writeFile(filename, twFixed);
    report(`${filename} — OG/Twitter images made absolute`, true);
  } else {
    report(`${filename} — already absolute or no image meta, skipped`, true);
  }
});

// ─────────────────────────────────────────────
// VALIDATION
// ─────────────────────────────────────────────
console.log('\n── Validation ──');
const index = readFile('index.html');
const scriptBlocks = [...index.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
let allValid = true;
scriptBlocks.forEach((m, i) => {
  try {
    const p = JSON.parse(m[1]);
    report(`JSON-LD block ${i+1}: @type="${p['@type']}" — valid`, true);
  } catch(e) {
    report(`JSON-LD block ${i+1}: INVALID — ${e.message}`, false);
    allValid = false;
  }
});

const checksIndex = {
  'canonical tag':         index.includes('rel="canonical"'),
  'Organization schema':   index.includes('"@type": "Organization"'),
  'WebSite schema':        index.includes('"@type": "WebSite"'),
  'AggregateRating':       index.includes('"@type": "AggregateRating"'),
  'absolute OG image':     index.includes(`og:image" content="${SITE}`),
};
Object.entries(checksIndex).forEach(([k, v]) => report(`index.html has ${k}`, v));

console.log('\n' + (allValid ? '✅ All done — patch complete!' : '⚠️  Some issues need review') + '\n');
