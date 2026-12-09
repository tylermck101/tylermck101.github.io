// Lightbox + slide viewer.
// Any element with data-images="a.png, b.png, ..." opens a viewer.
// One image = zoomable picture. Several images = flip-through slides.
// Images in a .gallery open the viewer too, with arrows across that gallery.
(function () {
  var box = document.createElement('div');
  box.className = 'lightbox';
  box.innerHTML =
    '<button class="lb-btn lb-close" aria-label="Close">×</button>' +
    '<button class="lb-btn lb-prev" aria-label="Previous">‹</button>' +
    '<img alt="">' +
    '<button class="lb-btn lb-next" aria-label="Next">›</button>' +
    '<div class="lb-count"></div>';
  document.body.appendChild(box);

  var img = box.querySelector('img');
  var count = box.querySelector('.lb-count');
  var prev = box.querySelector('.lb-prev');
  var next = box.querySelector('.lb-next');
  var list = [], i = 0;

  function show() {
    img.src = list[i];
    var many = list.length > 1;
    prev.style.display = next.style.display = many ? '' : 'none';
    count.textContent = many ? (i + 1) + ' / ' + list.length : '';
  }
  function open(images, start) {
    list = images; i = start || 0; show();
    box.classList.add('open');
  }
  function close() { box.classList.remove('open'); }
  function step(d) { i = (i + d + list.length) % list.length; show(); }

  prev.onclick = function (e) { e.stopPropagation(); step(-1); };
  next.onclick = function (e) { e.stopPropagation(); step(1); };
  box.querySelector('.lb-close').onclick = close;
  box.onclick = function (e) { if (e.target === box) close(); };
  document.addEventListener('keydown', function (e) {
    if (!box.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });

  document.querySelectorAll('[data-images]').forEach(function (el) {
    el.addEventListener('click', function () {
      var imgs = el.getAttribute('data-images').split(',')
        .map(function (s) { return s.trim(); }).filter(Boolean);
      if (imgs.length) open(imgs, 0);
    });
  });

  document.querySelectorAll('.gallery').forEach(function (g) {
    var pics = Array.prototype.slice.call(g.querySelectorAll('img'));
    pics.forEach(function (p, n) {
      p.addEventListener('click', function () {
        open(pics.map(function (q) { return q.src; }), n);
      });
    });
  });
})();
