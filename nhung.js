/* Chế độ nhúng (?nhung=1) cho chude1/2/3.html: trang chỉ hiện nội dung của MỘT mục.
   Mục lục, tiêu đề, chuyển mục do khung bài học bên ngoài (chu-de-N.html) đảm nhận.
   Nút trang trước/sau chỉ còn khi mục có nhiều trang; hết trang thì báo khung ngoài chuyển mục. */
(function () {
  if (!/[?&]nhung=1/.test(location.search)) return;
  var H = document.documentElement; H.classList.add('nhung');
  var st = document.createElement('style');
  st.textContent =
    'html.nhung .nav-shell, html.nhung footer, html.nhung .toc, html.nhung .scrim, html.nhung .lesson-head, html.nhung .menu-btn, html.nhung #crumbs, html.nhung #fsBtn, html.nhung .nav-menu-btn, html.nhung .voice-note { display: none !important; }' +
    'html.nhung body { background: #F4EBD6; }' +
    'html.nhung .app { grid-template-columns: 1fr !important; padding: 0 !important; gap: 0 !important; height: 100vh !important; max-width: none !important; }' +
    'html.nhung .stage-panel { position: relative; border-radius: 0 !important; box-shadow: none !important; border: 0 !important; }' +
    'html.nhung .panel-bar { position: absolute; top: 6px; right: 8px; z-index: 6; padding: 0 !important; border: 0 !important; background: none !important; }' +
    'html.nhung .pager.mot { display: none !important; }' +
    'html.nhung .pager { padding-top: 6px !important; padding-bottom: 6px !important; justify-content: center !important; }' +
    /* Nút Trang trước/Trang tiếp dùng chung nút Trước/Tiếp của khung ngoài, chỉ giữ chấm số trang */
    'html.nhung .pager .pg:not(.finish) { display: none !important; }';
  document.head.appendChild(st);
  function gui(d) { try { parent.postMessage(d, '*'); } catch (e) {} }
  function soTrang() { try { return { i: pageIndex, n: pages.length }; } catch (e) { return { i: 0, n: 1 }; } }
  var up = window.updatePager;
  if (typeof up === 'function') {
    window.updatePager = function () {
      up.apply(this, arguments);
      var p = soTrang(), pb = document.getElementById('prevBtn'), nb = document.getElementById('nextBtn');
      var pg = document.querySelector('.pager'); if (pg) pg.classList.toggle('mot', p.n <= 1);
      if (pb) { pb.disabled = p.i <= 0; var pl = document.getElementById('prevLbl'); if (pl) pl.textContent = 'Trang trước'; }
      if (nb && !nb.classList.contains('finish')) { nb.disabled = p.i >= p.n - 1; var nl = document.getElementById('nextLbl'); if (nl) nl.textContent = 'Trang tiếp'; }
      gui({ dnk: 'trang', i: p.i, n: p.n });
    };
  }
  /* Khung ngoài bấm Trước/Tiếp: lật trang trong mục, hết trang thì báo khung ngoài chuyển mục */
  addEventListener('message', function (e) {
    var d = e.data; if (!d || d.dnk !== 'buoc') return;
    var p = soTrang(), pb = document.getElementById('prevBtn'), nb = document.getElementById('nextBtn');
    if (d.d > 0) { if (p.i < p.n - 1 && nb) nb.click(); else gui({ dnk: 'next', ngoai: 1 }); }
    else { if (p.i > 0 && pb) pb.click(); else gui({ dnk: 'prev', ngoai: 1 }); }
  });
  setTimeout(function () { var p = soTrang(); gui({ dnk: 'trang', i: p.i, n: p.n }); }, 400);
  /* Phím mũi tên ở trang đầu/cuối của mục: để khung ngoài chuyển mục */
  addEventListener('keydown', function (e) {
    if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName || '')) return;
    var p = soTrang(), toi = e.key === 'ArrowRight' || e.key === 'PageDown', lui = e.key === 'ArrowLeft' || e.key === 'PageUp';
    if (toi && p.i >= p.n - 1) { e.stopImmediatePropagation(); e.preventDefault(); gui({ dnk: 'next' }); }
    if (lui && p.i <= 0) { e.stopImmediatePropagation(); e.preventDefault(); gui({ dnk: 'prev' }); }
  }, true);
  /* Thẻ dẫn sang mục khác trong bài: nhờ khung ngoài mở mục đó */
  addEventListener('click', function (e) {
    var c = e.target.closest && e.target.closest('.card[data-id]');
    if (c) { e.stopImmediatePropagation(); e.preventDefault(); gui({ dnk: 'go', id: c.dataset.id }); }
  }, true);
})();
