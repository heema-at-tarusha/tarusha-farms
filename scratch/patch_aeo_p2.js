/**
 * AEO Priority 2 Patch Script
 * 1. FAQPage schema on: workshops, home-gardens, commercial-farms, fresh-produce, about
 * 2. Product schema on: fresh-produce (auto-generated from produce_data.js)
 * 3. Event schema on: workshops
 * 4. BreadcrumbList on: all 17 pages
 */

const fs = require('fs');
const path = require('path');
const BASE = path.join(__dirname, '..');
const SITE = 'https://tarushafarms.com';

function read(f)  { return fs.readFileSync(path.join(BASE, f), 'utf8'); }
function write(f, c) { fs.writeFileSync(path.join(BASE, f), c, 'utf8'); }
function ok(msg)  { console.log(`  ✅ ${msg}`); }
function fail(msg){ console.log(`  ❌ ${msg}`); }

function insertBeforeHead(html, block) {
  return html.replace('</head>', block + '\n</head>');
}

function schemaTag(obj) {
  return `\n    <script type="application/ld+json">\n    ${JSON.stringify(obj, null, 2).replace(/^/gm, '    ').trimStart()}\n    </script>`;
}

// ─────────────────────────────────────────────────────────────
// 1. FAQ PAGE SCHEMAS
// ─────────────────────────────────────────────────────────────
console.log('\n── Fix 1: FAQPage schemas ──');

const faqs = {
  'workshops.html': {
    comment: 'AEO: FAQPage schema for Workshops & Training',
    questions: [
      {
        q: 'What will I learn in a TarUsha hydroponics workshop?',
        a: 'You will learn the fundamentals of soil-free hydroponic growing — including nutrient solution preparation, pH balancing, seed germination, light and water management, and harvest techniques. Workshops are hands-on and suited for complete beginners through to intermediate home growers.',
      },
      {
        q: 'Who are TarUsha workshops designed for?',
        a: 'Our workshops are open to home growers, school educators, corporate teams, and anyone curious about urban farming. We offer beginner one-on-one training for new kit owners, school STEM programs, and corporate learning sessions on sustainable food practices.',
      },
      {
        q: 'How long does a TarUsha hydroponics workshop last?',
        a: 'Standard beginner training sessions are typically 2–3 hours. School programs and corporate workshops are customised in duration based on group size and curriculum requirements. Contact us via WhatsApp for session scheduling.',
      },
      {
        q: 'Do I receive a certificate after completing the workshop?',
        a: 'Yes. TarUsha issues a participation certificate upon completion of our structured hydroponic training workshops.',
      },
      {
        q: 'Where are TarUsha workshops held?',
        a: 'Workshops are conducted at our hydroponic farm at 2nd Floor, Khatana Palace, Sector 64, Gurgaon. Corporate and school sessions can also be conducted on-site at your premises across Gurgaon and Delhi NCR.',
      },
    ],
  },

  'home-gardens.html': {
    comment: 'AEO: FAQPage schema for Home Gardens',
    questions: [
      {
        q: 'Can TarUsha set up a garden on a small apartment balcony?',
        a: 'Yes. Many of our most successful installations are on balconies as compact as 40 to 60 sq ft. We use vertical wall brackets, railing-mounted planters, and slim vertical towers to maximise growing space while keeping your floor clear.',
      },
      {
        q: 'How much sunlight does a home garden need?',
        a: 'Most leafy greens and herbs need 4–6 hours of indirect sunlight per day. Fruiting plants like tomatoes prefer 6–8 hours of direct sun. During our free space assessment, we map your sun angles and recommend ideal plants for your specific balcony or terrace.',
      },
      {
        q: 'Will a hydroponic home garden make my floor wet or dirty?',
        a: 'No. TarUsha setups use closed-loop recirculating reservoirs or micro-drip networks with sealed catchment trays, ensuring zero dirty water spills onto your floor or lower apartments.',
      },
      {
        q: 'What factors affect the cost of a home garden setup?',
        a: 'The investment depends on available area, selected system type (closed-loop hydroponic, soil planter bed, or hybrid), structural mounting requirements, automation level, and chosen plant varieties. Our home garden planner tool gives you an instant estimate.',
      },
      {
        q: 'What can I grow in a home hydroponic garden in Gurgaon?',
        a: 'You can grow leafy greens (spinach, lettuce, kale), aromatic herbs (basil, mint, coriander, rosemary), microgreens, cherry tomatoes, and ornamental foliage. TarUsha selects plants specifically suited to NCR microclimates and your available light.',
      },
    ],
  },

  'commercial-farms.html': {
    comment: 'AEO: FAQPage schema for Commercial Farms',
    questions: [
      {
        q: 'What is the minimum space needed to set up a commercial hydroponic farm?',
        a: 'TarUsha designs commercial hydroponic farms from 10 sq ft micro-setups to 500+ sq ft production farms. The minimum viable commercial production setup typically starts at around 100 sq ft, depending on the crop and target yield.',
      },
      {
        q: 'How long does it take to set up a commercial hydroponic farm?',
        a: 'Setup timelines range from 2 weeks for a compact system to 6–8 weeks for a full multi-tier production farm, including structural assessment, system installation, nutrient calibration, and seeding. TarUsha handles the complete turnkey process.',
      },
      {
        q: 'What return on investment (ROI) can I expect from a hydroponic farm?',
        a: 'ROI depends on crop selection, yield cycles, and local market pricing. High-value crops like microgreens, specialty herbs, and salad mixes typically yield returns within 6–12 months for well-managed setups. TarUsha provides a farm feasibility assessment during consultation.',
      },
      {
        q: 'Does TarUsha offer post-installation support for commercial farms?',
        a: 'Yes. TarUsha provides ongoing aftercare, nutrient management guidance, crop rotation planning, and technical troubleshooting support for all commercial farm installations.',
      },
      {
        q: 'Can TarUsha build a hydroponic farm outside of Gurgaon?',
        a: 'Yes. While our primary service area is Gurgaon and Delhi NCR, TarUsha undertakes commercial farm projects across India. Contact us at sales@tarusha.in to discuss your location and requirements.',
      },
    ],
  },

  'fresh-produce.html': {
    comment: 'AEO: FAQPage schema for Fresh Produce delivery',
    questions: [
      {
        q: 'Which areas in Gurgaon does TarUsha deliver fresh produce to?',
        a: 'TarUsha delivers within a 10 km radius of our farm in Sector 64, Gurgaon. This covers sectors including 49, 50, 54, 56, 57, 65, 66, and many more. Enter your sector in the delivery checker on this page to confirm serviceability.',
      },
      {
        q: 'When is TarUsha produce harvested and delivered?',
        a: 'We harvest fresh on Wednesday mornings and Friday mornings. Orders must be placed at least 1 day prior — by Tuesday 8 PM for Wednesday harvest, and by Thursday 8 PM for Friday harvest.',
      },
      {
        q: 'How much are the delivery charges?',
        a: 'Delivery charges are on actuals via Porter from Sector 64, Gurgaon. The fare is typically ₹40–₹110 within 10 km and is charged directly upon order confirmation. Free self-pickup is also available from our farm at 2nd Floor, Khatana Palace, Sector 64.',
      },
      {
        q: 'How do I place an order for fresh produce?',
        a: 'Add items to your harvest box on this page, choose your preferred harvest day (Wednesday or Friday) and delivery method, then click "Place Order via WhatsApp" to send your order directly to our farm coordinator. Payment is via UPI upon confirmation.',
      },
      {
        q: 'Is TarUsha produce pesticide-free?',
        a: 'Yes. All TarUsha produce is 100% pesticide-free and grown hydroponically using filtered water in a controlled environment at our Sector 64 farm. No soil, no chemical sprays — just clean, nutrient-rich growing conditions.',
      },
    ],
  },

  'about.html': {
    comment: 'AEO: FAQPage schema for About TarUsha',
    questions: [
      {
        q: 'What is TarUsha?',
        a: 'TarUsha is a Gurgaon-based urban farming company specialising in hydroponics. We design and install vertical gardens, hydroponic kits, commercial farms, and corporate green walls. We also deliver fresh farm-grown produce to homes and offices within 10 km of Sector 64, Gurgaon.',
      },
      {
        q: 'Where is TarUsha based?',
        a: 'TarUsha is based at 2nd Floor, Khatana Palace, Sector 64, Gurgaon, Haryana 122101. We serve customers across Gurgaon, Delhi NCR, and undertake commercial projects across India.',
      },
      {
        q: 'What does TarUsha specialise in?',
        a: 'TarUsha specialises in soil-free, pesticide-free hydroponic growing systems — including home and balcony gardens, commercial production farms, corporate green walls, school STEM programs, hydroponic training workshops, and farm-fresh produce delivery.',
      },
      {
        q: 'How can I contact TarUsha?',
        a: 'You can reach us via WhatsApp at +91 92209 02015, email at sales@tarusha.in, or visit our farm at 2nd Floor, Khatana Palace, Sector 64, Gurgaon. We respond to all WhatsApp messages within a few hours during business days.',
      },
    ],
  },
};

Object.entries(faqs).forEach(([filename, { comment, questions }]) => {
  let html = read(filename);
  if (html.includes('"@type": "FAQPage"')) {
    ok(`${filename} — FAQPage already present, skipped`);
    return;
  }
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
  html = insertBeforeHead(html, `\n    <!-- ${comment} -->${schemaTag(faqSchema)}`);
  write(filename, html);
  ok(`${filename} — ${questions.length} FAQ questions added`);
});


// ─────────────────────────────────────────────────────────────
// 2. PRODUCT SCHEMA on fresh-produce.html
// ─────────────────────────────────────────────────────────────
console.log('\n── Fix 2: Product schema (fresh-produce.html) ──');
{
  let html = read('fresh-produce.html');
  if (html.includes('"@type": "Product"')) {
    ok('Product schema already present, skipped');
  } else {
    // Load produce data via CommonJS require
    const { PRODUCE_CATALOG: products } = require(path.join(BASE, 'produce_data.js'));

    const categoryLabel = { 'salad-boxes': 'Salad Box', microgreens: 'Microgreens', herbs: 'Herb' };

    const productSchemas = products.map(p => ({
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: p.name,
      description: p.description,
      image: `${SITE}/${p.image}`,
      category: categoryLabel[p.category] || p.category,
      brand: { '@type': 'Brand', name: 'TarUsha' },
      offers: {
        '@type': 'Offer',
        price: String(p.price),
        priceCurrency: 'INR',
        availability: 'https://schema.org/InStock',
        url: `${SITE}/fresh-produce.html`,
        seller: { '@type': 'Organization', name: 'TarUsha' },
      },
    }));

    const block = productSchemas.map(p =>
      `\n    <!-- AEO: Product schema — ${p.name} -->${schemaTag(p)}`
    ).join('');

    html = insertBeforeHead(html, block);
    write('fresh-produce.html', html);
    ok(`fresh-produce.html — ${productSchemas.length} Product schemas added`);
    productSchemas.forEach(p => ok(`  ${p.name} — ₹${p.offers.price}`));
  }
}


// ─────────────────────────────────────────────────────────────
// 3. EVENT SCHEMA on workshops.html
// ─────────────────────────────────────────────────────────────
console.log('\n── Fix 3: Event schema (workshops.html) ──');
{
  let html = read('workshops.html');
  if (html.includes('"@type": "Event"')) {
    ok('Event schema already present, skipped');
  } else {
    // Two recurring events: Beginner Workshop & Corporate/School Session
    const events = [
      {
        '@context': 'https://schema.org',
        '@type': 'Event',
        name: 'TarUsha Hydroponics Beginner Workshop — Gurgaon',
        description: 'A hands-on beginner hydroponics training session covering nutrient solutions, pH management, germination, and first harvest. Ideal for home growers and kit owners new to hydroponics.',
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        location: {
          '@type': 'Place',
          name: 'TarUsha Hydroponic Farm',
          address: {
            '@type': 'PostalAddress',
            streetAddress: '2nd Floor, Khatana Palace, Sector 64',
            addressLocality: 'Gurgaon',
            addressRegion: 'Haryana',
            postalCode: '122101',
            addressCountry: 'IN',
          },
        },
        image: `${SITE}/assets/logo.png`,
        organizer: {
          '@type': 'Organization',
          name: 'TarUsha',
          url: SITE,
        },
        offers: {
          '@type': 'Offer',
          url: `${SITE}/workshops.html`,
          availability: 'https://schema.org/InStock',
          priceCurrency: 'INR',
          validFrom: '2026-01-01',
        },
        startDate: '2026-12-05T10:00:00+05:30',
        endDate: '2026-12-05T13:00:00+05:30',
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Event',
        name: 'TarUsha Corporate Hydroponics Learning Session — Gurgaon',
        description: 'An engaging corporate team workshop on sustainable urban farming, hydroponics, and green wall installations. Available on-site at your office or at TarUsha\'s Sector 64 farm.',
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/MixedEventAttendanceMode',
        location: {
          '@type': 'Place',
          name: 'TarUsha Hydroponic Farm (or on-site at your premises)',
          address: {
            '@type': 'PostalAddress',
            streetAddress: '2nd Floor, Khatana Palace, Sector 64',
            addressLocality: 'Gurgaon',
            addressRegion: 'Haryana',
            postalCode: '122101',
            addressCountry: 'IN',
          },
        },
        image: `${SITE}/assets/logo.png`,
        organizer: {
          '@type': 'Organization',
          name: 'TarUsha',
          url: SITE,
        },
        offers: {
          '@type': 'Offer',
          url: `${SITE}/workshops.html`,
          availability: 'https://schema.org/InStock',
          priceCurrency: 'INR',
          validFrom: '2026-01-01',
        },
        startDate: '2026-12-12T10:00:00+05:30',
        endDate: '2026-12-12T14:00:00+05:30',
      },
    ];

    const block = events.map((e, i) =>
      `\n    <!-- AEO: Event schema ${i+1} — ${e.name} -->${schemaTag(e)}`
    ).join('');

    html = insertBeforeHead(html, block);
    write('workshops.html', html);
    ok(`workshops.html — ${events.length} Event schemas added`);
  }
}


// ─────────────────────────────────────────────────────────────
// 4. BREADCRUMB LIST — all pages
// ─────────────────────────────────────────────────────────────
console.log('\n── Fix 4: BreadcrumbList (all pages) ──');

// Map each page to its breadcrumb trail
const breadcrumbMap = {
  'index.html':                   [['Home', '']],
  'about.html':                   [['Home', ''], ['About TarUsha', 'about.html']],
  'solutions.html':               [['Home', ''], ['Solutions', 'solutions.html']],
  'catalog.html':                 [['Home', ''], ['Catalog & Pricing', 'catalog.html']],
  'workshops.html':               [['Home', ''], ['Workshops & Training', 'workshops.html']],
  'microgreens.html':             [['Home', ''], ['Microgreens', 'microgreens.html']],
  'home-gardens.html':            [['Home', ''], ['Home Gardens', 'home-gardens.html']],
  'home-garden-planner.html':     [['Home', ''], ['Home Gardens', 'home-gardens.html'], ['Garden Cost Planner', 'home-garden-planner.html']],
  'commercial-farms.html':        [['Home', ''], ['Commercial Farms', 'commercial-farms.html']],
  'hydroponics-for-interiors.html': [['Home', ''], ['Hydroponics for Interiors', 'hydroponics-for-interiors.html']],
  'fresh-produce.html':           [['Home', ''], ['Fresh Produce & Greens', 'fresh-produce.html']],
  'blog.html':                    [['Home', ''], ['Blog', 'blog.html']],
  'blog-future-kitchen.html':     [['Home', ''], ['Blog', 'blog.html'], ['The Future Kitchen', 'blog-future-kitchen.html']],
  'testimonials.html':            [['Home', ''], ['Client Stories', 'testimonials.html']],
  'plants.html':                  [['Home', ''], ['Plants', 'plants.html']],
  'subsidy.html':                 [['Home', ''], ['Subsidy & Schemes', 'subsidy.html']],
  'sitemap.html':                 [['Home', ''], ['Sitemap', 'sitemap.html']],
};

Object.entries(breadcrumbMap).forEach(([filename, crumbs]) => {
  if (!fs.existsSync(path.join(BASE, filename))) {
    fail(`${filename} — file not found, skipped`);
    return;
  }
  let html = read(filename);
  if (html.includes('"@type": "BreadcrumbList"')) {
    ok(`${filename} — BreadcrumbList already present, skipped`);
    return;
  }
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map(([name, slug], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: `${SITE}/${slug}`,
    })),
  };
  html = insertBeforeHead(html, `\n    <!-- AEO: BreadcrumbList schema -->${schemaTag(schema)}`);
  write(filename, html);
  ok(`${filename} — ${crumbs.map(c => c[0]).join(' > ')}`);
});


// ─────────────────────────────────────────────────────────────
// FINAL VALIDATION — parse all JSON-LD blocks across all pages
// ─────────────────────────────────────────────────────────────
console.log('\n── Final JSON-LD Validation ──');
const allFiles = Object.keys(breadcrumbMap);
let totalBlocks = 0, totalErrors = 0;

allFiles.forEach(filename => {
  if (!fs.existsSync(path.join(BASE, filename))) return;
  const html = read(filename);
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  blocks.forEach((m, i) => {
    totalBlocks++;
    try {
      JSON.parse(m[1]);
    } catch(e) {
      fail(`${filename} block ${i+1}: ${e.message}`);
      totalErrors++;
    }
  });
});

if (totalErrors === 0) {
  ok(`All ${totalBlocks} JSON-LD blocks across ${allFiles.length} pages are valid ✨`);
} else {
  fail(`${totalErrors} invalid blocks found — review above`);
  process.exit(1);
}

console.log('\n🎉 Priority 2 complete!\n');
