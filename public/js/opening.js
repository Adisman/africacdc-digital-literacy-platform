// Runs before the program. If the connection fails while the program is still loading, the page is loaded again up to three times:
// what has already arrived is kept, so every attempt gets further. After that the visitor is told and can try again.
(function () {
  var KEY = 'dlp-open', n = 0, failed = false; try { n = +sessionStorage.getItem(KEY) || 0; } catch (e) { n = 3; }
  addEventListener('error', function (e) {
    var x = e.target; if (failed || !x || !/^(SCRIPT|LINK)$/.test(x.tagName) || !document.querySelector('.opening')) return; failed = true;
    if (n < 3) { try { sessionStorage.setItem(KEY, n + 1); } catch (y) { /* no storage */ } setTimeout(function () { location.reload(); }, 900 * (n + 1)); return; }
    try { sessionStorage.removeItem(KEY); } catch (y) { /* no storage */ }
    var box = document.querySelector('.opening'), b = document.createElement('button'), p = document.createElement('p');
    p.textContent = 'The connection is weak. / La connexion est faible.'; b.className = 'btn'; b.type = 'button'; b.textContent = 'Try again / Réessayer'; b.onclick = function () { location.reload(); }; box.appendChild(p); box.appendChild(b);
  }, true);
})();
