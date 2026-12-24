
['contextmenu','dragstart','selectstart','copy'].forEach(function (evt) {
  document.addEventListener(evt, function (e) {
    if (!e.target.closest('input,textarea,select')) e.preventDefault();
  });
});
document.getElementById('quoteForm').addEventListener('submit', function (e) {
  e.preventDefault();
  var type = document.getElementById('qType').value;
  var city = document.getElementById('qCity').value;
  var msg = document.getElementById('qMsg').value.trim();
  var text = 'Bonjour Société Design Fares, je souhaite un devis.\n'
    + 'Projet : ' + type + '\nVille : ' + city
    + (msg ? '\nDétails : ' + msg : '');
  window.open('https://wa.me/212645173776?text=' + encodeURIComponent(text), '_blank');
});
if ('IntersectionObserver' in window) {
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
} else {
  document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
}
