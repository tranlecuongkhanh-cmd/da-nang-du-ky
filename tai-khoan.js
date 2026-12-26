/* Đà Nẵng Du Ký – kết nối Firebase: đăng nhập Gmail cho giáo viên, lớp học, kết quả bài kiểm tra chủ đề */
var TK = (function () {
  var V = '10.12.2', BASE = 'https://cdn.jsdelivr.net/npm/firebase@' + V + '/';
  var app = null, auth = null, db = null, loading = null;
  function co() { return typeof FB_CONFIG === 'object' && FB_CONFIG && FB_CONFIG.apiKey; }
  function script(src) { return new Promise(function (ok, no) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = function () { no(new Error('tai')); }; document.head.appendChild(s); }); }
  function ready() {
    if (!co()) return Promise.reject(new Error('chua-cau-hinh'));
    if (db) return Promise.resolve();
    if (!loading) loading = script(BASE + 'firebase-app-compat.js')
      .then(function () { return script(BASE + 'firebase-auth-compat.js'); })
      .then(function () { return script(BASE + 'firebase-firestore-compat.js'); })
      .then(function () { app = firebase.initializeApp(FB_CONFIG); auth = firebase.auth(); db = firebase.firestore(); })
      .catch(function (e) { loading = null; throw e; });
    return loading;
  }
  function nguoiDung() { return ready().then(function () { return new Promise(function (ok) { var u = auth.onAuthStateChanged(function (x) { u(); ok(x); }); }); }); }
  function dangNhapGV() {
    return ready().then(function () { return auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()); })
      .then(function (r) { return { ten: r.user.displayName || r.user.email, email: r.user.email, uid: r.user.uid }; });
  }
  function dangXuat() { if (auth) auth.signOut(); }
  var KT = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  function maMoi() { var s = ''; for (var i = 0; i < 6; i++) s += KT[Math.floor(Math.random() * KT.length)]; return s; }
  function chuan(ma) { return String(ma || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); }
  function kiemMaLop(ma) {
    ma = chuan(ma);
    return ready().then(function () { return db.collection('lop').doc(ma).get(); })
      .then(function (d) { if (!d.exists) throw new Error('khong-co-lop'); return { ma: ma, ten: d.data().ten }; });
  }
  function taoLop(ten) {
    return nguoiDung().then(function (u) {
      if (!u) throw new Error('chua-dang-nhap');
      var ma = maMoi(), ref = db.collection('lop').doc(ma);
      return ref.get().then(function (d) {
        if (d.exists) return taoLop(ten);
        return ref.set({ ten: ten, gv: u.uid, tao: firebase.firestore.FieldValue.serverTimestamp() }).then(function () { return { ma: ma, ten: ten }; });
      });
    });
  }
  function dsLop() {
    return nguoiDung().then(function (u) {
      if (!u) throw new Error('chua-dang-nhap');
      return db.collection('lop').where('gv', '==', u.uid).get();
    }).then(function (q) { var a = []; q.forEach(function (d) { var x = d.data(); a.push({ ma: d.id, ten: x.ten, tao: x.tao && x.tao.toMillis ? x.tao.toMillis() : 0 }); }); a.sort(function (x, y) { return y.tao - x.tao; }); return a; });
  }
  function xoaLop(ma) { return ready().then(function () { return db.collection('lop').doc(ma).delete(); }); }
  function guiKetQua(ma, kq) {
    return ready().then(function () {
      kq.at = firebase.firestore.FieldValue.serverTimestamp();
      return db.collection('lop').doc(chuan(ma)).collection('ketqua').add(kq);
    });
  }
  function ketQua(ma) {
    return ready().then(function () { return db.collection('lop').doc(ma).collection('ketqua').get(); })
      .then(function (q) { var a = []; q.forEach(function (d) { var x = d.data(); x.at = x.at && x.at.toMillis ? x.at.toMillis() : 0; a.push(x); }); a.sort(function (x, y) { return x.at - y.at; }); return a; });
  }
  /* Bảng lớp mình: lop/{ma}/bang/{id} = { stt, nv, chude, tl, the, duyet (0 chờ, 1 hiện, -1 ẩn), sao, at } */
  function guiBai(ma, bai) {
    return ready().then(function () { bai.duyet = 0; bai.sao = 0; bai.at = firebase.firestore.FieldValue.serverTimestamp(); return db.collection('lop').doc(chuan(ma)).collection('bang').add(bai); });
  }
  function bangLop(ma, tatCa) {
    return ready().then(function () { var c = db.collection('lop').doc(chuan(ma)).collection('bang'); return (tatCa ? c : c.where('duyet', '==', 1)).get(); })
      .then(function (q) { var a = []; q.forEach(function (d) { var x = d.data(); x.id = d.id; x.at = x.at && x.at.toMillis ? x.at.toMillis() : 0; a.push(x); }); a.sort(function (x, y) { return y.at - x.at; }); return a; });
  }
  /* Hồ sơ học sinh: chỉ số thứ tự + các dấu hộ chiếu (không có họ tên) */
  function guiDau(ma, stt, dau) {
    var d = {}; Object.keys(dau || {}).forEach(function (k) { if (/^[a-z0-9-]{1,20}$/.test(k) && typeof dau[k] === 'number') d[k] = dau[k]; });
    return ready().then(function () { return db.collection('lop').doc(chuan(ma)).collection('hoso').doc(String(+stt)).set({ stt: +stt, dau: d, at: firebase.firestore.FieldValue.serverTimestamp() }); });
  }
  function hoSo(ma) {
    return ready().then(function () { return db.collection('lop').doc(chuan(ma)).collection('hoso').get(); })
      .then(function (q) { var a = []; q.forEach(function (d) { var x = d.data(); x.at = x.at && x.at.toMillis ? x.at.toMillis() : 0; a.push(x); }); return a; });
  }
  function dongBoDau() {
    try {
      var p = JSON.parse(localStorage.getItem('dnk-phien') || 'null');
      if (!co() || !p || p.vaitro === 'gv' || !p.lop || !p.stt) return Promise.resolve(false);
      var k = 'dnk-dau-' + p.lop.ma + '-' + p.stt, d = JSON.parse(localStorage.getItem(k) || '{}'), sig = JSON.stringify(d);
      if (!Object.keys(d).length || localStorage.getItem(k + '-gui') === sig) return Promise.resolve(false);
      return guiDau(p.lop.ma, p.stt, d).then(function () { localStorage.setItem(k + '-gui', sig); return true; }).catch(function () { return false; });
    } catch (e) { return Promise.resolve(false); }
  }
  function suaBai(ma, id, doi) { return ready().then(function () { return db.collection('lop').doc(chuan(ma)).collection('bang').doc(id).update(doi); }); }
  function xoaBai(ma, id) { return ready().then(function () { return db.collection('lop').doc(chuan(ma)).collection('bang').doc(id).delete(); }); }
  return { co: co, ready: ready, nguoiDung: nguoiDung, dangNhapGV: dangNhapGV, dangXuat: dangXuat, kiemMaLop: kiemMaLop, taoLop: taoLop, dsLop: dsLop, xoaLop: xoaLop, guiKetQua: guiKetQua, ketQua: ketQua, guiBai: guiBai, bangLop: bangLop, suaBai: suaBai, guiDau: guiDau, hoSo: hoSo, dongBoDau: dongBoDau, xoaBai: xoaBai, chuan: chuan };
})();
