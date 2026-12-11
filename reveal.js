/* Efeito de aparecer ao rolar a página */
(function(){
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var sel = '.hero .tags,.hero h1,.hero p.lead,.hero p.lead2,.hero .cta,.stat,.sec-title,.sec-sub,.card,details.cat,' +
            '.proj-hero h1,.proj-hero .lead,.meta,.note,.toc,.step h2,.step>p,.step li,.q,.flow,figure,.kpi,.tl-i,pre';
  var els = document.querySelectorAll(sel);
  document.documentElement.classList.add('js-reveal');
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if (e.isIntersecting){ e.target.classList.add('on'); io.unobserve(e.target); }
    });
  }, {threshold: 0.12, rootMargin: '0px 0px -40px 0px'});
  els.forEach(function(el){
    var p = el.parentElement, sibs = p ? Array.prototype.filter.call(p.children, function(c){ return c.matches(sel); }) : [];
    var i = sibs.indexOf(el);
    if (i > 0) el.style.transitionDelay = Math.min(i, 6) * 80 + 'ms';
    el.classList.add('reveal');
    io.observe(el);
  });
})();
