// Read and extract key content from all 5 target pages + produce_data.js
const fs = require('fs');
const path = require('path');
const BASE = path.join(__dirname, '..');

function extract(filename, patterns) {
  const lines = fs.readFileSync(path.join(BASE, filename), 'utf8').split('\n');
  const hits = [];
  lines.forEach((line, i) => {
    const clean = line.replace(/<[^>]+>/g, '').trim();
    if (clean.length > 5 && patterns.some(p => line.toLowerCase().includes(p.toLowerCase()))) {
      hits.push(`${i+1}: ${clean}`);
    }
  });
  return hits.slice(0, 60);
}

console.log('\n========== workshops.html ==========');
extract('workshops.html', ['h2','h3','h4','price','₹','duration','session','certif','include','batch','beginner','tier','type','what','who','how']).forEach(l => console.log(l));

console.log('\n========== home-gardens.html ==========');
extract('home-gardens.html', ['h2','h3','h4','price','₹','how','what','space','cost','benefit','month','grow','kit','setup']).forEach(l => console.log(l));

console.log('\n========== commercial-farms.html ==========');
extract('commercial-farms.html', ['h2','h3','h4','price','₹','roi','return','how','what','space','cost','timeline','invest','yield']).forEach(l => console.log(l));

console.log('\n========== about.html ==========');
extract('about.html', ['h2','h3','h4','found','mission','who','year','vision','story','team','value']).forEach(l => console.log(l));

console.log('\n========== fresh-produce.html ==========');
extract('fresh-produce.html', ['h2','h3','h4','deliver','area','sector','order','harvest','porter','charge','how','what','min']).forEach(l => console.log(l));

console.log('\n========== produce_data.js (products) ==========');
const pData = fs.readFileSync(path.join(BASE, 'produce_data.js'), 'utf8');
const products = [...pData.matchAll(/\{\s*id:[^}]+\}/gs)];
products.forEach((m, i) => {
  const block = m[0];
  const name = (block.match(/name:\s*['"]([^'"]+)['"]/) || [])[1];
  const price = (block.match(/price:\s*(\d+)/) || [])[1];
  const desc = (block.match(/description:\s*['"]([^'"]+)['"]/) || [])[1];
  const cat = (block.match(/category:\s*['"]([^'"]+)['"]/) || [])[1];
  if(name) console.log(`  [${cat}] ${name} — ₹${price} — ${(desc||'').slice(0,80)}`);
});

console.log('\n========== STORE_CONFIG (harvest/delivery) ==========');
const cfg = pData.match(/STORE_CONFIG[\s\S]*?};/);
if(cfg) console.log(cfg[0].slice(0,600));
