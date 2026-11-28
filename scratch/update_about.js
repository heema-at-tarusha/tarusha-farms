/**
 * Updates about.html with:
 * - Redesigned Our Story, What We Do, Founders (Heema Hemant Kumar & Hemant Kumar), and Our Vision sections
 * - SEO & AEO optimizations (title, meta description, OG/Twitter, AboutPage + Person schemas, updated FAQPage, LocalBusiness, BreadcrumbList)
 * - Preserves Header, Consultation section, WhatsApp widget, and Footer verbatim
 */

const fs = require('fs');
const path = require('path');

const aboutPath = path.join(__dirname, '..', 'about.html');
const original = fs.readFileSync(aboutPath, 'utf8');

// Extract exact header (from <!-- Header Navigation --> to </header>)
const headerMatch = original.match(/([ \t]*<!-- Header Navigation -->[\s\S]*?<\/header>)/);
if (!headerMatch) throw new Error('Could not find header block');
const headerBlock = headerMatch[1];

// Extract exact consultation section through end of file
const consultMatch = original.match(/([ \t]*<!-- Lead Generation Section -->[\s\S]*)$/);
if (!consultMatch) throw new Error('Could not find consultation+footer block');
const tailBlock = consultMatch[1];

const headAndBodyStart = `<!DOCTYPE html>
<html lang="en">
<head>

    <!-- Google Tag Manager -->
    <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
    new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
    j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
    'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
    })(window,document,'script','dataLayer','GTM-K6JV297H');</script>
    <!-- End Google Tag Manager -->
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <!-- Premium SEO Metadata -->
    <title>About TarUsha | Our Story, Founders &amp; Vision — Hydroponics Gurgaon</title>
    <meta name="description" content="Discover the story behind TarUsha, co-founded by Heema Hemant Kumar and Hemant Kumar in Gurgaon. Learn how we make home growing, hydroponic systems, vertical gardens, managed farms, and fresh produce accessible.">
    <meta name="keywords" content="About TarUsha, TarUsha founders, Heema Hemant Kumar, Hemant Kumar, Hydroponics Gurgaon, Urban Farming India, Home and Terrace Growing, Vertical Gardens Gurgaon, Managed Hydroponic Farms, Fresh Produce Microgreens">
    <meta name="author" content="TarUsha">
    <meta name="robots" content="index, follow">
    <link rel="canonical" href="https://tarushafarms.com/about.html">

    <!-- OpenGraph (Facebook / LinkedIn) SEO -->
    <meta property="og:type" content="website">
    <meta property="og:url" content="https://tarushafarms.com/about.html">
    <meta property="og:title" content="About TarUsha | Our Story, Founders &amp; Vision">
    <meta property="og:description" content="We believe everyone should have the choice to grow their own food. Meet TarUsha co-founders Heema Hemant Kumar and Hemant Kumar and explore our story and vision.">
    <meta property="og:image" content="https://tarushafarms.com/assets/kit-family.jpg">

    <!-- Twitter SEO -->
    <meta property="twitter:card" content="summary_large_image">
    <meta property="twitter:url" content="https://tarushafarms.com/about.html">
    <meta property="twitter:title" content="About TarUsha | Our Story, Founders &amp; Vision">
    <meta property="twitter:description" content="We believe everyone should have the choice to grow their own food. Meet TarUsha co-founders Heema Hemant Kumar and Hemant Kumar.">
    <meta property="twitter:image" content="https://tarushafarms.com/assets/kit-family.jpg">

    <!-- Fonts & Icons -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="styles.css">

    <!-- Favicon (Inline leafy green vector) -->
    <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><path d='M50 15 C30 35 30 70 50 85 C70 70 70 35 50 15 Z' fill='%2355833d'/><path d='M50 15 C40 40 40 70 50 85 Z' fill='%231E3F20'/></svg>">

    <!-- Google JSON-LD Structured Data Schema for Local Business SEO -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": "TarUsha",
      "image": "https://tarushafarms.com/assets/logo.png",
      "description": "TarUsha brings together practical growing solutions, hydroponic technology, and hands-on experience to make food growing accessible in Gurgaon and Delhi NCR.",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "2nd Floor, Khatana Palace, Sector 64",
        "addressLocality": "Gurgaon",
        "addressRegion": "Haryana",
        "postalCode": "122101",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 28.4595,
        "longitude": 77.0266
      },
      "url": "https://tarushafarms.com",
      "telephone": "+919220902015",
      "priceRange": "$$",
      "email": "sales@tarusha.in",
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday"
          ],
          "opens": "09:00",
          "closes": "18:00"
        }
      ]
    }
    </script>

    <!-- AEO: AboutPage, Organization & Founder Person Schemas -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "name": "About TarUsha",
      "url": "https://tarushafarms.com/about.html",
      "description": "We believe everyone should have the choice to grow their own food. Learn about TarUsha's story, our five areas of work, and our co-founders Heema Hemant Kumar and Hemant Kumar.",
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".about-hero-lead",
          ".vision-closing-quote"
        ]
      },
      "mainEntity": {
        "@type": "Organization",
        "name": "TarUsha",
        "alternateName": "Tarusha Farms",
        "url": "https://tarushafarms.com",
        "logo": {
          "@type": "ImageObject",
          "url": "https://tarushafarms.com/assets/logo.png",
          "width": 450,
          "height": 150
        },
        "email": "sales@tarusha.in",
        "telephone": "+919220902015",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "2nd Floor, Khatana Palace, Sector 64",
          "addressLocality": "Gurgaon",
          "addressRegion": "Haryana",
          "postalCode": "122101",
          "addressCountry": "IN"
        },
        "sameAs": [
          "https://www.instagram.com/tarushafarms",
          "https://www.linkedin.com/company/tarusha"
        ],
        "founder": [
          {
            "@type": "Person",
            "name": "Heema Hemant Kumar",
            "jobTitle": "Co-founder | Business Development and Project Conceptualisation",
            "description": "Leads business development, client requirements, and project conceptualisation at TarUsha — spanning hydroponic installations, vertical gardens, corporate wellness initiatives, school programmes, and home-growing projects.",
            "worksFor": {
              "@type": "Organization",
              "name": "TarUsha"
            },
            "knowsAbout": [
              "Business Development",
              "Project Conceptualisation",
              "Urban Farming",
              "Corporate Wellness Initiatives",
              "School Hydroponics Programmes",
              "Home Growing Solutions"
            ]
          },
          {
            "@type": "Person",
            "name": "Hemant Kumar",
            "jobTitle": "Co-founder | Farm Operations and Execution",
            "description": "Leads farm operations and execution at TarUsha, translating growing concepts into workable systems across cultivation, infrastructure, and on-ground farm operations.",
            "worksFor": {
              "@type": "Organization",
              "name": "TarUsha"
            },
            "knowsAbout": [
              "Farm Operations",
              "Hydroponic System Execution",
              "Cultivation Infrastructure",
              "Commercial Managed Farms",
              "Urban Agricultural Engineering"
            ]
          }
        ]
      }
    }
    </script>

    <!-- AEO: FAQPage schema for About TarUsha -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is TarUsha?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "TarUsha is a Gurgaon-based urban growing and hydroponics company founded with the belief that everyone should have the choice to grow their own food. We offer home and terrace growing solutions, hydroponic systems and vertical gardens, managed commercial farms, fresh produce and microgreens, and hands-on learning workshops."
          }
        },
        {
          "@type": "Question",
          "name": "Who are the founders of TarUsha?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "TarUsha is co-founded by Heema Hemant Kumar (Co-founder, Business Development and Project Conceptualisation) and Hemant Kumar (Co-founder, Farm Operations and Execution). Together they bring business vision and operational execution to take growing ideas from concept to cultivation."
          }
        },
        {
          "@type": "Question",
          "name": "Where is TarUsha based?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "TarUsha is based at 2nd Floor, Khatana Palace, Sector 64, Gurgaon, Haryana 122101. We serve customers across Gurgaon, Delhi NCR, and undertake managed farm projects across India."
          }
        },
        {
          "@type": "Question",
          "name": "What does TarUsha do?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "TarUsha's work spans five areas: Home and Terrace Growing, Hydroponic Systems and Vertical Gardens, Managed Commercial Farms, Fresh Produce and Microgreens delivery, and Learning and Experiences including workshops, school programmes, and working farm visits."
          }
        },
        {
          "@type": "Question",
          "name": "How can I contact TarUsha?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You can reach us via WhatsApp at +91 92209 02015, email at sales@tarusha.in or contact@tarushafarms.com, or visit our farm at 2nd Floor, Khatana Palace, Sector 64, Gurgaon."
          }
        }
      ]
    }
    </script>

    <!-- AEO: BreadcrumbList schema -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://tarushafarms.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "About TarUsha",
          "item": "https://tarushafarms.com/about.html"
        }
      ]
    }
    </script>
</head>
<body>

    <!-- Google Tag Manager (noscript) -->
    <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-K6JV297H"
    height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
    <!-- End Google Tag Manager (noscript) -->

`;

const mainSections = `
    <!-- Main Dynamic Container -->
    <div id="landing-page-view">
        <main>
            <!-- Section 1: About TarUsha / Our Story -->
            <section class="about-story-hero" id="about" aria-labelledby="about-heading">
                <div class="container about-story-grid">
                    <div class="about-story-text">
                        <span class="badge">Our Story</span>
                        <h1 id="about-heading">About TarUsha</h1>
                        <p class="about-hero-lead">
                            We believe everyone should have the choice to grow their own food.
                        </p>

                        <div class="about-story-body">
                            <p>
                                What if growing your own food didn't require a farm, a large garden or even a green thumb?
                            </p>
                            <p>
                                What if an unused balcony, a terrace corner, a small courtyard or an overlooked space in your home could become a place where you grow something fresh?
                            </p>
                            <p class="about-story-emphasis">
                                That is the thought that led to TarUsha.
                            </p>
                            <p>
                                We started TarUsha with a simple belief: everyone should have the opportunity to experience growing their own food.
                            </p>
                            <p>
                                We are not trying to turn every household into an urban farm. Nor do we believe that the future of food lies only in building large commercial hydroponic farms.
                            </p>
                            <p class="about-story-emphasis">
                                We believe there is another way.
                            </p>
                            <p>
                                A way where people can start small, use the spaces they already have and discover the joy and practicality of growing some of their own food.
                            </p>
                            <p>
                                It could be a few lettuce plants on a balcony, herbs outside the kitchen, microgreens on a shelf or a productive vegetable garden on a terrace. The scale doesn't matter. What matters is having the choice to begin.
                            </p>
                            <p>
                                And perhaps you will love growing your own food. Perhaps you won't. You might discover that you enjoy harvesting your own lettuce but don't particularly enjoy maintaining the garden. Or you may find that growing a few herbs is all you need.
                            </p>
                            <p>
                                That's perfectly fine.
                            </p>
                            <p class="about-story-emphasis">
                                Our job is not to convince everyone to become a farmer. It is to make the experience accessible so that people can make that choice for themselves.
                            </p>
                        </div>
                    </div>

                    <aside class="about-story-visual" aria-label="TarUsha Urban Growing Highlight">
                        <div class="about-photo-frame">
                            <img src="assets/kit-family.jpg" alt="Family growing fresh hydroponic greens at home with TarUsha in Gurgaon">
                            <div class="about-photo-caption">
                                <span>🌱 Sector 64, Gurgaon</span>
                                <span>Accessible Urban Growing</span>
                            </div>
                        </div>
                        <blockquote class="about-pull-quote">
                            <p>"The scale doesn't matter. What matters is having the choice to begin."</p>
                        </blockquote>
                    </aside>
                </div>
            </section>

            <!-- Section 2: What We Do -->
            <section class="about-what-we-do" id="what-we-do" aria-labelledby="what-we-do-heading">
                <div class="container">
                    <div class="about-section-header">
                        <span class="badge">What We Do</span>
                        <h2 id="what-we-do-heading">Practical Growing Solutions for Urban Spaces</h2>
                        <p>
                            At TarUsha, we bring together practical growing solutions, technology and hands-on experience to make food growing possible in urban spaces.
                        </p>
                    </div>

                    <div class="about-pillars-grid">
                        <article class="about-pillar-card">
                            <div>
                                <div class="about-pillar-icon" aria-hidden="true">🏡</div>
                                <h3>Home and Terrace Growing</h3>
                                <p>
                                    Designing and installing productive gardens in spaces of all sizes using hydroponics and other suitable growing methods.
                                </p>
                            </div>
                            <a href="home-gardens.html" class="about-pillar-link">Explore Home Gardens &rarr;</a>
                        </article>

                        <article class="about-pillar-card">
                            <div>
                                <div class="about-pillar-icon" aria-hidden="true">🌿</div>
                                <h3>Hydroponic Systems and Vertical Gardens</h3>
                                <p>
                                    Making productive use of balconies, terraces, walls and otherwise underutilised spaces.
                                </p>
                            </div>
                            <a href="solutions.html" class="about-pillar-link">Explore Hydroponic Systems &rarr;</a>
                        </article>

                        <article class="about-pillar-card">
                            <div>
                                <div class="about-pillar-icon" aria-hidden="true">🚜</div>
                                <h3>Managed Farms</h3>
                                <p>
                                    Helping landowners and investors establish and operate professionally managed commercial farms with the right infrastructure, systems and expertise.
                                </p>
                            </div>
                            <a href="commercial-farms.html" class="about-pillar-link">Explore Managed Farms &rarr;</a>
                        </article>

                        <article class="about-pillar-card">
                            <div>
                                <div class="about-pillar-icon" aria-hidden="true">🥗</div>
                                <h3>Fresh Produce and Microgreens</h3>
                                <p>
                                    Growing and delivering fresh produce that brings people closer to the source of their food.
                                </p>
                            </div>
                            <a href="fresh-produce.html" class="about-pillar-link">Order Fresh Produce &rarr;</a>
                        </article>

                        <article class="about-pillar-card">
                            <div>
                                <div class="about-pillar-icon" aria-hidden="true">🎓</div>
                                <h3>Learning and Experiences</h3>
                                <p>
                                    Workshops, school programmes, training and working farm visits that allow people to understand how food is grown.
                                </p>
                            </div>
                            <a href="workshops.html" class="about-pillar-link">Explore Workshops &rarr;</a>
                        </article>
                    </div>

                    <div class="about-what-closing">
                        Whether someone wants to grow a handful of herbs at home or explore a professionally managed commercial farm, we help them understand what is possible and make it happen.
                    </div>
                </div>
            </section>

            <!-- Section 3: The People Behind TarUsha -->
            <section class="about-founders-section" id="founders" aria-labelledby="founders-heading">
                <div class="container">
                    <div class="about-section-header">
                        <span class="badge">The People Behind TarUsha</span>
                        <h2 id="founders-heading">Meet Our Co-Founders</h2>
                        <p>
                            TarUsha is built on the complementary strengths of its two founders, Heema and Hemant Kumar.
                        </p>
                    </div>

                    <div class="about-founders-grid">
                        <!-- Founder 1: Heema Hemant Kumar -->
                        <article class="founder-card" itemscope itemtype="https://schema.org/Person">
                            <div class="founder-card-header">
                                <div class="founder-monogram" aria-hidden="true">HH</div>
                                <div>
                                    <h3 itemprop="name">Heema Hemant Kumar</h3>
                                    <p class="founder-role" itemprop="jobTitle">Co-founder | Business Development and Project Conceptualisation</p>
                                </div>
                            </div>

                            <div class="founder-focus-tags" aria-label="Areas of focus and contribution">
                                <span class="founder-focus-tag">Business Development</span>
                                <span class="founder-focus-tag">Project Conceptualisation</span>
                                <span class="founder-focus-tag">Corporate Wellness &amp; Schools</span>
                                <span class="founder-focus-tag">Home-Growing Projects</span>
                            </div>

                            <div class="founder-bio" itemprop="description">
                                <p>
                                    Heema brings together the business, customer and experiential aspects of TarUsha.
                                </p>
                                <p>
                                    Her interest in food, health and sustainability drives her belief that growing food should become a more accessible part of everyday urban life.
                                </p>
                                <p>
                                    She leads business development, understands client requirements and translates ideas into practical growing solutions. From conceptualising hydroponic installations and vertical gardens to developing corporate wellness initiatives, school programmes and home-growing projects, she works at the intersection of people, spaces and possibilities.
                                </p>
                                <p>
                                    Her focus is on making growing solutions relevant to real people and real spaces rather than simply introducing technology for its own sake.
                                </p>
                                <p>
                                    She believes awareness is the first step towards change. Once people understand that they can grow food in spaces they already have, they can decide what role growing their own food should play in their lives.
                                </p>
                            </div>
                        </article>

                        <!-- Founder 2: Hemant Kumar -->
                        <article class="founder-card" itemscope itemtype="https://schema.org/Person">
                            <div class="founder-card-header">
                                <div class="founder-monogram" aria-hidden="true">HK</div>
                                <div>
                                    <h3 itemprop="name">Hemant Kumar</h3>
                                    <p class="founder-role" itemprop="jobTitle">Co-founder | Farm Operations and Execution</p>
                                </div>
                            </div>

                            <div class="founder-focus-tags" aria-label="Areas of focus and contribution">
                                <span class="founder-focus-tag">Farm Operations</span>
                                <span class="founder-focus-tag">System Execution</span>
                                <span class="founder-focus-tag">Cultivation &amp; Infrastructure</span>
                                <span class="founder-focus-tag">On-Ground Delivery</span>
                            </div>

                            <div class="founder-bio" itemprop="description">
                                <p>
                                    Hemant brings the operational focus to TarUsha.
                                </p>
                                <p>
                                    He is responsible for translating growing concepts into workable systems and ensuring that the practical aspects of cultivation, infrastructure and farm operations come together.
                                </p>
                                <p>
                                    His role focuses on the execution and operational side of TarUsha's growing projects, from establishing growing systems to supporting their functioning on the ground.
                                </p>
                                <p>
                                    He believes that successful food-growing solutions need more than good ideas. They need sound planning, appropriate technology and consistent execution.
                                </p>
                            </div>
                        </article>
                    </div>

                    <div class="founders-bridge-banner">
                        <p>
                            Together, Heema and Hemant bring the business vision and operational understanding required to take TarUsha's ideas from concept to cultivation.
                        </p>
                    </div>
                </div>
            </section>

            <!-- Section 4: Our Vision -->
            <section class="about-vision-section" id="vision" aria-labelledby="vision-heading">
                <div class="container about-vision-inner">
                    <span class="badge">Our Vision</span>
                    <h2 id="vision-heading">A Future Where Growing Food Feels Natural</h2>

                    <p class="about-vision-lead">
                        We envision a future where growing some of your own food is no longer considered unusual or complicated.
                    </p>

                    <div class="about-vision-body">
                        <p>
                            Where homes make productive use of their available spaces. Where children understand where their food comes from. Where families have the opportunity to experience the journey from planting a seed to harvesting something they can eat.
                        </p>
                        <p>
                            And where businesses and landowners can explore food production through professionally designed and managed growing systems.
                        </p>
                    </div>

                    <div class="vision-closing-quote">
                        <p>
                            We don't believe everyone needs to grow everything they eat. But we do believe everyone deserves the opportunity to try.
                        </p>
                        <p>
                            Because sometimes, all it takes is one small garden to change the way you look at food.
                        </p>
                    </div>

                    <div class="about-vision-actions">
                        <a href="solutions.html" class="btn btn-outline">Explore Our Solutions</a>
                        <a href="#consultation" class="btn btn-primary" style="background-color: var(--accent); color: var(--primary); border-color: var(--accent);">Book a Free Consultation</a>
                    </div>
                </div>
            </section>

`;

const finalHtml = headAndBodyStart + headerBlock + '\n' + mainSections + tailBlock;
fs.writeFileSync(aboutPath, finalHtml, 'utf8');
console.log('✅ about.html successfully redesigned and written.');

// Validate all JSON-LD blocks in about.html
const blocks = [...finalHtml.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
console.log(`Found ${blocks.length} JSON-LD schema blocks in about.html:`);
blocks.forEach((m, i) => {
  const parsed = JSON.parse(m[1]);
  console.log(`  ✅ Block ${i+1}: @type="${parsed['@type']}"`);
});
