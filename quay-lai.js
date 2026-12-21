/* Nút "‹ Quay lại" dùng chung cho mọi trang: nhớ các trang đã đi qua trong phiên (sessionStorage) và trở về đúng trang trước đó. */
(function () {
  if (window.DNK_QL) return;
  var K = 'dnk-ql', CO = 'dnk-ql-lui';
  var src = (document.currentScript && document.currentScript.src) || location.href;
  var GOC = new URL('.', src).href;
  function ss(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) { return null; } }
  function lay() { try { return JSON.parse(ss(K) || '[]'); } catch (e) { return []; } }
  function luu(a) { ss(K, JSON.stringify(a.slice(-40))); }
  function duong(u) { return u.split('#')[0]; }
  function rel() { return location.href.indexOf(GOC) === 0 ? duong(location.href.slice(GOC.length)).split('?')[0] : '?'; }
  function nhung() {
    if (/[?&]nhung=1/.test(location.search)) return true;
    try { return window.parent !== window && window.parent.location.host === location.host; } catch (e) { return false; }
  }
  var NHUNG = nhung(), DAU = ['', 'index.html', 'sanh.html'].indexOf(rel()) >= 0;

  function ghi() {
    if (NHUNG) return;
    var h = location.href, st = lay();
    if (ss(CO) === h) { ss(CO, null); }
    var i = st.lastIndexOf(h);
    if (i >= 0) st = st.slice(0, i + 1);
    else {
      var top = st[st.length - 1];
      if (top && duong(top) !== duong(h)) {
        for (var j = st.length - 1; j >= 0; j--) if (duong(st[j]) === duong(h)) { st = st.slice(0, j); break; }
      }
      st.push(h);
    }
    luu(st);
  }
  function veDau() { var p = null; try { p = localStorage.getItem('dnk-phien'); } catch (e) {} return GOC + (p ? 'sanh.html' : 'index.html'); }
  function lui() {
    var st = lay(), h = location.href;
    while (st.length && st[st.length - 1] === h) st.pop();
    var t = st[st.length - 1];
    luu(st);
    if (!t) { location.href = veDau(); return; }
    ss(CO, t);
    if (duong(t) === duong(h)) {
      var hs = (t.split('#')[1] || '');
      if (typeof window.DNK_QL_MO === 'function') { window.DNK_QL_MO(hs); return; }
      location.replace(t); return;
    }
    location.href = t;
  }
  window.DNK_QL = { ghi: ghi, lui: lui, nhung: NHUNG };

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-ql]');
    if (!a) return; e.preventDefault(); lui();
  }, true);
  addEventListener('hashchange', ghi);
  addEventListener('pageshow', ghi);

  function gan() {
    ghi();
    if (NHUNG || DAU || document.querySelector('[data-ql]') || document.documentElement.hasAttribute('data-ql-tat')) return;
    var st = document.createElement('style');
    st.textContent = '.dnk-ql{position:fixed;top:12px;left:12px;z-index:2147483000;display:inline-flex;align-items:center;gap:4px;background:#fff;color:#163E7A;border:1.5px solid #D5DEE4;border-radius:999px;padding:8px 16px 8px 12px;font:700 15px/1 "Be Vietnam Pro",system-ui,sans-serif;text-decoration:none;box-shadow:0 4px 14px rgba(0,0,0,.18);cursor:pointer}' +
      '.dnk-ql:hover{background:#EAF6F5}.dnk-ql.duoi{top:auto;bottom:12px}@media(max-width:600px){.dnk-ql{padding:6px 12px 6px 9px;font-size:13.5px;top:8px;left:8px}.dnk-ql.duoi{top:auto;bottom:8px}}';
    document.head.appendChild(st);
    var b = document.createElement('a'); b.href = '#'; b.className = 'dnk-ql' + (document.documentElement.getAttribute('data-ql-vt') === 'duoi' ? ' duoi' : ''); b.setAttribute('data-ql', ''); b.textContent = '‹ Quay lại';
    document.body.appendChild(b);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', gan); else gan();
})();
