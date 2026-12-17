/* BOSHG website: one visit record per page for the Welfare's own security log (Monitoring → Visitors).
   Sends the page, the browser details and the network (IP) address, nothing typed. See privacy.html. */
(function () {
  var URL = 'https://script.google.com/macros/s/AKfycbwK85-8bOA9_0WiiiVrj9SJxnI8FZUE26RO0dPZyqrvf02oLG7NzSYlx4bgWtuNBTDBjg/exec';
  try { if (sessionStorage.getItem('boshg_v_' + location.pathname)) return; sessionStorage.setItem('boshg_v_' + location.pathname, '1'); } catch (e) {}   // once per page per visit
  var v = { page: location.pathname || '/', ua: navigator.userAgent, screen: (screen.width || 0) + 'x' + (screen.height || 0), ref: document.referrer || '' };
  var send = function () {
    try { fetch(URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ fn: '__visit', visit: v }), keepalive: true }).catch(function () {}); } catch (e) {}
  };
  try {
    var ctl = window.AbortController ? new AbortController() : null, sent = false, go = function () { if (!sent) { sent = true; send(); } };
    if (ctl) setTimeout(function () { ctl.abort(); }, 3000);
    setTimeout(go, 3500);
    fetch('https://api.ipify.org?format=json', ctl ? { signal: ctl.signal } : {}).then(function (r) { return r.json(); })
      .then(function (j) { if (j && j.ip) v.ip = j.ip; go(); }).catch(go);
  } catch (e) { send(); }
})();
