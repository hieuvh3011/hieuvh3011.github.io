/* Shared by index.html and project-detail.html: helpers, the nav menu, contact links
   and screenshot galleries. Load after content.js and before the page's own script. */

// Placeholders (mark.fill and [data-draft]) show on a local preview or with ?draft in the URL;
// site.css hides them on the live site
var DRAFT = /^(localhost|127\.0\.0\.1|)$/.test(location.hostname) || new URLSearchParams(location.search).has('draft');
document.documentElement.classList.toggle('is-draft', DRAFT);

var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function esc(s) {
  var d = document.createElement('div');
  d.textContent = s;
  return d.innerHTML;
}
// Escape, then turn [[placeholder]] into a highlighted <mark>
function fill(s) {
  return esc(s).replace(/\[\[(.+?)\]\]/g, '<mark class="fill">$1</mark>');
}
function isPlaceholder(s) { return /\[\[/.test(s); }

function storeLinks(links) {
  return links.map(function (l) {
    return isPlaceholder(l.url)
      ? '<mark class="fill">' + esc(l.label) + ' link</mark>'
      : '<a class="text-link" href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + esc(l.label) + '</a>';
  }).join('');
}

// Every JPG screenshot has two smaller copies: images/thumbs/ (phones 240px wide, tablets 480px)
// and images/mid/ (phones 480px, tablets 960px)
function thumbOf(src) {
  return /\.jpe?g$/i.test(src) ? src.replace(/^images\//, 'images/thumbs/') : null;
}
function srcsetOf(src, platform) {
  var t = thumbOf(src);
  if (!t) return null;
  var w = platform === 'mobile' ? [240, 480, 870] : [480, 960, 1600];
  return t + ' ' + w[0] + 'w, ' + src.replace(/^images\//, 'images/mid/') + ' ' + w[1] + 'w, ' + src + ' ' + w[2] + 'w';
}
function imgSet(src, platform, sizes) {
  var set = srcsetOf(src, platform);
  if (!set) return 'src="' + esc(src) + '"';
  return 'src="' + esc(thumbOf(src)) + '" srcset="' + esc(set) + '" sizes="' + sizes + '"';
}
function thumbSrc(src) { return thumbOf(src) || src; }

var MAIN_SIZES = {
  mobile: '(max-width: 1000px) 62vw, 290px',
  tablet: '(max-width: 1000px) 92vw, 560px',
  web: '(max-width: 1000px) 92vw, 560px'
};

// The coral mat: one large screen and the thumbnails that swap it.
// It sits inside an element with data-platform (a .case).
function galleryHTML(shots, platform, alt) {
  var thumbs = shots.map(function (src, i) {
    return '<button type="button" class="thumb" data-src="' + esc(src) + '" aria-current="' + (i === 0) + '" aria-label="Show screen ' + (i + 1) + '">' +
      '<img src="' + esc(thumbSrc(src)) + '" alt="" loading="lazy"></button>';
  }).join('');
  return '<div class="gallery mat">' +
    '<div class="gallery-main"><div class="screen"><img ' + imgSet(shots[0], platform, MAIN_SIZES[platform]) + ' alt="' + esc(alt) + '" loading="lazy"></div></div>' +
    '<div class="thumbs">' + thumbs + '</div>' +
    '</div>';
}

document.addEventListener('click', function (e) {
  var t = e.target.closest('.thumb');
  if (!t) return;
  var gallery = t.closest('.gallery');
  var platform = t.closest('[data-platform]').dataset.platform || 'mobile';
  var screen = gallery.querySelector('.screen');
  var img = screen.querySelector('img');
  var src = t.dataset.src;
  var thumb = thumbOf(src);
  if (thumb) {
    img.srcset = srcsetOf(src, platform);
    img.sizes = MAIN_SIZES[platform];
  } else {
    img.removeAttribute('srcset');
  }
  img.src = thumb || src;
  gallery.querySelectorAll('.thumb').forEach(function (b) { b.setAttribute('aria-current', String(b === t)); });
  if (!reduceMotion.matches) {
    screen.classList.remove('is-swapping');
    void screen.offsetWidth;
    screen.classList.add('is-swapping');
  }
});

// ── Contact links ──
(function () {
  var mailto = 'mailto:' + CONFIG.email + '?subject=' + encodeURIComponent('Project enquiry');
  document.querySelectorAll('.js-book').forEach(function (a) {
    a.href = CONFIG.bookingUrl || mailto;
    if (CONFIG.bookingUrl) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
  });
  function set(id, fn) { var el = document.getElementById(id); if (el) fn(el); }
  set('email-btn', function (el) { el.href = mailto; });
  set('contact-email', function (el) { el.href = 'mailto:' + CONFIG.email; el.textContent = CONFIG.email; });
  set('contact-linkedin', function (el) { el.href = CONFIG.linkedin; });
  set('contact-github', function (el) { el.href = CONFIG.github; });
  set('footer-copy', function (el) { el.textContent = '© ' + new Date().getFullYear() + ' ' + CONFIG.fullName; });
})();

// ── Mobile menu ──
(function () {
  var menuBtn = document.getElementById('nav-menu');
  var menu = document.getElementById('nav-links');
  if (!menuBtn || !menu) return;
  function setMenu(open) {
    menuBtn.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
  }
  menuBtn.addEventListener('click', function () { setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) { setMenu(false); menuBtn.focus(); }
  });
  document.addEventListener('click', function (e) {
    if (menu.classList.contains('is-open') && !e.target.closest('.nav')) setMenu(false);
  });
})();
