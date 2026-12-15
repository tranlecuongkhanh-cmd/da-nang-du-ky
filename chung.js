/* Đà Nẵng Du Ký – phần dùng chung: thanh trên cùng, vai trò, lớp học, giọng đọc */
var DNK = (function () {
  function get(k, d) { try { var v = localStorage.getItem('dnk-' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem('dnk-' + k, JSON.stringify(v)); } catch (e) {} }

  // Phiên đăng nhập: {vaitro:'hs'|'gv', kieu:'tudo'|'lop'|'gv'|'thu', ten, lop:{ma,ten}, email}
  function phien() { return get('phien', null); }
  function setPhien(p) { set('phien', p); document.documentElement.dataset.role = p ? p.vaitro : 'hs'; }
  function dangXuat() {
    try { localStorage.removeItem('dnk-phien'); } catch (e) {}
    if (window.TK && TK.dangXuat) TK.dangXuat();
    location.href = 'index.html';
  }
  function role() { var p = phien(); return p ? p.vaitro : 'hs'; }
  document.documentElement.dataset.role = role();
  // Chưa đăng nhập thì chỉ xem được trang chủ
  if (!window.DNK_TRANG_CHU && !phien()) { try { location.replace('index.html#dang-nhap'); } catch (e) {} }

  var IC = {
    home: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 2 11h3v9h5v-6h4v6h5v-9h3z"/></svg>',
    compass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z" fill="currentColor"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 5c3-1.2 6-1 9 1 3-2 6-2.2 9-1v14c-3-1.2-6-1-9 1-3-2-6-2.2-9-1z"/></svg>',
    game: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 7h10a5 5 0 0 1 4.6 7l-1 2.3a2.4 2.4 0 0 1-4 .6L14.5 15h-5l-2.1 1.9a2.4 2.4 0 0 1-4-.6l-1-2.3A5 5 0 0 1 7 7zm0 3v1.5H5.5V13H7v1.5h1.5V13H10v-1.5H8.5V10zm9 .5a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm2 2a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"/></svg>',
    check: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="4" fill="currentColor"/><path d="m7.5 12.5 3 3 6-6.5" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7z"/></svg>',
    hs: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 1 9l11 6 9-4.9V17h2V9zM5 13.2V17c0 1.7 3.1 3 7 3s7-1.3 7-3v-3.8l-7 3.8z"/></svg>',
    gv: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="11" cy="7" r="4"/><path d="M3 21c0-4.4 3.6-7 8-7s8 2.6 8 7z"/><rect x="17" y="3" width="5" height="4" rx="1" opacity=".55"/></svg>'
  };
  var NAV = [['sanh.html', 'Sảnh', 'home'], ['chu-de.html', 'Khám phá', 'compass'], ['thu-vien.html', 'Thư viện', 'book'], ['trai-nghiem.html', 'Góc trải nghiệm', 'game'], ['kiem-tra.html', 'Hồ sơ học tập', 'user']];
  /* Nút "Quay lại": trang hiện tại → trang trước đó trong hành trình */
  var VE = { 'chu-de-1.html': ['chu-de.html', 'Về ba ngọn núi'], 'chu-de-2.html': ['chu-de.html', 'Về ba ngọn núi'], 'chu-de-3.html': ['chu-de.html', 'Về ba ngọn núi'], 'thu-vien.html': ['sanh.html', 'Về sảnh'], 'trai-nghiem.html': ['sanh.html', 'Về sảnh'],
    'kiem-tra.html': ['sanh.html', 'Về sảnh'], 'lop-hoc.html': ['sanh.html', 'Về sảnh'] };
  function header(active, box) {
    var p = phien(), hoso = /#ho-so/.test(location.hash);
    var nav = NAV.slice(); if (!p) nav[0] = ['index.html', 'Trang chủ', 'home']; if (p && p.vaitro === 'gv') nav[4] = ['lop-hoc.html', 'Lớp của tôi', 'gv'];
    if (active === 'kham-pha.html') active = 'chu-de.html';
    var acc = p ? '<div class="acc"><button type="button" class="accbtn">' + IC[p.vaitro === 'gv' ? 'gv' : 'hs'] + '<span>' + esc(p.ten || (p.vaitro === 'gv' ? 'Giáo viên' : 'Học sinh')) + '</span></button>' +
      '<div class="accmenu"><b>' + esc(p.ten || '') + '</b><small>' + (p.vaitro === 'gv' ? (p.kieu === 'thu' ? 'Giáo viên · dùng thử' : 'Giáo viên' + (p.email ? ' · ' + esc(p.email) : '')) : (p.lop ? 'Học sinh · Lớp ' + esc(p.lop.ten) + ' (' + esc(p.lop.ma) + ')' : 'Học sinh · học tự do')) + '</small><button type="button" class="out">Đăng xuất</button></div></div>'
      : '<a class="acclogin" href="index.html#dang-nhap">Đăng nhập</a>';
    var trang = (location.pathname.split('/').pop() || 'index.html'), ve = window.DNK_VE || VE[trang];
    var nutVe = p && ve ? '<a class="ve" href="' + ve[0] + '">‹ ' + esc(ve[1]) + '</a>' : '';
    var h = '<header class="top"><a class="brand" href="index.html" title="Về trang chủ"><img src="mascot.webp" alt=""><span>Đà Nẵng<b>Du Ký</b></span></a>' + nutVe + '<span class="sp"></span>' + acc + '</header>';
    (box || document.body).insertAdjacentHTML('afterbegin', h);
    var top = (box || document).querySelector('.top');
    var ab = top.querySelector('.accbtn');
    if (ab) {
      ab.onclick = function (e) { e.stopPropagation(); top.querySelector('.acc').classList.toggle('open'); };
      document.addEventListener('click', function () { var a = top.querySelector('.acc'); if (a) a.classList.remove('open'); });
      top.querySelector('.out').onclick = dangXuat;
    }
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  // Mở trò chơi / mô hình phủ lên trang
  function openFrame(src, title) {
    var o = document.createElement('div'); o.className = 'ovl';
    o.innerHTML = '<div class="box"><button class="x" type="button">✕ Đóng</button><iframe title="' + esc(title || '') + '" allow="fullscreen; autoplay" allowfullscreen></iframe></div>';
    o.querySelector('iframe').src = src;
    function close() { o.remove(); window.removeEventListener('message', onMsg); document.removeEventListener('keydown', onKey); }
    function onMsg(e) { var d = e.data; if (d === 'dd-close' || (d && d.sb === 'close')) close(); }
    function onKey(e) { if (e.key === 'Escape') close(); }
    o.querySelector('.x').onclick = close;
    o.addEventListener('click', function (e) { if (e.target === o) close(); });
    window.addEventListener('message', onMsg); document.addEventListener('keydown', onKey);
    document.body.appendChild(o);
  }

  // Khung xem thử của Claude chặn in và mở cửa sổ mới
  var PREVIEW = /claude/i.test(location.hostname);
  if (PREVIEW) document.documentElement.classList.add('xem-thu');
  return { PREVIEW: PREVIEW, get: get, set: set, role: role, phien: phien, setPhien: setPhien, dangXuat: dangXuat, header: header, esc: esc, openFrame: openFrame };
})();
