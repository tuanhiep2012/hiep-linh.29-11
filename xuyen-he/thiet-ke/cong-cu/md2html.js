// Đổi THOAI.md thành trang đọc: node md2html.js ../THOAI.md ../thoai.html (cần: npm i marked@12)
const {marked}=require('marked');const fs=require('fs');
let md=fs.readFileSync(process.argv[2],'utf8');md=md.replace(/^(> .*)\n(?=> )/gm,'$1\n>\n').replace(/^(> .*)\n(?=> )/gm,'$1\n>\n').replace(/\n▸ Chọn/g,'\n\n**▸ Chọn**').replace(/^(> .*)\n(?=[^>\n])/gm,'$1\n\n');
let body=marked.parse(md);
const toc=[...md.matchAll(/^(#{1,2}) (.+)$/gm)].filter(m=>!/^Kịch bản thoại/.test(m[2])).map(m=>m[2]);
body=body.replace(/<h([12])>(.*?)<\/h\1>/g,(a,l,t)=>{const id='s'+Math.abs([...t].reduce((h,c)=>h*31+c.charCodeAt(0)|0,7));return `<h${l} id="${id}">${t}</h${l}>`});
const ids=[...body.matchAll(/<h([12]) id="(s\d+)">(.*?)<\/h\1>/g)].filter(m=>!/^Kịch bản thoại/.test(m[3].replace(/<[^>]+>/g,'')));
const nav=ids.map(m=>`<a class="l${m[1]}" href="#${m[2]}">${m[3].replace(/<[^>]+>/g,'')}</a>`).join('');
fs.writeFileSync(process.argv[3],`<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Bá Vương Xuyên Hè — Kịch bản thoại</title>
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;800&family=Be+Vietnam+Pro:wght@400;600&display=swap" rel="stylesheet">
<style>:root{color-scheme:light dark;--bg:light-dark(#fff8e6,#1a1410);--ink:light-dark(#2a1d10,#f6ead2);--card:light-dark(#fffdf6,#251c15);--line:light-dark(#ecdcb8,#3d2f22);--mute:light-dark(#7a6248,#b9a283);--acc:#e8401c}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.65 "Be Vietnam Pro",system-ui,sans-serif}
header{background:#ffb43a;color:#2a1d10;padding:18px 16px}header h1{font:800 clamp(26px,5vw,40px) "Baloo 2",sans-serif;margin:0}header p{margin:2px 0 0}
.wrap{max-width:1200px;margin:0 auto;display:grid;grid-template-columns:260px minmax(0,1fr);gap:24px;padding:16px}
@media(max-width:860px){.wrap{grid-template-columns:1fr}nav{position:static!important;max-height:none!important}}
nav{position:sticky;top:12px;max-height:calc(100vh - 24px);overflow:auto;font-size:14px;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:10px}
nav a{display:block;color:var(--ink);text-decoration:none;padding:3px 6px;border-radius:6px}nav a:hover{background:var(--line)}nav a.l1{font-weight:600;margin-top:8px;color:var(--acc)}nav a.l2{padding-left:14px}
main{min-width:0}h1,h2,h3{font-family:"Baloo 2",sans-serif;line-height:1.15}main h1{font-size:30px;border-bottom:3px solid var(--acc);padding-bottom:4px;margin-top:36px}main h2{font-size:24px;margin-top:32px}main h3{font-size:19px;margin-top:22px}
blockquote{margin:6px 0;padding:6px 12px;background:var(--card);border-left:4px solid #ffb43a;border-radius:0 8px 8px 0}blockquote p{margin:2px 0}blockquote strong{color:var(--acc)}
table{border-collapse:collapse;width:100%;font-size:14px;margin:8px 0;display:block;overflow-x:auto}th,td{border:1px solid var(--line);padding:6px 8px;vertical-align:top;text-align:left}th{background:var(--card)}
ul{padding-left:22px}li{margin:3px 0}code{background:var(--line);padding:0 4px;border-radius:4px;font-size:.9em}hr{border:0;border-top:1px dashed var(--line);margin:28px 0}em{color:var(--mute)}
</style></head><body><header><h1>Kịch bản thoại</h1><p>Bá Vương Xuyên Hè · GĐ1 · Phần 1: Mở đầu, Đường 1, Làng Bến Đò (chờ duyệt giọng văn)</p></header>
<div class="wrap"><nav>${nav}</nav><main>${body}</main></div></body></html>`);
