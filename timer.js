(function() {
  function pad(n) { return String(n).padStart(2, '0'); }
  function tick() {
    var dl = new Date('2025-04-12T23:59:00+03:00').getTime();
    var diff = Math.max(0, dl - Date.now());
    var d = Math.floor(diff/86400000);
    var h = Math.floor((diff%86400000)/3600000);
    var m = Math.floor((diff%3600000)/60000);
    var s = Math.floor((diff%60000)/1000);
    var ids = {d:['h_d','s_d','f_d'], h:['h_h','s_h','f_h'], m:['h_m','s_m','f_m'], s:['h_s','s_s','f_s']};
    var vals = {d:d, h:h, m:m, s:s};
    Object.keys(ids).forEach(function(k) {
      ids[k].forEach(function(id) {
        var el = document.getElementById(id);
        if (el) el.textContent = pad(vals[k]);
      });
    });
  }
  tick();
  setInterval(tick, 1000);
})();
