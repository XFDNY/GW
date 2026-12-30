
(function () {
 'use strict';
 var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

 /* 移动端菜单 */
 var toggle = document.getElementById('navToggle');
 var nav = document.getElementById('primaryNav');
 if (toggle && nav) {
  toggle.addEventListener('click', function () {
   var open = nav.classList.toggle('nav-open');
   toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
 }
 /* 触屏/键盘下展开二级菜单 */
 Array.prototype.forEach.call(document.querySelectorAll('.nav-item'), function (item) {
  var link = item.querySelector('.nav-link');
  if (!item.querySelector('.mega') || !link) return;
  link.addEventListener('click', function (e) {
   var wide = window.matchMedia('(min-width: 901px)').matches;
   if (document.documentElement.clientWidth <= 900 || item.classList.contains('touch-ready') && !wide) {
    if (!item.classList.contains('open')) { e.preventDefault(); }
   }
   item.classList.add('open');
   Array.prototype.forEach.call(document.querySelectorAll('.nav-item.open'), function (o) {
    if (o !== item) o.classList.remove('open');
   });
  });
 });
 document.addEventListener('click', function (e) {
  if (!e.target.closest || !e.target.closest('.nav-item')) {
   Array.prototype.forEach.call(document.querySelectorAll('.nav-item.open'), function (o) { o.classList.remove('open'); });
  }
 });
 document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
   Array.prototype.forEach.call(document.querySelectorAll('.nav-item.open'), function (o) { o.classList.remove('open'); });
   if (nav) nav.classList.remove('nav-open');
  }
 });

 /* 首页新闻标签 */
 var tabs = document.getElementById('homeNewsTabs');
 if (tabs) {
  tabs.addEventListener('click', function (e) {
   var btn = e.target.closest('.ntab');
   if (!btn) return;
   Array.prototype.forEach.call(tabs.querySelectorAll('.ntab'), function (b) { b.classList.toggle('active', b === btn); });
   var key = btn.getAttribute('data-tab');
   Array.prototype.forEach.call(document.querySelectorAll('.npane'), function (p) {
    p.classList.toggle('active', p.getAttribute('data-pane') === key);
   });
  });
 }

 /* 业务标签（首页 + 集团业务页） */
 function bindTabs(tabSel, panelSel) {
  var btns = document.querySelectorAll(tabSel);
  if (!btns.length) return;
  Array.prototype.forEach.call(btns, function (b) {
   b.addEventListener('click', function () {
    var key = b.getAttribute('data-biz');
    Array.prototype.forEach.call(btns, function (x) {
     x.classList.toggle('active', x === b);
     if (x.hasAttribute('aria-selected')) x.setAttribute('aria-selected', x === b ? 'true' : 'false');
    });
    Array.prototype.forEach.call(document.querySelectorAll(panelSel), function (p) {
     p.classList.toggle('active', p.getAttribute('data-biz-panel') === key);
    });
   });
  });
 }
 bindTabs('.biz-tab', '.biz-panel');
 bindTabs('.btab', '.bpanel');

 /* 资讯分类筛选 */
 var list = document.getElementById('newsList');
 var filter = document.getElementById('newsFilter');
 var hint = document.getElementById('newsHint');
 var total = list ? list.querySelectorAll('.news-row').length : 0;
 function applyFilter(cat, kw) {
  if (!list) return;
  var shown = 0;
  Array.prototype.forEach.call(list.querySelectorAll('.news-row'), function (row) {
   var okCat = cat === 'all' || row.getAttribute('data-cat') === cat;
   var t = (row.getAttribute('data-text') || '') + ' ' + row.textContent;
   var okKw = !kw || t.indexOf(kw) > -1;
   var vis = okCat && okKw;
   row.style.display = vis ? '' : 'none';
   if (vis) { shown++; }
   row.classList.toggle('mark', !!kw && vis);
  });
  var empty = list.querySelector('.no-result');
  if (!shown) {
   if (!empty) {
    empty = document.createElement('li');
    empty.className = 'no-result';
    empty.textContent = '没有匹配的新闻，请更换分类或关键词。';
    list.appendChild(empty);
   }
  } else if (empty) { empty.remove(); }
  if (hint) {
   hint.innerHTML = kw ? ('关键词“' + kw + '”命中 <b>' + shown + '</b> 条，共 ' + total + ' 条。')
    : (cat === 'all' ? ('共 <b>' + shown + '</b> 条，输入关键词可即时筛选。') : ('当前分类 <b>' + shown + '</b> 条，共 ' + total + ' 条。'));
  }
 }
 var curCat = 'all';
 if (filter) {
  filter.addEventListener('click', function (e) {
   var b = e.target.closest('.ftab');
   if (!b) return;
   curCat = b.getAttribute('data-cat');
   Array.prototype.forEach.call(filter.querySelectorAll('.ftab'), function (x) { x.classList.toggle('active', x === b); });
   applyFilter(curCat, (document.getElementById('q') || {}).value || '');
  });
 }
 /* 站内搜索 */
 function doSearch(kw) {
  if (!list) {
   var target = '资讯动态.html' + (kw ? ('?q=' + encodeURIComponent(kw)) : '');
   window.location.href = target;
   return;
  }
  applyFilter(curCat, kw);
 }
 var form = document.getElementById('siteSearch');
 if (form) {
  form.addEventListener('submit', function (e) {
   e.preventDefault();
   var input = document.getElementById('q');
   doSearch(input ? input.value.trim() : '');
  });
 }
 if (list) {
  var params = new URLSearchParams(window.location.search);
  var q = (params.get('q') || '').trim();
  if (q) {
   var input = document.getElementById('q');
   if (input) input.value = q;
   applyFilter('all', q);
  }
 }

 /* 回到顶部 */
 var toTop = document.getElementById('toTop');
 if (toTop) {
  var onScroll = function () { toTop.classList.toggle('show', window.scrollY > 360); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop.addEventListener('click', function () {
   window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });
 }
})();
