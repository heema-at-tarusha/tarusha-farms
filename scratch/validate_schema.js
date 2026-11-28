// Validate both JSON-LD blocks in index.html parse cleanly
const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const scriptBlocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
let allOk = true;
scriptBlocks.forEach((match, i) => {
  try {
    const parsed = JSON.parse(match[1]);
    console.log(`✅ Block ${i+1}: @type="${parsed['@type']}" — valid JSON-LD`);
  } catch(e) {
    console.error(`❌ Block ${i+1}: INVALID JSON — ${e.message}`);
    allOk = false;
  }
});
if (allOk) console.log('\n✅ All schema blocks are valid JSON-LD');
else process.exit(1);
