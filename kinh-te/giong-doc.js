/* Giọng đọc máy tiếng Việt (giọng của trình duyệt). Máy không có giọng tiếng Việt thì tính giờ theo độ dài câu. */
var GiongDoc = (function () {
  var synth = window.speechSynthesis, voice = null, on = true;
  function pick() {
    if (!synth) return;
    var vs = synth.getVoices();
    voice = vs.find(function (v) { return /^vi/i.test(v.lang) && /natural|online|neural/i.test(v.name); }) || vs.find(function (v) { return /^vi/i.test(v.lang); }) || null;
  }
  if (synth) { pick(); synth.onvoiceschanged = pick; }
  function est(t) { return Math.max(2200, t.length * 72); }
  // Đọc một câu; trả về Promise xong khi đọc xong (hoặc hết thời gian ước tính)
  function speak(text, rate) {
    stop();
    return new Promise(function (ok) {
      var done = false, tm = null;
      function fin() { if (done) return; done = true; clearTimeout(tm); ok(); }
      if (!on || !synth || !voice) { tm = setTimeout(fin, est(text)); speak._fin = fin; return; }
      var u = new SpeechSynthesisUtterance(text); u.voice = voice; u.lang = voice.lang; u.rate = rate || 1;
      u.onend = fin; u.onerror = function () { tm = setTimeout(fin, 600); };
      tm = setTimeout(fin, est(text) * 2 + 4000);
      speak._fin = fin;
      try { synth.speak(u); } catch (e) { tm = setTimeout(fin, est(text)); }
    });
  }
  function stop() { try { synth && synth.cancel(); } catch (e) {} }
  function pause() { try { synth && synth.pause(); } catch (e) {} }
  function resume() { try { synth && synth.resume(); } catch (e) {} }
  return { speak: speak, stop: stop, pause: pause, resume: resume, has: function () { return !!voice; }, mute: function (m) { on = !m; if (m) stop(); }, on: function () { return on; } };
})();
