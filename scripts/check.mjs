import {readFile,readdir,access} from 'node:fs/promises';
import {resolve,dirname} from 'node:path';
const root=resolve('dist');
const pages=(await readdir(root)).filter(f=>f.endsWith('.html'));
const errors=[];
const site='https://northwickmarshall.com/';
const sitemap=await readFile(resolve(root,'sitemap.xml'),'utf8');
const robots=await readFile(resolve(root,'robots.txt'),'utf8');
const locations=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match=>match[1]);
const titles=new Set(), descriptions=new Set();
if(locations.length!==pages.length-1 || !robots.includes('Sitemap: '+site+'sitemap.xml') || /Disallow: *\//i.test(robots)) errors.push('Invalid sitemap or robots.txt');
for(const page of pages){
 const html=await readFile(resolve(root,page),'utf8');
 if((html.match(/<h1[ >]/g)||[]).length!==1)errors.push(`${page}: expected one main heading`);
 if(/lorem ipsum|consectetur adipiscing|Matt Smith|Craig Charles|github\.io|northwickmarshall\.co\.uk/i.test(html))errors.push(page+': preview content');
 if(page==='404.html'){
   if(!html.includes('name="robots" content="noindex"')) errors.push('404 must be excluded');
 }else{
   const url=site+(page==='index.html'?'':page);
   if(!locations.includes(url)||html.includes('noindex')||!html.includes(`rel="canonical" href="${url}"`)||!html.includes(`property="og:url" content="${url}"`)) errors.push(page+': invalid indexing metadata');
   const graph=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1])['@graph'];
   if(!graph.some(item=>item.url===url)) errors.push(page+': missing schema URL');
   const title=html.match(/<title>(.*?)<\/title>/)?.[1];
   const description=html.match(/name="description" content="([^"]+)"/)?.[1];
   if(!title||!description||titles.has(title)||descriptions.has(description)) errors.push(page+': duplicate or missing metadata');
   titles.add(title); descriptions.add(description);
   await access(resolve(root,html.match(/property="og:image" content="([^"]+)"/)[1].slice(site.length)));
 }
 for(const match of html.matchAll(/(?:href|src)="([^"#]+)(?:#[^"]*)?"/g)){
  const target=match[1].split('?')[0];if(/^(https?:|mailto:|tel:|data:)/.test(target))continue;
  try{await access(resolve(dirname(resolve(root,page)),target));}catch{errors.push(`${page}: missing ${target}`);}
 }
 for(const img of html.matchAll(/<img\b[^>]*>/g))if(!/alt="[^"]*"/.test(img[0]))errors.push(`${page}: missing image alt text`);
 if(/href="#"|href="tel:.*(?:0000|1234)|<i>|<em>/.test(html))errors.push(`${page}: unexpected placeholder link or italic`);
}
if(errors.length){console.error(errors.join('\n'));process.exit(1);}
console.log(`Checked ${pages.length} pages: links, assets, headings, image alternatives and production SEO pass`);
