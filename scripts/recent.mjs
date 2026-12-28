// What is already covered, so a run need not read the content. Usage: node scripts/recent.mjs [word]
import {readdirSync,readFileSync} from 'node:fs';
const word=(process.argv[2]||'').toLowerCase();
const read=dir=>readdirSync('src/content/'+dir).filter(f=>f.endsWith('.md')).map(f=>{
  const t=readFileSync(`src/content/${dir}/${f}`,'utf8');
  const get=k=>(t.match(new RegExp(`^${k}:\\s*"?(.*?)"?\\s*$`,'m'))||[])[1]||'';
  return {slug:`${dir}/${f.slice(0,-3)}`,date:get('date'),title:get('title')};
});
const all=word?[...read('developing'),...read('actions')].filter(x=>(x.slug+x.title).toLowerCase().includes(word)):read('developing');
all.sort((a,b)=>b.date.localeCompare(a.date));
for(const x of all.slice(0,40)) console.log(x.date,x.slug,'|',x.title);
