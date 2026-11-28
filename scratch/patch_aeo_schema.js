const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'index.html');
let html = fs.readFileSync(filePath, 'utf8');

// --- 1. Fix the existing LocalBusiness block ---
// Update name from "Tarusha" -> "TarUsha", image to absolute URL, add sameAs
const oldLocalBusiness = /"@type": "LocalBusiness",\s*"name": "Tarusha",\s*"image": "assets\/kit-family\.jpg",/;
const newLocalBusinessStart = `"@type": "LocalBusiness",
      "name": "TarUsha",
      "image": "https://tarushafarms.com/assets/logo.png",`;

html = html.replace(oldLocalBusiness, newLocalBusinessStart);

// Add sameAs + url reorder: insert sameAs before the closing of LocalBusiness block
// Find the closing of the LocalBusiness script block and insert sameAs before it
const closingHours = `      ]
    }
    </script>`;

const closingHoursWithSameAs = `      ]
      ,
      "sameAs": [
        "https://www.instagram.com/tarushafarms",
        "https://www.linkedin.com/company/tarusha"
      ]
    }
    </script>`;

// Only replace the FIRST occurrence (LocalBusiness block)
const firstOccurrence = html.indexOf(closingHours);
if (firstOccurrence !== -1) {
  html = html.slice(0, firstOccurrence) + closingHoursWithSameAs + html.slice(firstOccurrence + closingHours.length);
}

// --- 2. Add Organization schema block after the LocalBusiness </script> ---
const organizationSchema = `

    <!-- AEO: Organization schema so AI search engines recognise TarUsha as a brand -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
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
      "description": "TarUsha is a Gurgaon-based hydroponics company specialising in vertical gardens, hydroponic kits, farm-fresh produce delivery, corporate green walls, and hydroponic training workshops.",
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
      "foundingLocation": {
        "@type": "Place",
        "name": "Gurgaon, Haryana, India"
      },
      "areaServed": {
        "@type": "GeoCircle",
        "geoMidpoint": {
          "@type": "GeoCoordinates",
          "latitude": 28.4595,
          "longitude": 77.0266
        },
        "geoRadius": "10000"
      },
      "sameAs": [
        "https://www.instagram.com/tarushafarms",
        "https://www.linkedin.com/company/tarusha"
      ],
      "knowsAbout": [
        "Hydroponics",
        "Vertical Gardening",
        "Indoor Farming",
        "Sustainable Agriculture",
        "Microgreens",
        "Fresh Produce Delivery",
        "Corporate Green Walls",
        "Hydroponic Training"
      ]
    }
    </script>`;

// Insert the Organization block before </head>
html = html.replace('</head>', organizationSchema + '\n</head>');

fs.writeFileSync(filePath, html, 'utf8');
console.log('✅ AEO Organization schema patched into index.html');

// Verify both schemas are present
const hasOrg = html.includes('"@type": "Organization"');
const hasLocalBiz = html.includes('"@type": "LocalBusiness"');
const hasLogo = html.includes('"url": "https://tarushafarms.com/assets/logo.png"');
const hasSameAs = (html.match(/"sameAs"/g) || []).length;
console.log(`   LocalBusiness block: ${hasLocalBiz ? '✅' : '❌'}`);
console.log(`   Organization block:  ${hasOrg ? '✅' : '❌'}`);
console.log(`   Logo as absolute URL: ${hasLogo ? '✅' : '❌'}`);
console.log(`   sameAs occurrences:  ${hasSameAs} (expect 2)`);
