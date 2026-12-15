/* Dựng kế hoạch bài dạy theo cùng cấu trúc Chủ đề 1 (dùng cho Chủ đề 2, 3).
   c = { so, ten, tam, yc: { dt: [], nlc: [], pc: [] }, gv: [], hs: [], kd: 'id' | null,
         HD: [[id neo, tên hoạt động, mục tiêu, [các id]]], lt: [], vd: { id, mt, kd, hs } | null, nha: [], D: { id: { mt, kd, hoi, nv, tk, dd, tg, xem } } } */
function khbdChung(c) {
  function M(id) { return ITEMS.find(function (x) { return x.id === id; }) || {}; }
  function li(a) { return (a || []).map(function (x) { return '<li>' + x + '</li>'; }).join(''); }
  function hang(id, cls) { return ' class="m-' + id + (cls ? ' ' + cls : '') + '"'; }
  function phut(ids) { return ids.reduce(function (t, id) { return t + ((c.D[id] || {}).tg || 0); }, 0); }
  function khoi(id, ten) {
    var m = M(id), g = c.D[id] || {}, r = '';
    if (ten) r += '<tr' + hang(id) + ' id="kh-' + id + '"><td class="sub" colspan="2">' + ten + '<small style="display:block;font-weight:500;color:var(--muted)">Học liệu: ' + (g.dd || m.kind || '') + '</small></td></tr>';
    r += '<tr' + hang(id) + (ten ? '' : ' id="kh-' + id + '"') + '><td>' + (g.kd ? '– ' + g.kd : '') + (g.xem || []).map(function (x) { return '<br>– ' + x; }).join('') + '</td><td>– Quan sát trên màn hình, lắng nghe thuyết minh.<br>– Ghi thông tin chính vào vở hoặc phiếu học tập.</td></tr>';
    if (g.hoi) r += '<tr' + hang(id) + '><td>Câu hỏi gợi mở:' + g.hoi.map(function (q, i) { return '<br>– Câu ' + (i + 1) + ': ' + q[0]; }).join('') + '</td><td>– Trả lời cá nhân.' + g.hoi.map(function (q, i) { return '<br>– Dự kiến câu ' + (i + 1) + ': <span class="ans">' + q[1] + '</span>'; }).join('') + '</td></tr>';
    if (g.nv) r += '<tr' + hang(id) + '><td>Nhiệm vụ khám phá (nhóm đôi):' + g.nv.map(function (q) { return '<br>– ' + q[0]; }).join('') + '<br>– Mời đại diện nhóm trình bày, các nhóm khác nhận xét, bổ sung.</td><td>– Thảo luận nhóm, quan sát lại học liệu.' + g.nv.map(function (q) { return '<br>– Dự kiến: <span class="ans">' + q[1] + '</span>'; }).join('') + '</td></tr>';
    if (g.tk) r += '<tr' + hang(id) + '><td>Chốt: ' + g.tk + '</td><td>– Lắng nghe, nhắc lại ý chính.</td></tr>';
    return r;
  }
  var h = '<div class="kh"><button class="btn ghost print chi-in" type="button">🖨 In kế hoạch</button><h2>Kế hoạch bài dạy</h2><p class="meta">Môn Lịch sử và Địa lí lớp 4 – Nội dung giáo dục địa phương<br>' + c.ten + '</p>';
  if (c.tam) h += '<p class="tam">' + c.tam + '</p>';
  h += '<h3>I. Yêu cầu cần đạt</h3><h4>1. Năng lực đặc thù</h4><ul>' + li(c.yc.dt) + '</ul><h4>2. Năng lực chung</h4><ul>' + li(c.yc.nlc) + '</ul><h4>3. Phẩm chất</h4><ul>' + li(c.yc.pc) + '</ul>';
  var dd = []; ITEMS.forEach(function (m) { var g = c.D[m.id]; if (g && g.dd) dd.push(g.dd); });
  h += '<h3>II. Đồ dùng dạy học</h3><h4>1. Giáo viên</h4><ul><li>Website Đà Nẵng Du Ký, máy chiếu hoặc tivi, loa.</li><li>Học liệu trên website:<ul>' + li(dd) + '</ul></li>' + li(c.gv) + '</ul><h4>2. Học sinh</h4><ul>' + li(c.hs) + '</ul>';
  h += '<h3>III. Các hoạt động dạy học chủ yếu</h3><table><tr><th style="width:52%">Hoạt động của giáo viên</th><th>Hoạt động của học sinh</th></tr>';
  var n0 = 1;
  if (c.kd) {
    var gk = c.D[c.kd] || {};
    h += '<tr' + hang(c.kd) + '><td class="hd" colspan="2">' + n0 + '. Khởi động' + (gk.tg ? ' · khoảng ' + gk.tg + ' phút' : '') + '<small>Mục tiêu: ' + ((gk.mt || [''])[0]) + '</small></td></tr>' + khoi(c.kd);
    n0++;
  }
  h += '<tr><td class="hd" colspan="2">' + n0 + '. Khám phá<small>Mục tiêu: hình thành kiến thức mới qua ' + c.HD.length + ' hoạt động.</small></td></tr>';
  c.HD.forEach(function (d) {
    var ids = d[3], t = phut(ids);
    h += '<tr><td class="hd2" colspan="2">' + d[1] + (t ? ' · khoảng ' + t + ' phút' : '') + '<small>Mục tiêu: ' + d[2] + '</small></td></tr>';
    ids.forEach(function (id, i) { var m = M(id); h += khoi(id, ids.length > 1 ? String.fromCharCode(97 + i) + ') ' + m.t + (m.code ? ' (' + m.code + ')' : '') : ''); });
  });
  h += '<tr' + hang('luyen-tap') + ' id="kh-luyen-tap"><td class="hd" colspan="2">' + (n0 + 1) + '. Luyện tập<small>Mục tiêu: củng cố kiến thức của cả chủ đề.</small></td></tr>';
  h += '<tr' + hang('luyen-tap') + '><td>Tổ chức cho học sinh làm các bài tập:' + c.lt.map(function (x) { return '<br>– ' + x; }).join('') + '<br>– Nhận xét, tuyên dương.</td><td>– Làm bài cá nhân hoặc nhóm đôi.<br>– Chữa bài, tự đánh giá và đánh giá bạn.</td></tr>';
  h += '<tr' + (c.vd ? hang(c.vd.id) + ' id="kh-' + c.vd.id + '"' : '') + '><td class="hd" colspan="2">' + (n0 + 2) + '. Vận dụng<small>Mục tiêu: ' + (c.vd ? c.vd.mt : 'Vận dụng hiểu biết vào thực tế cuộc sống.') + '</small></td></tr>';
  if (c.vd) h += '<tr' + hang(c.vd.id) + '><td>– ' + c.vd.kd + '</td><td>' + c.vd.hs + '</td></tr>';
  h += '<tr><td>Giao nhiệm vụ về nhà (chọn một):' + c.nha.map(function (x) { return '<br>– ' + x; }).join('') + '<br>– Nhận xét chung, dặn dò.</td><td>– Ghi nhớ nhiệm vụ, thực hiện ở nhà.</td></tr></table>';
  h += '<h3>IV. Điều chỉnh sau bài dạy</h3><div class="dc">…………………………………………………………………………………………</div></div>';
  return h;
}
