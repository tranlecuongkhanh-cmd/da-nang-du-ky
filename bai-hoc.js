/* Khung bài học dùng chung cho chu-de-1/2/3.html.
   Trang chủ đề khai báo trước: window.BH = { so, ten, key, MUC, TL, khbd }
   - MUC: dãy { g: 'Tên nhóm', gv: 1? } rồi các mục { id, code, t, kind, src, gvOnly?, gv? }
   - TL: dãy [tên tệp, tên hiển thị, số trang] trong thư mục tai-lieu/ (để trống: chờ cập nhật)
   - khbd(): trả về HTML kế hoạch bài dạy (không có: chờ soạn) */
var ITEMS = [];
(function () {
  var B = window.BH, esc = DNK.esc;
  var NHOM = [], g = null;
  B.MUC.forEach(function (m) {
    if (m.g) { g = { t: m.g, gv: !!m.gv, ds: [] }; NHOM.push(g); return; }
    m.nhom = g; g.ds.push(m); ITEMS.push(m);
  });
  window.ITEMS = ITEMS;
  DNK.header('chu-de.html');
  document.title = 'Chủ đề ' + B.so + ' · Đà Nẵng Du Ký';

  var H = document.body;
  H.insertAdjacentHTML('afterbegin',
    '<div class="tabs3" id="tabs3"><button type="button" data-v="bg" class="on">📺 Bài giảng</button><button type="button" data-v="kh">📝 Kế hoạch bài dạy</button><button type="button" data-v="tl">📚 Tài liệu</button></div>' +
    '<div class="lay" id="lay"><aside class="side card" id="side"></aside><section class="main card" id="main">' +
    '<div class="mhead"><a class="ve-fs" href="chu-de.html">‹ Về ba ngọn núi</a><button type="button" class="toc" id="tocBtn" title="Ẩn / hiện mục lục" aria-label="Ẩn hoặc hiện mục lục">☰</button><span class="code" id="mCode"></span><h1 id="mTitle"></h1><span class="kind" id="mKind"></span>' +
    '<div class="sp"><button type="button" id="prevBtn">‹ <span>Trước</span></button><button type="button" id="nextBtn"><span>Tiếp</span> ›</button><button type="button" id="fsBtn">⛶ <span>Toàn màn hình</span></button></div></div>' +
    '<div class="hdbar" id="hdbar" hidden></div><div class="frame" id="frame"><div class="wait">Đang mở…</div></div><div class="hdp" id="hdp" hidden></div></section></div>');
  /* đưa thanh tab lên ngay dưới đầu trang */
  var top = document.querySelector('.top'); if (top) { top.after(document.getElementById('lay')); var spT = top.querySelector('.sp'); top.insertBefore(document.getElementById('tabs3'), spT); top.classList.add('top-bh'); }

  var side = document.getElementById('side'), frame = document.getElementById('frame'), LAY = document.getElementById('lay'), MAIN = document.getElementById('main');
  var VIEW = 'bg', TLI = 0, cur = null, seen = DNK.get(B.key + '-seen', {});
  function gv() { return DNK.role() === 'gv'; }
  function veMenu() {
    side.innerHTML = '<div class="sh"><span>📖</span><div>Nội dung chủ đề<small>' + esc(B.ten) + '</small></div></div>' + NHOM.map(function (n, k) {
      var bai = /^\d/.test(n.t), dau = bai && !NHOM.slice(0, k).some(function (x) { return /^\d/.test(x.t); });
      return (dau ? '<div class="kp-h">Khám phá</div>' : '') + '<div class="acc' + (n.gv ? ' gvi' : '') + (bai ? ' kp' : '') + '" data-n="' + k + '"><button type="button" class="gh" aria-expanded="false">' + esc(n.t) + '<span class="chev">›</span></button><div class="ds">' +
        n.ds.map(function (m) { return '<button type="button" data-id="' + m.id + '"' + (m.gvOnly ? ' class="gvo"' : '') + '><span class="ma">' + (m.code || '•') + '</span><span>' + esc(m.t) + '</span><span class="k"></span></button>'; }).join('') + '</div></div>';
    }).join('');
  }
  function moNhom(k) {
    side.querySelectorAll('.acc').forEach(function (a) { var on = +a.dataset.n === k; a.classList.toggle('mo', on); a.querySelector('.gh').setAttribute('aria-expanded', on ? 'true' : 'false'); });
  }
  function list() { return ITEMS.filter(function (m) { return !m.gvOnly || gv(); }); }
  function roleUI() { if (!gv() && cur && cur.gvOnly) open(list()[0].id); else if (cur && VIEW === 'bg') hdVe(cur); }
  window.addEventListener('dnk-role', roleUI);
  side.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-id]'); if (b) { open(b.dataset.id); if (DT) LAY.classList.add('thu'); return; }
    var h = e.target.closest('.gh'); if (!h) return;
    var a = h.parentNode, k = +a.dataset.n;
    if (a.classList.contains('mo')) { a.classList.remove('mo'); h.setAttribute('aria-expanded', 'false'); return; }
    moNhom(k);
    if (!cur || cur.nhom !== NHOM[k]) open(NHOM[k].ds[0].id);
  });
  function open(id) {
    var L = list(), m = L.find(function (x) { return x.id === id; }) || L.find(function (x) { return id && id.indexOf(x.id + '-') === 0; }) || L[0];
    if (chan(m, L)) return;
    cur = m;
    moNhom(NHOM.indexOf(m.nhom));
    side.querySelectorAll('.acc').forEach(function (a) { a.classList.toggle('co', +a.dataset.n === NHOM.indexOf(m.nhom)); });
    side.querySelectorAll('button[data-id]').forEach(function (b) { b.classList.toggle('on', b.dataset.id === m.id); b.classList.toggle('seen', !!seen[b.dataset.id]); });
    var bt = side.querySelector('button[data-id="' + m.id + '"]'); if (bt) bt.scrollIntoView({ block: 'nearest' });
    document.getElementById('mCode').textContent = m.code || ''; document.getElementById('mTitle').textContent = m.t; document.getElementById('mKind').textContent = m.kind || '';
    if (VIEW === 'kh') { veKH(); }
    else { frame.innerHTML = '<div class="wait">Đang mở…</div><iframe title="' + esc(m.t) + '" allow="fullscreen; autoplay" allowfullscreen></iframe>'; frame.querySelector('iframe').src = m.src; }
    hdVe(m);
    seen[m.id] = 1; DNK.set(B.key + '-seen', seen);
    try { history.replaceState(null, '', '#' + m.id); } catch (e) {}
    if (window.DNK_QL) DNK_QL.ghi();
    TR = { i: 0, n: 1, nh: /[?&]nhung=1/.test(m.src || '') && VIEW === 'bg' }; capNut();
  }
  /* Nút Trước/Tiếp: lật trang trong mục nhúng (chude?nhung) trước, hết trang mới chuyển mục */
  var TR = { i: 0, n: 1, nh: false };
  function iframeMuc() { return frame.querySelector('iframe'); }
  function capNut() {
    if (!cur) return;
    var L = list(), i = L.indexOf(cur), nb = document.getElementById('nextBtn'), pv = document.getElementById('prevBtn');
    var conSau = TR.nh && TR.i < TR.n - 1, conTruoc = TR.nh && TR.i > 0;
    nb.hidden = i >= L.length - 1 && !conSau; pv.hidden = i <= 0 && !conTruoc;
    var ket = cur.id === 'van-dung' && !conSau;
    nb.classList.toggle('ket', ket); nb.innerHTML = ket ? '<b>Kết thúc bài học</b>' : '<span>Tiếp</span> ›';
    if (ket) { nb.hidden = false; nb.onclick = function () { try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) {} location.href = 'sanh.html'; }; }
    else nb.onclick = function () { if (TR.nh && TR.i < TR.n - 1) { var f = iframeMuc(); if (f) f.contentWindow.postMessage({ dnk: 'buoc', d: 1 }, '*'); } else if (i < L.length - 1) open(L[i + 1].id); };
    pv.onclick = function () { if (TR.nh && TR.i > 0) { var f = iframeMuc(); if (f) f.contentWindow.postMessage({ dnk: 'buoc', d: -1 }, '*'); } else if (i > 0) open(L[i - 1].id); };
  }
  /* ---- Hoạt động học tập ngắn: trước – trong – sau khi khám phá ---- */
  var HDN = window.HDNG || {}, hdbar = document.getElementById('hdbar'), hdp = document.getElementById('hdp'), XONG = DNK.get(B.key + '-nv', {}), anBar = false;
  try { anBar = sessionStorage.getItem('dnk-hdbar') === '0'; } catch (e) {}
  function lienKet(d) {
    var a = [];
    if (d.tv) a.push('<a href="thu-vien.html#cd' + B.so + '/' + d.tv + '">📚 Xem thêm ảnh ở Thư viện</a>');
    if (d.tn) a.push('<a href="trai-nghiem.html#tc-' + d.tn + '">🎮 Chơi ở Góc trải nghiệm</a>');
    return a.length ? '<div class="lk">' + a.join('') + '</div>' : '';
  }
  /* Học sinh: câu hỏi nhanh nằm cạnh sa bàn / video, bắt buộc trả lời đúng mới sang mục sau */
  var mainEl = document.getElementById('main');
  /* Câu hỏi nhanh mở thành một trang riêng phủ kín khung bài học (như phần Luyện tập) */
  function moFull() { hdp.classList.add('full'); hdp.scrollTop = 0; }
  function ganDong() { var x = hdp.querySelector('.x'); if (x) x.onclick = function () { hdp.hidden = true; hdp.classList.remove('full'); if (cur) hdVe(cur); }; }
  function canHoi(m) { return !gv() && VIEW === 'bg' && m && HDN[m.id]; }
  function chan(m, L) {
    if (!cur || m === cur || !canHoi(cur) || XONG[cur.id]) return false;
    if (L.indexOf(m) <= L.indexOf(cur)) return false;
    if (hdp.hidden || hdp.dataset.id !== cur.id) hdHoi(cur);
    hdp.classList.remove('nhac'); void hdp.offsetWidth; hdp.classList.add('nhac');
    var n = hdp.querySelector('.nhac-t'); if (n) n.hidden = false;
    return true;
  }
  /* Câu hỏi dạng la bàn: kéo 4 thẻ vào 4 phía; sai phía nào thì video tua về đúng câu nói về phía đó */
  function hdLaBan(m, lai) {
    var d = HDN[m.id], xong = !!XONG[m.id] && !lai, TEN = {}, PHIA = { n: 'Bắc', w: 'Tây', s: 'Nam', e: 'Đông' };
    d.the.forEach(function (c) { TEN[c[0]] = c[1]; });
    var dat = {}, chon = null, xem = false;
    if (xong) d.the.forEach(function (c) { dat[c[0]] = c[0]; });
    var thu = d.the.map(function (c) { return c[0]; }).sort(function () { return Math.random() - .5; });
    hdp.hidden = false; hdp.dataset.id = m.id; hdp.classList.remove('nhac');
    function ve() {
      var trong = thu.filter(function (k) { return !Object.keys(dat).some(function (p) { return dat[p] === k; }); });
      function o(p) {
        var k = dat[p], cls = 'lb-o' + (k ? ' co' : '') + (xem || xong ? (k === p ? ' dung' : ' sai') : '');
        return '<button type="button" class="' + cls + '" data-p="' + p + '"><small>Phía ' + PHIA[p] + '</small>' + (k ? esc(TEN[k]) : '…') +
          ((xem && k !== p) ? '<em>Đúng: ' + esc(TEN[p]) + '</em>' : '') + '</button>';
      }
      hdp.innerHTML = '<button type="button" class="x" aria-label="Đóng">✕ Quay lại bài học</button>' + '<p class="nhac-t" hidden>Em hãy làm câu hỏi nhanh trước khi sang mục tiếp theo nhé!</p><div class="k">Câu hỏi nhanh</div>' +
        '<p class="goi">🐉 ' + esc(d.r) + '</p><p class="q">' + esc(d.lq) + '</p>' +
        '<div class="lb"><span></span>' + o('n') + '<span></span>' + o('w') + '<div class="lb-g">Đà Nẵng</div>' + o('e') + '<span></span>' + o('s') + '<span></span></div>' +
        (xem || xong ? '' : '<div class="lb-the">' + trong.map(function (k) { return '<button type="button" draggable="true" data-k="' + k + '"' + (chon === k ? ' class="chon"' : '') + '>' + esc(TEN[k]) + '</button>'; }).join('') + '</div>') +
        '<div class="kq"></div>';
      ganDong(); moFull();
      var kq = hdp.querySelector('.kq');
      if (xong) { kq.innerHTML = '<p class="ok">✓ ' + (XONG[m.id] === 2 && !lai ? 'Em đã làm câu này.' : 'Đúng rồi! Em có thể sang mục tiếp theo.') + '</p><div class="nho"><b>Ghi nhớ:</b> ' + esc(d.nho) + '</div>' + lienKet(d) + (XONG[m.id] === 2 ? '<button type="button" class="lai">↺ Làm lại</button>' : ''); }
      else if (xem) {
        var sai = Object.keys(PHIA).filter(function (p) { return dat[p] !== p; });
        kq.innerHTML = '<p class="no">Chưa đúng rồi. Ô đỏ là chỗ em nhầm. Em xem lại đoạn video bên cạnh nhé!</p><div class="nho"><b>Ghi nhớ:</b> ' + esc(d.nho) + '</div>' + lienKet(d) + '<button type="button" class="lai">↺ Làm lại</button>';
      } else if (Object.keys(dat).length === 4) kq.innerHTML = '<button type="button" class="kt">Kiểm tra</button>';
      var l = kq.querySelector('.lai'); if (l) l.onclick = function () { hdLaBan(m, true); };
      var kt = kq.querySelector('.kt'); if (kt) kt.onclick = kiemTra;
      if (xem || xong) return;
      hdp.querySelectorAll('[data-k]').forEach(function (b) {
        b.onclick = function () { chon = chon === b.dataset.k ? null : b.dataset.k; ve(); };
        b.ondragstart = function (e) { e.dataTransfer.setData('text/plain', b.dataset.k); };
      });
      hdp.querySelectorAll('[data-p]').forEach(function (b) {
        function dua(k) { Object.keys(dat).forEach(function (p) { if (dat[p] === k) delete dat[p]; }); dat[b.dataset.p] = k; chon = null; ve(); }
        b.onclick = function () { if (chon) dua(chon); else if (dat[b.dataset.p]) { delete dat[b.dataset.p]; ve(); } };
        b.ondragover = function (e) { e.preventDefault(); b.classList.add('tren'); };
        b.ondragleave = function () { b.classList.remove('tren'); };
        b.ondrop = function (e) { e.preventDefault(); var k = e.dataTransfer.getData('text/plain'); if (k) dua(k); };
      });
    }
    function kiemTra() {
      var sai = Object.keys(PHIA).filter(function (p) { return dat[p] !== p; });
      var n = hdp.querySelector('.nhac-t'); if (n) n.hidden = true;
      if (!sai.length) { XONG[m.id] = 1; DNK.set(B.key + '-nv', XONG); xong = true; lai = true; ve(); hdp.querySelector('.kq p').textContent = '✓ Đúng rồi! Em có thể sang mục tiếp theo.'; return; }
      if (!XONG[m.id]) { XONG[m.id] = 2; DNK.set(B.key + '-nv', XONG); }
      xem = true; ve();
      var t0 = Math.min.apply(null, sai.map(function (p) { return d.doan[p][0]; })), t1 = Math.max.apply(null, sai.map(function (p) { return d.doan[p][1]; }));
      var ifr = frame.querySelector('iframe'); if (ifr) { try { ifr.contentWindow.postMessage({ dnk: 'xem-lai', t: t0, den: t1 }, '*'); } catch (e) {} }
    }
    ve();
  }

  /* Câu hỏi nhanh dạng nối (kieu: 'noi') và đúng/sai (kieu: 'dungsai').
     o.gv: giáo viên mở từ thanh trên (có nút đóng); o.dapAn: hiện sẵn đáp án */
  function hdKieu(m, lai, o) {
    o = o || {};
    var d = HDN[m.id], gvMo = !!o.gv, xong = !gvMo && !!XONG[m.id] && !lai, xem = false, chon = null, chonD = {};
    var TEXT = {}; if (d.kieu === 'noi') d.R.forEach(function (r) { TEXT[r[0]] = r[1]; });
    var dat = {};
    if (xong || o.dapAn) { if (d.kieu === 'noi') d.L.forEach(function (l) { dat[l[1]] = l[1]; }); else d.cau.forEach(function (c, i) { dat[i] = c[1]; }); }
    var thu = d.kieu === 'noi' ? d.R.map(function (r) { return r[0]; }).sort(function () { return Math.random() - .5; }) : [];
    hdp.hidden = false; hdp.dataset.id = m.id; hdp.dataset.da = o.dapAn ? '1' : '0'; hdp.classList.remove('nhac'); hdp.classList.add('rong');
    function luu(v) { if (gvMo) return; if (v === 1 || !XONG[m.id]) { XONG[m.id] = v; DNK.set(B.key + '-nv', XONG); } }
    function dungHet() {
      if (d.kieu === 'noi') return d.L.every(function (l) { return dat[l[1]] === l[1]; });
      return d.cau.every(function (c, i) { return dat[i] === c[1]; });
    }
    function du() { return d.kieu === 'noi' ? Object.keys(dat).length === d.L.length : d.cau.every(function (c, i) { return dat[i] === true || dat[i] === false; }); }
    function ve() {
      var khoa = xem || xong || o.dapAn, h = '';
      if (d.kieu === 'noi') {
        var trong = thu.filter(function (k) { return !Object.keys(dat).some(function (p) { return dat[p] === k; }); });
        if (!khoa && trong.length) h += '<div class="nd-bank" role="group" aria-label="Các đáp án">' + trong.map(function (k) { return '<button type="button" data-k="' + k + '"' + (chon === k ? ' class="chon" aria-pressed="true"' : '') + '>' + esc(TEXT[k]) + '</button>'; }).join('') + '</div>';
        h += '<ol class="nd' + (chon ? ' nd-cho' : '') + '">' + d.L.map(function (l) {
          var k = dat[l[1]], cls = 'nd-o' + (khoa ? (k === l[1] ? ' dung' : ' sai') : '') + (chonD.p === l[1] ? ' chon' : '');
          return '<li><button type="button" class="' + cls + '" data-p="' + l[1] + '">' + (l[2] ? '<img src="anh-cd1/' + l[2] + '.webp" alt="">' : '') +
            '<span class="nd-t"><b>' + esc(l[0]) + '</b>' + (k ? '<span class="nd-v">' + esc(TEXT[k]) + '</span>' : '<span class="nd-c">Chọn</span>') +
            ((xem && k !== l[1]) ? '<em>Đúng: ' + esc(TEXT[l[1]]) + '</em>' : '') + '</span></button></li>';
        }).join('') + '</ol>';
      } else {
        h += '<div class="ds">' + d.cau.map(function (c, i) {
          var v = dat[i], kq = khoa ? (v === c[1] ? ' dung' : ' sai') : '';
          return '<div class="ds-r' + kq + '"><span>' + esc(c[0]) + ((xem && v !== c[1]) ? '<em>Đáp án: ' + (c[1] ? 'Đúng' : 'Sai') + '</em>' : '') + '</span>' +
            '<button type="button" data-i="' + i + '" data-v="1"' + (v === true ? ' class="on"' : '') + (khoa ? ' disabled' : '') + '>Đ</button>' +
            '<button type="button" data-i="' + i + '" data-v="0"' + (v === false ? ' class="on"' : '') + (khoa ? ' disabled' : '') + '>S</button></div>';
        }).join('') + '</div>';
      }
      hdp.innerHTML = '<button type="button" class="x" aria-label="Đóng">✕ Quay lại bài học</button>' + (gvMo ? '' : '<p class="nhac-t" hidden>Em hãy làm câu hỏi nhanh trước khi sang mục tiếp theo nhé!</p>') +
        '<div class="k">' + (o.dapAn ? 'Đáp án và ghi nhớ' : 'Câu hỏi nhanh') + '</div>' + (gvMo ? '' : '<p class="goi">🐉 ' + esc(d.r) + '</p>') +
        '<p class="q">' + esc(d.q) + '</p>' + h + '<div class="kq"></div>';
      ganDong(); moFull();
      var kq = hdp.querySelector('.kq'), ghi = '<div class="nho"><b>Ghi nhớ:</b> ' + esc(d.nho) + '</div>' + lienKet(d);
      if (o.dapAn) kq.innerHTML = ghi;
      else if (xong) kq.innerHTML = '<p class="ok">✓ ' + (XONG[m.id] === 2 && !lai ? 'Em đã làm câu này.' : 'Đúng rồi! Em có thể sang mục tiếp theo.') + '</p>' + ghi + (XONG[m.id] === 2 ? '<button type="button" class="lai">↺ Làm lại</button>' : '');
      else if (xem) kq.innerHTML = '<p class="no">Chưa đúng rồi. Ô đỏ là chỗ em nhầm, đáp án đúng ghi ngay bên dưới.</p>' + ghi + '<button type="button" class="lai">↺ Làm lại</button>';
      else if (du()) kq.innerHTML = '<button type="button" class="kt">Kiểm tra</button>';
      var l = kq.querySelector('.lai'); if (l) l.onclick = function () { hdKieu(m, true, o.gv ? { gv: 1 } : {}); };
      var kt = kq.querySelector('.kt'); if (kt) kt.onclick = kiemTra;
      if (khoa) return;
      if (d.kieu === 'noi') {
        hdp.querySelectorAll('[data-k]').forEach(function (b) { b.onclick = function () {
          if (chonD.p) { dua(chonD.p, b.dataset.k); return; }
          chon = chon === b.dataset.k ? null : b.dataset.k; ve(); }; });
        hdp.querySelectorAll('[data-p]').forEach(function (b) { b.onclick = function () {
          var p = b.dataset.p;
          if (chon) { dua(p, chon); return; }
          if (dat[p]) { delete dat[p]; chonD = {}; ve(); return; }
          chonD = chonD.p === p ? {} : { p: p }; ve(); }; });
      } else {
        hdp.querySelectorAll('[data-i]').forEach(function (b) { b.onclick = function () { dat[+b.dataset.i] = b.dataset.v === '1'; ve(); }; });
      }
    }
    function dua(p, k) { Object.keys(dat).forEach(function (q) { if (dat[q] === k) delete dat[q]; }); dat[p] = k; chon = null; chonD = {}; ve(); }
    function kiemTra() {
      var n = hdp.querySelector('.nhac-t'); if (n) n.hidden = true; hdp.classList.remove('nhac');
      if (dungHet()) { luu(1); if (gvMo) { xem = false; o.dapAn = false; xong = true; ve(); hdp.querySelector('.kq').innerHTML = '<p class="ok">✓ Đúng rồi!</p><div class="nho"><b>Ghi nhớ:</b> ' + esc(d.nho) + '</div>' + lienKet(d); return; }
        xong = true; lai = true; ve(); var p = hdp.querySelector('.kq p'); if (p) p.textContent = '✓ Đúng rồi! Em có thể sang mục tiếp theo.'; var nb = document.getElementById('nvBtn'); if (nb) { nb.classList.add('xong'); nb.textContent = '✓ Câu hỏi nhanh'; } return; }
      luu(2); xem = true; ve();
    }
    ve();
  }
  function hdHoi(m, lai) {
    hdp.classList.remove('rong');
    if (HDN[m.id].kieu === 'laban') return hdLaBan(m, lai);
    if (HDN[m.id].kieu === 'noi' || HDN[m.id].kieu === 'dungsai') return hdKieu(m, lai);
    var d = HDN[m.id], xong = !!XONG[m.id] && !lai;
    hdp.hidden = false; hdp.dataset.id = m.id; hdp.classList.remove('nhac');
    hdp.innerHTML = '<button type="button" class="x" aria-label="Đóng">✕ Quay lại bài học</button>' + '<p class="nhac-t" hidden>Em hãy trả lời câu hỏi nhanh trước khi sang mục tiếp theo nhé!</p><div class="k">Câu hỏi nhanh</div>' +
      '<p class="goi">🐉 ' + esc(d.r) + '</p><p class="q">' + esc(d.q) + '</p><div class="op">' +
      d.o.map(function (o, i) { return '<button type="button" data-o="' + i + '">' + String.fromCharCode(65 + i) + '. ' + esc(o) + '</button>'; }).join('') + '</div><div class="kq"></div>';
    ganDong(); moFull();
    var kq = hdp.querySelector('.kq'), nut = hdp.querySelectorAll('[data-o]');
    function dung() {
      nut.forEach(function (b) { b.disabled = true; if (+b.dataset.o === d.a) b.classList.add('dung'); });
      kq.innerHTML = (XONG[m.id] === 2 && !lai ? '<p class="ok">✓ Em đã trả lời câu hỏi này.</p>' : '<p class="ok">✓ Đúng rồi! Em có thể sang mục tiếp theo.</p>') + '<div class="nho"><b>Ghi nhớ:</b> ' + esc(d.nho) + '</div>' + lienKet(d);
    }
    if (xong) { dung(); return; }
    nut.forEach(function (b) {
      b.onclick = function () {
        if (+b.dataset.o === d.a) { lai = false; XONG[m.id] = 1; DNK.set(B.key + '-nv', XONG); var n = hdp.querySelector('.nhac-t'); if (n) n.hidden = true; hdp.classList.remove('nhac'); dung(); return; }
        /* trả lời sai vẫn tính là đã trả lời: chỉ ra đáp án đúng, sa bàn / video chiếu lại thông tin đúng */
        if (!XONG[m.id]) { XONG[m.id] = 2; DNK.set(B.key + '-nv', XONG); }
        var n = hdp.querySelector('.nhac-t'); if (n) n.hidden = true; hdp.classList.remove('nhac');
        b.classList.add('sai'); nut.forEach(function (x) { x.disabled = true; if (+x.dataset.o === d.a) x.classList.add('dung'); });
        var ifr = frame.querySelector('iframe');
        if (d.xem && ifr) { try { ifr.contentWindow.postMessage(Object.assign({ dnk: 'xem-lai' }, d.xem), '*'); } catch (e) {} }
        kq.innerHTML = '<p class="no">Chưa đúng rồi. Đáp án đúng được tô xanh. ' + (d.xem ? (d.xem.diaHinh ? 'Em quan sát sa bàn bên cạnh nhé!' : 'Em xem lại đoạn video bên cạnh nhé!') : '') + '</p><div class="nho"><b>Ghi nhớ:</b> ' + esc(d.nho) + '</div>' + lienKet(d) + '<button type="button" class="lai">↺ Trả lời lại</button>';
        kq.querySelector('.lai').onclick = function () { hdHoi(m, true); };
      };
    });
  }
  function hdVe(m) {
    var d = HDN[m.id]; hdp.hidden = true;
    var hoi = canHoi(m); mainEl.classList.toggle('co-hoi', !!hoi);
    mainEl.classList.remove('co-hoi');
    if (hoi) {
      hdbar.hidden = false; hdbar.className = 'hdbar';
      hdbar.innerHTML = '<span class="rg">🐉</span><span class="tt"><b>Trước khi khám phá:</b> ' + esc(d.r || '') + '</span>' +
        '<button type="button" class="nvb' + (XONG[m.id] ? ' xong' : '') + '" id="nvBtn">' + (XONG[m.id] ? '✓ Câu hỏi nhanh' : '✏️ Làm câu hỏi nhanh') + '</button>';
      hdbar.querySelector('#nvBtn').onclick = function () { hdHoi(m); };
      return;
    }
    if (!d || VIEW !== 'bg') { hdbar.hidden = true; return; }
    hdbar.hidden = false;
    hdbar.className = 'hdbar' + (anBar ? ' gon' : '');
    hdbar.innerHTML = '<span class="rg">🐉</span><span class="tt"><b>Trước khi khám phá:</b> ' + esc(d.r) + '</span>' +
      '<button type="button" class="nvb' + (XONG[m.id] ? ' xong' : '') + '" id="nvBtn">' + (XONG[m.id] ? '✓ Câu hỏi nhanh' : '✏️ Câu hỏi nhanh') + '</button>' +
      '<button type="button" class="chi-gv" id="dapAn">👁 Đáp án</button><button type="button" class="an" id="anBar" title="Thu gọn">' + (anBar ? '▾' : '✕') + '</button>';
    hdbar.querySelector('#nvBtn').onclick = function () { hdMo(m, false); };
    hdbar.querySelector('#dapAn').onclick = function () { hdMo(m, true); };
    hdbar.querySelector('#anBar').onclick = function () { anBar = !anBar; try { sessionStorage.setItem('dnk-hdbar', anBar ? '0' : '1'); } catch (e) {} hdVe(m); };
  }
  function hdMo(m, dapAn) {
    var d = HDN[m.id]; if (!d) return;
    if (!hdp.hidden && hdp.dataset.id === m.id && hdp.dataset.da === (dapAn ? '1' : '0')) { hdp.hidden = true; return; }
    if (d.kieu === 'noi' || d.kieu === 'dungsai') { hdKieu(m, false, { gv: 1, dapAn: dapAn }); return; }
    hdp.classList.remove('rong');
    hdp.dataset.id = m.id; hdp.dataset.da = dapAn ? '1' : '0'; hdp.hidden = false;
    hdp.innerHTML = '<button type="button" class="x" aria-label="Đóng">✕ Quay lại bài học</button>' + '<div class="k">' + (dapAn ? 'Đáp án và ghi nhớ' : 'Sau khi khám phá · Câu hỏi nhanh') + '</div><p class="q">' + esc(d.q) + '</p><div class="op">' +
      d.o.map(function (o, i) { return '<button type="button" data-o="' + i + '">' + String.fromCharCode(65 + i) + '. ' + esc(o) + '</button>'; }).join('') + '</div><div class="kq"></div>';
    ganDong(); moFull();
    var kq = hdp.querySelector('.kq');
    function hien(dung) {
      hdp.querySelectorAll('[data-o]').forEach(function (b) { b.disabled = true; if (+b.dataset.o === d.a) b.classList.add('dung'); });
      kq.innerHTML = (dung === null ? '' : '<p class="' + (dung ? 'ok' : 'no') + '">' + (dung ? 'Đúng rồi!' : 'Chưa đúng. Đáp án đúng được tô xanh.') + '</p>') + '<div class="nho"><b>Ghi nhớ:</b> ' + esc(d.nho) + '</div>' + lienKet(d) +
        (dung === false ? '<button type="button" class="lai">↺ Làm lại</button>' : '');
      var l = kq.querySelector('.lai'); if (l) l.onclick = function () { hdp.dataset.id = ''; hdMo(m, false); };
    }
    if (dapAn) { hien(null); return; }
    hdp.querySelectorAll('[data-o]').forEach(function (b) {
      b.onclick = function () {
        var dung = +b.dataset.o === d.a; if (!dung) b.classList.add('sai');
        if (dung) { XONG[m.id] = 1; DNK.set(B.key + '-nv', XONG); var nb = document.getElementById('nvBtn'); if (nb) { nb.classList.add('xong'); nb.textContent = '✓ Câu hỏi nhanh'; } }
        hien(dung);
      };
    });
  }
  /* ---- Kế hoạch bài dạy: giáo án của tôi (tự soạn, tự lưu) + giáo án mẫu (tham khảo) ---- */
  var KHMAU = false, KEY_GA = B.key + '-giao-an';
  function khungTrong() {
    function o(ph) { return '<p data-ph="' + ph + '"></p>'; }
    function r(t) { return '<tr><td><p data-ph="' + t + '"></p></td><td><p></p></td></tr>'; }
    return '<h2>Kế hoạch bài dạy</h2><p>' + esc(B.ten) + '</p>' +
      '<h3>I. Yêu cầu cần đạt</h3>' + o('Nhập yêu cầu cần đạt…') +
      '<h3>II. Đồ dùng dạy học</h3>' + o('Nhập đồ dùng của giáo viên và học sinh…') +
      '<h3>III. Các hoạt động dạy học chủ yếu</h3><table><tr><th style="width:55%">Hoạt động của giáo viên</th><th>Hoạt động của học sinh</th></tr>' +
      r('1. Khởi động…') + r('2. Khám phá…') + r('3. Luyện tập…') + r('4. Vận dụng…') + '</table>' +
      '<h3>IV. Điều chỉnh sau bài dạy</h3>' + o('……');
  }
  function mauHTML() { return B.khbd ? B.khbd() : '<div class="kh"><h2>Kế hoạch bài dạy</h2><p class="tam">Chưa có giáo án mẫu cho chủ đề này.</p></div>'; }
  function vanBanWord(noiDung, ten) {
    return '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><title>' + esc(ten) + '</title>' +
      '<style>body{font-family:"Times New Roman",serif;font-size:13pt;line-height:1.4}h2{font-size:16pt;text-align:center;margin:0 0 4pt}h3{font-size:13pt;margin:12pt 0 4pt}h4{font-size:13pt;margin:8pt 0 2pt}table{border-collapse:collapse;width:100%}th,td{border:1px solid #000;padding:4pt 6pt;vertical-align:top}th{background:#eeeeee}td.hd,td.hd2,td.sub{font-weight:bold;background:#f5f5f5}.ans{color:#1d6b3a}.print,.chi-in{display:none}</style></head><body>' + noiDung + '</body></html>';
  }
  function sachHTML(el) { var c = el.cloneNode(true); c.querySelectorAll('.print, button').forEach(function (x) { x.remove(); }); c.querySelectorAll('[id]').forEach(function (x) { x.removeAttribute('id'); }); c.querySelectorAll('[data-ph]').forEach(function (x) { x.removeAttribute('data-ph'); });
    c.querySelectorAll('table').forEach(function (t) { t.setAttribute('border', '1'); t.setAttribute('cellspacing', '0'); t.setAttribute('cellpadding', '6'); t.setAttribute('width', '100%'); t.style.cssText = 'border-collapse:collapse;width:100%'; });
    c.querySelectorAll('th, td').forEach(function (x) { x.style.border = '1px solid #000'; x.style.verticalAlign = 'top'; });
    return c.innerHTML; }
  function taiWord(el, tenTep) {
    var html = vanBanWord(sachHTML(el), tenTep), bl = new Blob(['﻿', html], { type: 'application/msword' }), a = document.createElement('a');
    a.href = URL.createObjectURL(bl); a.download = tenTep + '.doc'; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  }
  function inRa(el) {
    var f = document.createElement('iframe'); f.style.cssText = 'position:fixed;width:0;height:0;border:0;right:0;bottom:0'; document.body.appendChild(f);
    f.contentDocument.open(); f.contentDocument.write(vanBanWord(sachHTML(el), 'Kế hoạch bài dạy')); f.contentDocument.close();
    setTimeout(function () { try { f.contentWindow.focus(); f.contentWindow.print(); } catch (e) {} setTimeout(function () { f.remove(); }, 2000); }, 300);
  }
  function veKH() {
    if (!frame.querySelector('.khw')) {
      frame.innerHTML = '<div class="khw"><div class="khbar"><b>Giáo án của tôi</b><span class="luu" id="gaLuu"></span><span class="sp"></span>' +
        '<button type="button" id="gaMau">👁 Giáo án mẫu</button><button type="button" id="gaDung" hidden>Dùng mẫu làm khung</button>' +
        '<button type="button" id="gaWord">⬇ Tải về Word</button><button type="button" id="gaIn">🖨 In</button></div>' +
        '<div class="khc"><div class="toi"><div class="fmt"><button type="button" data-c="bold" title="Chữ đậm"><b>B</b></button><button type="button" data-c="italic" title="Chữ nghiêng"><i>I</i></button><button type="button" data-c="insertUnorderedList">• Gạch đầu dòng</button><button type="button" data-c="dong">+ Thêm dòng bảng</button></div>' +
        '<div class="ed" id="gaEd" contenteditable="true" spellcheck="false"></div></div>' +
        '<div class="mau" id="gaMauV" hidden><div class="mhd">Giáo án mẫu · chỉ để tham khảo</div>' + mauHTML() + '</div></div></div>';
      var ed = document.getElementById('gaEd'), luu = document.getElementById('gaLuu'), t = 0;
      ed.innerHTML = DNK.get(KEY_GA, '') || khungTrong();
      ed.addEventListener('input', function () { DNK.set(KEY_GA, ed.innerHTML); luu.textContent = 'Đang lưu…'; clearTimeout(t); t = setTimeout(function () { luu.textContent = '✓ Đã tự lưu'; }, 500); });
      frame.querySelectorAll('.fmt button').forEach(function (b) {
        b.onmousedown = function (e) { e.preventDefault(); };
        b.onclick = function () {
          if (b.dataset.c !== 'dong') { document.execCommand(b.dataset.c); ed.dispatchEvent(new Event('input')); return; }
          var sel = getSelection(), n = sel.rangeCount ? sel.getRangeAt(0).startContainer : null, tb = n && (n.nodeType === 1 ? n : n.parentNode).closest && (n.nodeType === 1 ? n : n.parentNode).closest('table');
          if (!tb || !ed.contains(tb)) { var all = ed.querySelectorAll('table'); tb = all[all.length - 1]; }
          if (!tb) return; var tr = document.createElement('tr'); tr.innerHTML = '<td><p><br></p></td><td><p><br></p></td>';
          var dong = n && (n.nodeType === 1 ? n : n.parentNode).closest && (n.nodeType === 1 ? n : n.parentNode).closest('tr');
          if (dong && tb.contains(dong)) dong.after(tr); else (tb.tBodies[0] || tb).appendChild(tr);
          ed.dispatchEvent(new Event('input'));
        };
      });
      var mv = document.getElementById('gaMauV'), bm = document.getElementById('gaMau'), bd = document.getElementById('gaDung');
      function hienMau(on) { KHMAU = on; mv.hidden = !on; bd.hidden = !on; frame.querySelector('.khc').classList.toggle('hai', on); bm.textContent = on ? '👁 Ẩn giáo án mẫu' : '👁 Giáo án mẫu'; bm.classList.toggle('on', on); if (on) toMau(); }
      bm.onclick = function () { hienMau(!KHMAU); };
      bd.onclick = function () {
        if (DNK.get(KEY_GA, '') && !bd.dataset.arm) { bd.dataset.arm = 1; bd.textContent = 'Bấm lần nữa để thay giáo án đang soạn'; setTimeout(function () { delete bd.dataset.arm; bd.textContent = 'Dùng mẫu làm khung'; }, 4000); return; }
        delete bd.dataset.arm; bd.textContent = 'Dùng mẫu làm khung';
        ed.innerHTML = sachHTML(mv.querySelector('.kh')); ed.querySelectorAll('.tam, .meta').forEach(function (x) { if (x.classList.contains('tam')) x.remove(); });
        ed.dispatchEvent(new Event('input')); ed.scrollTop = 0;
      };
      document.getElementById('gaWord').onclick = function () { taiWord(ed, 'Giao-an-Chu-de-' + B.so); };
      document.getElementById('gaIn').onclick = function () { inRa(ed); };
      var tm = document.createElement('button'); tm.type = 'button'; tm.className = 'taimau'; tm.textContent = '⬇ Tải giáo án mẫu (Word)'; tm.onclick = function () { taiWord(mv.querySelector('.kh'), 'Giao-an-mau-Chu-de-' + B.so); };
      mv.querySelector('.mhd').appendChild(tm);
      hienMau(false);
    } else if (KHMAU) toMau();
  }
  function toMau() {
    var mv = document.getElementById('gaMauV'), kh = mv && mv.querySelector('.kh'), id = cur && cur.id; if (!kh || !id) return;
    kh.querySelectorAll('tr.hl').forEach(function (r) { r.classList.remove('hl'); });
    kh.querySelectorAll('tr.m-' + id).forEach(function (r) { r.classList.add('hl'); });
    var a = kh.querySelector('#kh-' + id); if (a) mv.scrollTo({ top: a.getBoundingClientRect().top - mv.getBoundingClientRect().top + mv.scrollTop - 40, behavior: 'smooth' });
  }
  function setView(v) {
    VIEW = v; document.querySelectorAll('#tabs3 button').forEach(function (b) { b.classList.toggle('on', b.dataset.v === v); });
    var nb = document.getElementById('nextBtn'), pv = document.getElementById('prevBtn');
    hdbar.hidden = hdp.hidden = true; mainEl.classList.remove('co-hoi');
    if (v === 'tl') {
      var T = B.TL || [];
      side.innerHTML = '<div class="sh"><span>📚</span><div>Tài liệu<small>' + esc(B.ten) + '</small></div></div><div class="ds" style="display:block">' + (T.length ? T.map(function (d, i) { return '<button type="button" data-tl="' + i + '"><span>📘 ' + esc(d[1]) + '</span></button>'; }).join('') : '') + '</div>';
      side.querySelectorAll('[data-tl]').forEach(function (b) { b.onclick = function () { openTL(+b.dataset.tl); }; });
      nb.hidden = pv.hidden = true;
      if (T.length) openTL(TLI < T.length ? TLI : 0);
      else { document.getElementById('mCode').textContent = ''; document.getElementById('mTitle').textContent = 'Tài liệu'; document.getElementById('mKind').textContent = ''; frame.innerHTML = '<div class="cho"><div><b>Đang chờ cập nhật tài liệu</b>Tài liệu giáo dục địa phương cho chủ đề này sẽ được bổ sung sau.</div></div>'; }
      return;
    }
    veMenu(); open(cur ? cur.id : '');
  }
  function openTL(i) {
    TLI = i; var d = B.TL[i];
    side.querySelectorAll('[data-tl]').forEach(function (b) { b.classList.toggle('on', +b.dataset.tl === i); });
    document.getElementById('mCode').textContent = ''; document.getElementById('mTitle').textContent = d[1]; document.getElementById('mKind').textContent = d[2] + ' trang';
    var h = '<div class="tl"><a class="btn tl-dl" download href="tai-lieu/' + d[0] + '.pdf">⬇ Tải file PDF</a>';
    for (var p = 1; p <= d[2]; p++) h += '<img loading="lazy" id="tlp-' + p + '" src="tai-lieu/' + d[0] + '/' + (p < 10 ? '0' : '') + p + '.webp" alt="Trang ' + p + '">';
    frame.innerHTML = h + '</div>';
    if (d[3] > 1) { document.getElementById('mKind').textContent = 'Nội dung chủ đề từ trang ' + d[3] + ' / ' + d[2]; var tl = frame.querySelector('.tl'), im = document.getElementById('tlp-' + d[3]); for (var q = 1; q <= d[3]; q++) document.getElementById('tlp-' + q).loading = 'eager'; setTimeout(function () { tl.scrollTop = im.offsetTop - 50; }, 400); }
  }
  document.querySelectorAll('#tabs3 button').forEach(function (b) { b.onclick = function () { setView(b.dataset.v); }; });
  /* toàn màn hình cho học liệu đang mở */
  var fsB = document.getElementById('fsBtn');
  function dangFS() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
  fsB.onclick = function () { try { if (dangFS()) (document.exitFullscreen || document.webkitExitFullscreen).call(document); else (MAIN.requestFullscreen || MAIN.webkitRequestFullscreen).call(MAIN); } catch (e) {} };
  function fsUI() { var on = dangFS(); fsB.innerHTML = on ? '✕ <span>Thoát toàn màn hình</span>' : '⛶ <span>Toàn màn hình</span>'; fsB.classList.toggle('fs-on', on); }
  document.addEventListener('fullscreenchange', fsUI); document.addEventListener('webkitfullscreenchange', fsUI);
  function tocSet(t) { LAY.classList.toggle('thu', t); if (!DT) DNK.set('cd-thu', t ? 1 : 0); }
  document.getElementById('tocBtn').onclick = function () { tocSet(!LAY.classList.contains('thu')); };
  var DT = window.matchMedia && matchMedia('(max-width: 760px)').matches;
  if (DT) LAY.classList.add('thu'); else tocSet(!!DNK.get('cd-thu', 0));
  function buoc(d) { if (VIEW !== 'bg') return; var b = document.getElementById(d > 0 ? 'nextBtn' : 'prevBtn'); if (!b.hidden) b.click(); }
  document.addEventListener('keydown', function (e) {
    if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName || '')) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); buoc(1); }
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); buoc(-1); }
  });
  window.addEventListener('message', function (e) {
    var d = e.data; if (!d) return;
    if (d.dnk === 'trang') { TR.i = d.i; TR.n = d.n; capNut(); return; }
    if (d.dnk === 'next') { if (d.ngoai) { TR.nh = false; } buoc(1); }
    if (d.dnk === 'prev') { if (d.ngoai) { TR.nh = false; } buoc(-1); }
    if (d.dnk === 'go' && d.id) open(d.id);
    if (d.type === 'museum-practice' && gv()) open('luyen-tap');
    if (d.sb === 'full') fsB.click();
    if (d.sb === 'close' || d === 'dd-close') { if (dangFS()) fsB.click(); else location.href = 'chu-de.html'; }
  });
  window.DNK_QL_MO = function (h) { open(h); };
  DNK.set('cd-gan', B.so || 1);
  veMenu(); open((location.hash || '').slice(1));
  if (gv() && /[?&]xem=kh/.test(location.search)) setView('kh');
})();
