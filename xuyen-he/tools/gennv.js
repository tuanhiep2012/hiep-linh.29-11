const {CHARS,PALETTE}=require(process.argv[2]);
const LAYER={tied:'áo buộc hông',backpack:'ba lô / gùi',sling:'túi tote',pouch:'túi đeo hông',shoulder:'khăn vắt vai',sash:'thắt lưng vải',hood:'mũ áo trùm',vestover:'áo phản quang',gloves:'găng tay',kneepad:'băng gối',boots:'ủng',rolled:'xắn ống quần',flip:'dép tông',pocketsq:'khăn cài túi ngực',pen:'bút cài túi'};
const PN=c=>(PALETTE.find(p=>p[1]===c)||['?'])[0];
const layTxt=l=>(l.layer||[]).map(a=>{const[k,c]=a.split(':');return LAYER[k]+(c?` (${PN(c)})`:'')}).join(', ')||'—';
const ACC={glasses:'kính',cam:'máy ảnh',scarf:'khăn quàng',cap:'mũ lưỡi trai',nonla:'nón lá',towel:'khăn vắt vai',bag:'túi',apron:'tạp dề',beard:'râu',mustache:'ria',scar:'sẹo',chain:'dây chuyền',watch:'đồng hồ',wrist:'băng cổ tay',tie:'cà vạt',helmet:'mũ bảo hộ / bảo hiểm',goggles:'kính bảo hộ',belly:'bụng to',band:'băng trán',badge:'thẻ / phù hiệu',vest:'ghi lê',stetho:'ống nghe',mask:'khẩu trang'};
const HS={short:'ngắn',spiky:'dựng',long:'dài',pony:'đuôi ngựa',bun:'búi',side:'rẽ ngôi',curly:'xoăn',bald:'hói',buzz:'cua'};
const palette=l=>[['Da',l.skin],['Tóc',l.hair],['Áo',l.top],l.jk?['Khoác',l.jk]:null,['Quần',l.pants],['Giày',l.shoes],...l.acc.filter(a=>a.includes(':')).map(a=>{const[k,c]=a.split(':');return[ACC[k],c]})].filter(Boolean).map(([k,c])=>`${k} ${PN(c)}`).join(' · ');
const lookLine=l=>`Khung: cao ×${l.h}, ngang ×${l.w} · tóc ${HS[l.hs]} · áo ${l.topT}${l.shorts?' · quần đùi':''}${l.skirt?' · váy':''} · phụ kiện: ${l.acc.map(a=>ACC[a.split(':')[0]]).join(', ')||'—'} · đồ nhận diện: ${layTxt(l)}`;
const st=s=>Array.isArray(s)?`Máu ${s[0]} · Lực ${s[1]} · Tốc ${s[2]} · Lì ${s[3]}`:(s||'Không vào trận');
let o=`# Bá Vương Xuyên Hè — Hồ sơ nhân vật

> GĐ1 · tài liệu 3. Đi kèm \`GDD.md\`, \`BAN_DO.md\`, \`../KICH_BAN.md\`.
> Kiểu đồ hoạ: **low-poly tranh vẽ** (chốt 12/2026). Mô hình 3D xoay được xem ở trang artifact (\`nhan-vat/index.html\`). Bảng dưới sinh từ \`nhan-vat/chars-data.js\` – sửa ở đó rồi chạy lại.

## 1. Quy ước

| Mục | Quy ước |
|---|---|
| Kiểu đồ hoạ | Low-poly tranh vẽ: khoảng 5 đầu, đứng dạng chân, vai rộng, nắm tay và giày to; mặt cắt thô, tô bóng 3 bậc, gấu áo viền đậm, sơ mi kẻ ô pixel; viền sáng ấm khi chiều tối. Bộ dựng: \`nhan-vat/painted.js\` |
| Bảng màu | 32 màu chung (mục 2). Mọi màu trong hồ sơ lấy từ bảng; đậm/nhạt ở gấu, nếp vải do texture tự sinh. Không thêm màu ngoài bảng |
| Đồ nhận diện | Mỗi người 1–2 lớp áo/đồ riêng (áo buộc hông, ba lô, dép tông, găng…), không vũ khí — nhìn bóng dáng là biết ai |
| Khung người | Cao 1 ≈ 1,75 m. Mỗi người có **hệ số cao (h)** và **hệ số ngang (w)** riêng: thân, vai, bụng giãn theo w; chân, thân dài theo h. Đầu giữ nguyên cỡ để mặt dễ đọc |
| Nhận diện từ xa | Mỗi người trong đoàn có **một màu chủ đạo** và **một dáng** khác nhau: Khải to vai, Đại béo, Vy mảnh cao, A Páo nhỏ, Long cao đen. Không hai người cùng màu áo chủ đạo |
| Từ Bá Vương | Phong giữ khăn đỏ trán; Tùng "Béo" và Khoa "Kính" là bạn 11D; Long "Hắc Long" là trùm trường cũ; ba trùm lớp cũ Bá Vương đã theo phe Phong: Đại "Lưu Ban" (12C), Bảo "Võ Đường" (11B), Vy "Gió" (10C), cameo Sơn "Núi" (12B); Minh "Máy Tính" (lớp chuyên tin); Khải "Phù Sa" là trùm THPT Bãi Bồi. Nhắc tên qua thoại: Hùng "Sẹo" (11A), Cường "Bầy Đàn" (11C), Khánh "Lớp Trưởng" (12A), Tuấn "Sút" (10B) |
| Phong luôn mạnh nhất | Chỉ số đồng đội không ai vượt Phong ở Lực + Máu cùng lúc (Long gần nhất) |
| Không vũ khí | Không ai trong đoàn cầm vũ khí. Đèn flash của Mai, laptop của Minh là đồ nghề, không gây sát thương |
| Mức chi tiết | **A** đầy đủ (đoàn chính + Tùng) · **B** vừa (trùm trẻ ở lại, trùm và tay chân chính) · **C** gọn (dân, công an, tay chân phụ) |
| Áo kiểu | tee áo phông · shirt sơ mi · tank ba lỗ · jacket áo khoác · coat vest · ao áo cánh / áo chàm / bà ba |

## 2. Bảng màu chung (32 màu)

| # | Tên | Mã | # | Tên | Mã |
|---|---|---|---|---|---|
${Array.from({length:16},(_,i)=>`| ${i+1} | ${PALETTE[i][0]} | \`${PALETTE[i][1]}\` | ${i+17} | ${PALETTE[i+16][0]} | \`${PALETTE[i+16][1]}\` |`).join('\n')}

## 3. Bảng nhận diện nhanh (đoàn chính)

| Nhân vật | Màu chủ đạo | Dáng | Món nhận ra | Đồ nhận diện |
|---|---|---|---|---|
${CHARS.filter(c=>c.tier==='A').map(c=>`| ${c.n} ${c.nick||''} | ${PN(c.look.main||c.look.top)} | cao ×${c.look.h}, ngang ×${c.look.w} | ${c.look.acc.map(a=>ACC[a.split(':')[0]]).slice(0,2).join(', ')} | ${layTxt(c.look)} |`).join('\n')}

`;
let sec=4, grp='';
for(const c of CHARS){
  if(c.g!==grp){grp=c.g;o+=`## ${sec++}. ${grp}\n\n`;}
  const title=`${c.n}${c.nick?' '+c.nick:''}`;
  if(c.tier==='A'){
    o+=`### ${title}\n\n**${c.age} tuổi · ${c.from} · nhập đoàn: ${c.join}**  \n${c.role}\n\n`;
    o+=`**Ngoại hình.** ${c.lookTxt}  \n${lookLine(c.look)}  \nBảng màu: ${palette(c.look)}\n\n`;
    o+=`**Tính cách.** ${c.pers}\n\n**Cách nói.** Xưng hô: ${c.speech.xh}. ${c.speech.style}  \nCâu cửa miệng: ${c.speech.catch.join(' · ')}\n\n`;
    o+=`**Chiến đấu.**\n\n| Chỉ số cấp 1 | Tài trong trận | Chiêu đôi | Kiểu AI | Đi đường |\n|---|---|---|---|---|\n| ${st(c.fight.st)} | ${c.fight.talent} | ${c.fight.combo} | ${c.fight.ai} | ${c.fight.road} |\n\n`;
    if(c.lines)o+=`**Thoại trong trận.** Ra sân: "${c.lines.ra}" · Cứu Phong / đồng đội: "${c.lines.cuu}" · Bị gục: "${c.lines.guc}" · Hạ tay chân có tên: "${c.lines.ha}"\n\n`;
    o+=`**Quan hệ.** ${c.rel.map(r=>`${r[0]} – ${r[1]}`).join(' · ')}\n\n**Mạch riêng.** ${c.arc}  \nCảnh riêng: ${c.camp.join(' · ')}\n\n`;
  } else if(c.tier==='B'){
    o+=`### ${title}\n\n**${c.age} tuổi · ${c.from} · ${c.join}** — ${c.role}\n\n`;
    o+=`- **Ngoại hình:** ${c.lookTxt} (${lookLine(c.look)})\n- **Bảng màu:** ${palette(c.look)}\n- **Tính cách / cách nói:** ${c.pers} Xưng ${c.speech.xh}. ${c.speech.style} — ${c.speech.catch.join(' · ')}\n- **Chiến đấu:** ${st(c.fight.st)}. ${c.fight.talent}${c.fight.ai&&c.fight.ai!=='—'?' AI: '+c.fight.ai:''}\n- **Mạch:** ${c.arc}\n\n`;
  } else {
    o+=`### ${title}\n\n${c.from} — ${c.role}  \nNgoại hình: ${c.lookTxt} · Bảng màu: ${palette(c.look)}  \nCâu: ${c.speech.catch.join(' · ')}${c.fight&&c.fight.talent&&c.fight.talent!=='—'?'  \nTrận: '+st(c.fight.st)+'. '+c.fight.talent:''}\n\n`;
  }
}
{const {EXTRA_GROUPS,makeExtra}=require(process.argv[2].replace('chars-data.js','extras-data.js'));
o+=`## ${sec++}. Vai phụ không tên\n\nSinh từ \`nhan-vat/extras-data.js\`: mỗi **khuôn** giữ bộ đồ cố định để nhận ra phe / vùng, phần còn lại ngẫu nhiên theo hạt giống (dáng gầy / vừa / to, da, tóc, phụ kiện, đồ nhận diện). Màu chỉ lấy từ bảng 32 màu. Xem mẫu ở tab **Vai phụ** của trang hồ sơ.\n\n`;
for(const G of EXTRA_GROUPS){o+=`### ${G.n}\n\n${G.note}\n\n| Khuôn | Áo | Quần | Tóc | Phụ kiện có thể có | Đồ nhận diện có thể có |\n|---|---|---|---|---|---|\n`;
for(const t of G.types)o+=`| ${t.n}${t.kid?' (trẻ con)':''}${t.old?' (người già, lưng còng)':''} | ${t.topT.join('/')} ${t.top.map(PN).join(', ')}${t.jk?' · khoác '+t.jk.map(PN).join(', '):''}${t.pat?' · '+t.pat.filter(Boolean).map(x=>x.split(':')[0]).join('/'):''} | ${t.pants.map(PN).join(', ')}${t.shorts?' (có thể quần đùi)':''}${t.skirt?' (có thể váy)':''} | ${t.hs.map(h=>HS[h]).join(', ')} | ${(t.acc||[]).map(([a,p])=>ACC[a.split(':')[0]]+' '+Math.round(p*100)+'%').join(', ')||'—'} | ${(t.layer||[]).map(([a,p])=>LAYER[a.split(':')[0]]+' '+Math.round(p*100)+'%').join(', ')||'—'} |\n`;
o+='\n';}}
o+=`## ${sec++}. Quý mến từng người trong đoàn

Mỗi người trong đoàn có độ thân riêng (khác Quý mến vùng ở GDD §6), tăng khi đánh cạnh nhau, ra chiêu đôi, chọn ngồi sau xe, nói chuyện đêm cắm trại.

| Mốc | Mở |
|---|---|
| 1 | Câu thoại trong trận riêng với Phong |
| 2 | Chiêu đôi nhanh đầy thanh Ăn ý hơn 15% |
| 3 | Cảnh riêng đêm cắm trại / trên xe |
| 4 | Ảnh riêng trong nhật ký + câu tổng kết ở đoạn kết |

## ${sec++}. Ghi chú cho GĐ2

- Bộ dựng \`nhan-vat/painted.js\` (low-poly tranh vẽ) là bản nháp của \`render/charBuilder\` trong game: cùng tham số \`look\` + \`layer\`. Vật liệu toon 3 bậc, texture 16×16 Nearest, viền sáng qua uniform chung.
- Tay chân không tên dùng chung 3 khung (gầy, vừa, to) × 6 bộ màu áo Đất Vàng (vàng đất, đen) + phụ kiện ngẫu nhiên.
- Mặt: dùng mắt, lông mày, miệng đổi trạng thái của Bá Vương bản 125.
`;
process.stdout.write(o);
