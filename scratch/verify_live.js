const http = require('http');
http.get('http://localhost:3000/', res => {
  let d = '';
  res.on('data', c => d += c);
  res.on('end', () => {
    const schemas = [...d.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    console.log('Schema blocks found: ' + schemas.length);
    schemas.forEach((m, i) => {
      try {
        const p = JSON.parse(m[1]);
        const keys = Object.keys(p).join(', ');
        console.log(`  Block ${i+1}: @type="${p['@type']}" | keys: ${keys}`);
      } catch(e) {
        console.log(`  Block ${i+1}: PARSE ERROR — ${e.message}`);
      }
    });
    const hasCanon = d.includes('rel="canonical"');
    const hasAbsOG = d.includes('content="https://tarushafarms.com/assets/');
    const hasWebSite = d.includes('"@type": "WebSite"');
    const hasAggRating = d.includes('"@type": "AggregateRating"');
    console.log(`  canonical tag:   ${hasCanon ? '✅' : '❌'}`);
    console.log(`  absolute OG URL: ${hasAbsOG ? '✅' : '❌'}`);
    console.log(`  WebSite schema:  ${hasWebSite ? '✅' : '❌'}`);
    console.log(`  AggregateRating: ${hasAggRating ? '✅' : '❌'}`);
  });
});
