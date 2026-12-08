const {chromium,devices}=require('playwright');const fs=require('fs');
const map=JSON.parse(fs.readFileSync('img-map.json'));const style=fs.readFileSync('home-head-style.html','utf8');
function transform(html){for(const x of map){const lazy=!x.old.endsWith('/neat-frame.png');html=html.split(`src="${x.old}"`).join(`src="${x.new}"`+(lazy?' loading="lazy"':''));}return html.replace('</head>',style+'</head>');}
async function run(b,opt,mod,blockImg){const c=await b.newContext(opt);const p=await c.newPage();
 await p.route(/\.mp4/,r=>r.abort());
 if(blockImg) await p.route(/optimized\/.*\.webp/,async r=>{await new Promise(z=>setTimeout(z,60000));r.continue().catch(()=>{})});
 if(mod) await p.route('https://www.virtualfrontdesk.com/',async r=>{const resp=await r.fetch();r.fulfill({response:resp,body:transform(await resp.text())})});
 await p.goto('https://www.virtualfrontdesk.com/',{waitUntil:'load',timeout:90000});
 for(let y=0;y<40000;y+=500){await p.evaluate(y=>scrollTo(0,y),y);await p.waitForTimeout(blockImg?40:150);}
 await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(blockImg?500:4000);
 const r=await p.evaluate(()=>[...document.querySelectorAll('img')].filter(i=>/virtualfrontdesk|b-cdn/.test(i.src)).map(i=>{const a=i.getBoundingClientRect();return [i.src.split('/').pop().replace(/\.\w+$/,''),Math.round(a.width),Math.round(a.height),Math.round(a.top+scrollY),i.complete&&i.naturalWidth>0]}));
 const docH=await p.evaluate(()=>document.documentElement.scrollHeight);if(blockImg){await c.close().catch(()=>{});}else await c.close();return {r,docH};}
(async()=>{const b=await chromium.launch();
for (const [n,opt] of [['phone',devices['Pixel 7']],['tablet',{viewport:{width:820,height:1180}}],['desktop',{viewport:{width:1440,height:900}}]]){
 const base=await run(b,opt,false,false),mod=await run(b,opt,true,false),unl=await run(b,opt,true,true);
 const diff=[],res=[],broken=mod.r.filter(x=>x[1]>0&&!x[4]&&!/profiles|cta-bg/.test(x[0])).map(x=>x[0]);
 base.r.forEach((x,i)=>{const y=mod.r[i];if(!y||x[0]!==y[0]||Math.abs(x[1]-y[1])>1||Math.abs(x[2]-y[2])>1||Math.abs(x[3]-y[3])>2)diff.push([x,y]);const u=unl.r[i];if(x[1]>0&&u&&Math.abs(u[2]-x[2])>2)res.push([x[0],x[2],u[2]]);});
 console.log(n,'docH',base.docH,mod.docH,'| layout diffs',diff.length,JSON.stringify(diff.slice(0,6)),'| not reserved',res.length,JSON.stringify(res),'| not loaded',JSON.stringify(broken));}
await b.close();})();
