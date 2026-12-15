/* Đà Nẵng Du Ký – bộ nạp trò chơi đóng gói.
   Hình, âm thanh, mô hình của trò chơi được gộp trong một tệp gói (để website không vượt giới hạn số tệp).
   Tệp này tải gói, rồi trả đúng từng tệp cho trò chơi khi trò chơi cần. */
(function () {
  var S = document.currentScript, GOI = S.getAttribute('data-goi'), MAIN = S.getAttribute('data-main');
  var VE = S.getAttribute('data-ve'), base = new URL('.', location.href), MAP = {};
  window.GOI_URL = function (u) {
    try {
      if (typeof u !== 'string' || /^(blob|data):/.test(u)) return u;
      var a = new URL(u, location.href);
      if (a.origin !== base.origin || a.pathname.indexOf(base.pathname) !== 0) return u;
      var k = decodeURIComponent(a.pathname.slice(base.pathname.length));
      return MAP[k] || u;
    } catch (e) { return u; }
  };
  var oFetch = window.fetch;
  window.fetch = function (i, o) {
    if (typeof i === 'string') i = GOI_URL(i);
    else if (i && i.url) { var n = GOI_URL(i.url); if (n !== i.url) i = n; }
    return oFetch.call(this, i, o);
  };
  function vaSrc(proto) {
    var d = Object.getOwnPropertyDescriptor(proto, 'src'); if (!d || !d.set) return;
    Object.defineProperty(proto, 'src', { configurable: true, enumerable: d.enumerable, get: d.get, set: function (v) { d.set.call(this, GOI_URL(v)); } });
  }
  vaSrc(HTMLImageElement.prototype); vaSrc(HTMLMediaElement.prototype); vaSrc(HTMLSourceElement.prototype);
  var oSet = Element.prototype.setAttribute;
  Element.prototype.setAttribute = function (n, v) { if (n === 'src') v = GOI_URL(v); return oSet.call(this, n, v); };
  var OA = window.Audio;
  window.Audio = function (s) { var a = new OA(); if (s !== undefined) a.src = s; return a; };
  window.Audio.prototype = OA.prototype;
  var oOpen = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function (m, u) { arguments[1] = GOI_URL(u); return oOpen.apply(this, arguments); };

  /* màn chờ */
  var ov = document.createElement('div');
  ov.setAttribute('style', 'position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:#261308;color:#ffe9c7;font:700 20px "Baloo 2",system-ui,sans-serif');
  ov.innerHTML = '<div>Đang mở trò chơi…</div><div style="width:min(360px,70vw);height:14px;border-radius:9px;background:#5a2e12;overflow:hidden"><b style="display:block;height:100%;width:0;background:#ffc83a;transition:width .2s"></b></div><small style="font-weight:600;opacity:.8">Lần đầu có thể mất một lúc, các lần sau sẽ nhanh hơn.</small>';
  function gan() { document.body.appendChild(ov); }
  if (document.body) gan(); else document.addEventListener('DOMContentLoaded', gan);
  var thanh = ov.querySelector('b');

  fetch(GOI).then(function (r) {
    var tong = +r.headers.get('content-length') || 0;
    if (!r.body || !tong) return r.arrayBuffer();
    var doc = r.body.getReader(), phan = [], da = 0;
    return (function buoc() {
      return doc.read().then(function (x) {
        if (x.done) { var o = new Uint8Array(da), p = 0; phan.forEach(function (c) { o.set(c, p); p += c.length; }); return o.buffer; }
        phan.push(x.value); da += x.value.length; thanh.style.width = Math.min(100, da / tong * 100).toFixed(1) + '%';
        return buoc();
      });
    })();
  }).then(function (buf) {
    var dv = new DataView(buf), n = dv.getUint32(8, true);
    var ml = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 12, n))), goc = 12 + n;
    Object.keys(ml).forEach(function (k) { var e = ml[k]; MAP[k] = URL.createObjectURL(new Blob([new Uint8Array(buf, goc + e[0], e[1])], { type: e[2] })); });
    thanh.style.width = '100%';
    var s = document.createElement('script'); s.type = 'module'; s.src = MAIN;
    s.onload = function () { setTimeout(function () { ov.remove(); }, 300); };
    document.head.appendChild(s);
    if (VE && /[?&]tu=tn/.test(location.search)) {
      var a = document.createElement('a'); a.href = VE; a.textContent = '‹ Góc trải nghiệm';
      a.setAttribute('style', 'position:fixed;left:10px;bottom:10px;z-index:9999;padding:6px 14px;border-radius:999px;background:#fff8e8;color:#5a2e12;font:700 15px "Baloo 2",system-ui,sans-serif;text-decoration:none;box-shadow:0 3px 10px rgba(0,0,0,.35)');
      document.body.appendChild(a);
    }
  }).catch(function () { ov.firstChild.textContent = 'Chưa mở được trò chơi. Em tải lại trang thử nhé.'; });
})();
