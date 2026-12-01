// Mobile menu + submenu toggles (replaces the theme's menu script that lived in the React bundle).
document.addEventListener('click', function (e) {
  var toggler = e.target.closest('.navbar-toggler');
  if (toggler) {
    var nav = toggler.parentElement.querySelector('.navbar-nav');
    var open = toggler.classList.toggle('menu-opened');
    nav.style.display = open ? 'block' : '';
    return;
  }
  // "resp-tabs": tab list on desktop, h2 accordion headers on mobile; both carry aria-controls.
  var tab = e.target.closest('.resp-tab-item, .resp-accordion');
  if (tab) {
    var wrap = tab.closest('.resp-tabs-list, .resp-tabs-container').parentElement;
    var id = tab.getAttribute('aria-controls');
    wrap.querySelectorAll('.resp-tab-item, .resp-accordion').forEach(function (t) {
      t.classList.toggle('resp-tab-active', t.getAttribute('aria-controls') === id);
    });
    wrap.querySelectorAll('.resp-tab-content').forEach(function (c) {
      var on = c.getAttribute('aria-labelledby') === id;
      c.classList.toggle('resp-tab-content-active', on);
      c.style.display = on ? 'block' : 'none';
    });
    return;
  }
  var sub = e.target.closest('.submenu-button');
  if (sub) {
    var li = sub.parentElement;
    var ul = li.querySelector(':scope > ul');
    var active = li.classList.toggle('active');
    sub.classList.toggle('submenu-opened', active);
    if (ul) ul.style.display = active ? 'block' : '';
  }
});
