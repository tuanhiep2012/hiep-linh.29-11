const {marked}=require('marked');const fs=require('fs');
let md=fs.readFileSync(process.argv[2],'utf8');
md=md.replace(/^# .*\n/,'').replace(/^> Phần thứ ba.*\n/m,'');
for(let i=0;i<2;i++)md=md.replace(/^(> .*)\n(?=> )/gm,'$1\n>\n');
md=md.replace(/^(> .*)\n(?=[^>\n])/gm,'$1\n\n');
let body=marked.parse(md);
let n=0;body=body.replace(/<h([23])>(.*?)<\/h\1>/g,(a,l,t)=>`<h${l} id="s${++n}">${t}</h${l}>`);
const nav=[...body.matchAll(/<h2 id="(s\d+)">(.*?)<\/h2>/g)].map(m=>`<a href="#${m[1]}">${m[2].replace(/<[^>]+>/g,'').replace(/ –.*/,'')}</a>`).join('');
fs.writeFileSync(process.argv[3],`<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Bá Vương Xuyên Không — Kịch bản</title>
<meta name="claude:search" content="Kịch bản game Bá Vương Xuyên Không, bản nháp để đọc duyệt: Phong cứu người ở bãi cọc Bạch Đằng rồi xuyên không về thời Trần 1285–1288. Trang đọc dài có thanh mục lục, thoại mở đầu và đoạn kết, dàn ý bốn chặng, lối chơi, phần sử và hư cấu. Giống một tài liệu kịch bản phim hay cốt truyện game.">
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;800&family=Be+Vietnam+Pro:wght@400;600&display=swap" rel="stylesheet">
<style>:root{color-scheme:light dark;--bg:light-dark(#f4efe3,#10191c);--ink:light-dark(#1d2326,#ece5d4);--card:light-dark(#fffaf0,#18252a);--line:light-dark(#dcd2bd,#2c3d42);--mute:light-dark(#5f625a,#a9b0a6);--acc:light-dark(#b3261e,#ff6b5e);--river:#123c44}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.65 "Be Vietnam Pro",system-ui,sans-serif;overflow-x:clip}
header{background:var(--river);color:#ece5d4;padding:28px 16px 0;position:relative;overflow:hidden}
.hw{max-width:1240px;margin:0 auto;position:relative;z-index:1}
header h1{font:800 clamp(34px,6vw,52px)/1.05 "Baloo 2",sans-serif;margin:0}
header p{margin:8px 0 0;max-width:70ch}
.tag{display:inline-block;background:#b3261e;color:#fff;font-weight:600;font-size:14px;padding:2px 10px;border-radius:12px;margin-top:12px}
header svg{display:block;width:100%;height:120px;margin-top:10px}
.scroll{display:flex;gap:6px;overflow-x:auto;padding:10px 16px;background:var(--card);border-bottom:1px solid var(--line)}
.scroll a{flex:none;color:var(--ink);text-decoration:none;font-size:14px;padding:6px 12px;border-radius:16px;border:1px solid var(--line)}
.scroll a:hover,.scroll a:focus-visible{background:var(--line)}
@media(min-width:900px){.scroll{position:sticky;top:0;z-index:2}}
html{scroll-padding-top:72px}
.dv{max-width:1240px;margin:20px auto 0;padding:0 16px}
.dv div{background:var(--card);border:2px solid var(--acc);border-radius:12px;padding:12px 16px}
.dv h2{font:800 22px "Baloo 2",sans-serif;margin:0 0 4px}.dv ul{margin:0;padding-left:20px}
main{max-width:860px;margin:0 auto;padding:8px 16px 60px}
h2,h3{font-family:"Baloo 2",sans-serif;line-height:1.15}
main h2{font-size:30px;border-bottom:3px solid var(--acc);padding-bottom:4px;margin-top:44px}main h3{font-size:20px;margin-top:28px}
blockquote{margin:6px 0;padding:6px 12px;background:var(--card);border-left:4px solid var(--river);border-radius:0 8px 8px 0}
:root[data-theme=dark] blockquote{border-left-color:#5fa3ad}@media(prefers-color-scheme:dark){:root:not([data-theme=light]) blockquote{border-left-color:#5fa3ad}}
blockquote p{margin:2px 0}blockquote strong{color:var(--acc)}
table{border-collapse:collapse;width:100%;font-size:14px;margin:10px 0;display:block;overflow-x:auto}
th,td{border:1px solid var(--line);padding:6px 8px;vertical-align:top;text-align:left}th{background:var(--card)}
ul{padding-left:22px}li{margin:4px 0}code{background:var(--line);padding:0 4px;border-radius:4px;font-size:.9em;overflow-wrap:anywhere}
hr{border:0;border-top:1px dashed var(--line);margin:32px 0}em{color:var(--mute)}
@media(max-width:600px){table{font-size:13px}main h2{font-size:26px}}
</style></head><body>
<header><div class="hw"><h1>Bá Vương Xuyên Không</h1>
<p>Phong cứu người ở bãi cọc Bạch Đằng, chìm xuống, rồi sống ba năm ở thời Trần. Tỉnh dậy, mới có 30 phút trôi qua.</p>
<span class="tag">Kịch bản nháp 10 · chờ duyệt</span></div>
<svg viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true">
<path d="M0 70 Q150 55 300 70 T600 70 T900 70 T1200 70 V120 H0Z" fill="#1d5560"/>
<path d="M0 88 Q150 76 300 88 T600 88 T900 88 T1200 88 V120 H0Z" fill="#2a6f7a"/>
${Array.from({length:34},(_,i)=>{const x=20+i*35+(i*37%13),h=30+(i*53%28);return `<rect x="${x}" y="${92-h}" width="9" height="${h+30}" rx="2" fill="#2b1d14"/><path d="M${x} ${92-h} l4.5 -7 l4.5 7z" fill="#2b1d14"/>`}).join('')}
<path d="M0 98 Q150 90 300 98 T600 98 T900 98 T1200 98 V120 H0Z" fill="#123c44" opacity=".9"/>
<g transform="translate(960 30)"><line x1="0" y1="0" x2="0" y2="58" stroke="#2b1d14" stroke-width="2"/><path d="M0 0 h38 l-8 9 l8 9 h-38z" fill="#b3261e"/></g>
</svg></header>
<nav class="scroll">${nav}</nav>
<section class="dv"><div><h2>Bạn cần duyệt mấy chỗ này</h2><ul>
<li>Mở đầu ở bãi cọc: Khải, Tùng, Mai, bà Liên giảng "con nước", Phong cứu bé Nam rồi chìm.</li>
<li>Bốn cảnh chen ở bãi cọc (3, 9, 18, 27 phút) và đoạn kết "Ba mươi phút".</li>
<li>23 người thời Trần giống hệt bạn cũ Xuyên Hè, tên khác hẳn (bảng ở mục 1). Bột Nhĩ giống Long.</li>
<li>Trần Quốc Toản sát sử hơn: có đội quân riêng, có mặt ở Hàm Tử, Chương Dương dưới quyền Trần Quang Khải. Cái chết ở Như Nguyệt được nói rõ trong truyện là chưa chắc.</li><li>Bốn cảnh 🎺 Hưng Đạo Đại vương hô hào quân sĩ: Hịch tướng sĩ (3.3b), "Chém đầu thần trước" (4.8), trước phản công (5.1b), lời thề trên sông (6.6b). Một số câu cần đối chiếu Toàn thư (mục 9).</li>
<li>Biên chế và chức của Phong (mục 8.2b): đầu ngũ ở hương binh Vạn Kiếp → tạm cầm hai ngũ trong quân Quốc Toản → phó đô → chánh đô, Đại vương phục chức sau ba năm. Sổ công của Mực là thanh công trạng (8.2c).</li><li>Vũ khí và võ công (mục 8.1): 10 vũ khí chính, đồ ném và đồ nhặt, mỗi thầy một đường võ, lối đánh trên thuyền, dưới nước, trên ngựa, ban đêm; võ địch và chiêu học từ trùm; chiêu ghép của Phong đổi nhát cuối theo vũ khí, mỗi nhóm một tên.</li><li>Hưng Đạo Đại vương và Phạm Ngũ Lão biết Phong đến từ tương lai (bảng ở mục 1, cảnh 🔒): bài thơ chưa viết, lời cấm nói trước, tờ 200 nghìn, lời gửi đời sau "khoan thư sức dân". Mực tự đoán ra. Trần Quốc Toản ngầm hiểu mình mất sớm qua nửa câu Phong buột miệng, hôm sau hi sinh để che cho Phong.</li><li>Đồ hoạ (mục 8.5): giữ low-poly tranh vẽ; thời Trần dùng bảng màu gốm hoa nâu + sơn son, chuyển thời bằng nước loang; con nước lên xuống thật; vũ khí và quân phục ba phe; ánh sáng theo trận; cảnh hô hào kiểu tranh cuộn.</li><li>Bốn chặng giữa mới là dàn ý, chưa có thoại.</li></ul></div></section>
<main>${body}</main></body></html>`);
