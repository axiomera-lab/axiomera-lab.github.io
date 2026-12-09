import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
for(const file of fs.readdirSync(path.join(root,'data')))if(file.endsWith('.json'))JSON.parse(read('data/'+file));
const source=read('templates/home.html'),home=read('index.html');
assert.equal(home.match(/<section class="hero">[\s\S]*?<\/section>/)[0],source.match(/<section class="hero">[\s\S]*?<\/section>/)[0],'Hero was changed');
const pages=['index.html','contact.html','CONTRIBUTING.html'];
function collect(dir){for(const item of fs.readdirSync(path.join(root,dir),{withFileTypes:true})){const p=dir+'/'+item.name;if(item.isDirectory())collect(p);else if(p.endsWith('.html'))pages.push(p);}}
collect('team');collect('founding-members');collect('news');collect('projects');collect('publications');
let links=0;
for(const p of pages){
  const html=read(p);
  assert(!/(?:href|src)="[^"]*"(?:#|")/.test(html),p+' malformed link attribute');
  for(const tag of ['<title>','name="description"','rel="canonical"','property="og:title"','name="twitter:card"','application/ld+json'])assert(html.includes(tag),p+' missing '+tag);
  assert(html.includes('https://axiomera-lab.github.io/'),p+' missing production metadata');
  for(const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g))JSON.parse(match[1]);
  for(const match of html.matchAll(/(?:href|src)="([^"]+)"/g)){
    const target=match[1];if(/^(https?:|mailto:|data:)/.test(target))continue;
    const [local,fragment]=target.split('#');let dest=path.resolve(root,path.dirname(p),local||path.basename(p));
    assert(fs.existsSync(dest),p+' broken target '+target);if(fs.statSync(dest).isDirectory())dest=path.join(dest,'index.html');
    if(fragment&&dest.endsWith('.html'))assert(fs.readFileSync(dest,'utf8').includes(`id="${fragment}"`),p+' missing fragment '+target);
    links++;
  }
  for(const match of html.matchAll(/<a[^>]*target="_blank"[^>]*>/g))assert(match[0].includes('rel="noopener noreferrer"'));
  for(const match of html.matchAll(/<img\b[^>]*>/g))assert(/alt="[^"]*"/.test(match[0]),p+' image missing alt');
}
for(const folder of ['people','logos'])for(const name of fs.readdirSync(path.join(root,'assets/img',folder))){const data=fs.readFileSync(path.join(root,'assets/img',folder,name));assert(data[0]===137||data[0]===255||data.toString('utf8',0,100).includes('<svg'),'Unrecognised image: '+name);}
assert(!home.includes('id="people"'),'Homepage must not contain founding-member profiles');
assert(read('team/index.html').indexOf('id="neil-vaughan"')<read('team/index.html').indexOf('id="snehil-kumar"'),'Academic team order');
assert(!read('team/index.html').includes('CO-FOUNDER'),'Team cards must use academic roles');
assert(read('founding-members/index.html').includes('CO-FOUNDER'),'Founding recognition missing');
assert(!home.includes('pybrush'),'Incomplete project leaked');
assert.equal((home.match(/<canvas/g)||[]).length,1);
console.log(`PASS: JSON, ${pages.length} HTML pages, ${links} local links/assets, structured data, SEO, safe external tabs, supplied image signatures, unchanged hero.`);
