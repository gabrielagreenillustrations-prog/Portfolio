/* ============================================================================
   ROUTER & INTERACTIONS — SPA page switching, project detail rendering, mobile
   menu, and the contact form. Classic script; depends on globals from
   data/projects.js (PROJECTS, getImg). Loaded after it, before ticker.js.
   ============================================================================ */
/* Top-level pages that map to a clean URL. Projects get their own slug
   (see PROJECT_SLUGS in data/projects.js) and are handled separately. */
var PAGE_PATHS = { home: '/', about: '/about', cv: '/cv', contact: '/contact' };

/* renderPage — swap which .page is visible + sync nav highlight. No URL change. */
function renderPage(id) {
  document.querySelectorAll('.page').forEach(function(p){ p.classList.remove('active'); });
  document.getElementById('page-' + id).classList.add('active');
  document.querySelectorAll('.nav-links a[data-page]').forEach(function(a){
    a.classList.toggle('active', a.dataset.page === id || (id === 'project' && a.dataset.page === 'home'));
  });
  window.scrollTo(0,0);
}

/* goPage — render a top-level page AND push its URL (unless replaying history). */
function goPage(id, opts) {
  renderPage(id);
  if (!opts || !opts.noPush) {
    var path = PAGE_PATHS[id] || '/';
    if (location.pathname !== path) history.pushState({ page: id }, '', path);
  }
}

/* renderProject — build the detail page markup for a project. No URL change. */
function renderProject(id) {
  var p = PROJECTS[id];
  if(!p) return false;
  var heroWrap = document.querySelector('#page-project .proj-hero');
  heroWrap.classList.toggle('proj-hero--contain', !!p.heroContain);
  var vid = p.heroVid ? getVid(p.heroVid) : getVid(id);
  var src = getImg(id);
  if (p.heroType === 'phone' && vid) {
    heroWrap.innerHTML = '<div class="proj-hero-phone-frame"><video src="' + vid + '" autoplay loop muted playsinline></video></div>';
  } else {
    heroWrap.innerHTML = vid
      ? '<video id="ph-vid" src="' + vid + '" autoplay loop muted playsinline></video>'
      : (src
        ? '<img id="ph-img" src="' + src + '" alt="' + p.title + '"/>'
        : '<div class="proj-hero-fill">' + p.title + '</div>');
  }
  var header = document.getElementById('ph-header');
  if (p.context) {
    // New two-column intro: title · description · (context + problem/outcome) | role/timeline/team
    header.classList.add('proj-header--intro');
    var po = ''
      + (p.problem ? '<div class="proj-po-item"><h4 class="proj-po-label">Problem</h4><p class="proj-po-desc">' + p.problem + '</p></div>' : '')
      + (p.outcome ? '<div class="proj-po-item"><h4 class="proj-po-label">Outcome</h4><p class="proj-po-desc">' + p.outcome + '</p></div>' : '');
    var side = p.meta.map(function(m){
      return '<div class="proj-side-item"><h4>' + m.l + '</h4><p>' + m.v + '</p></div>';
    }).join('');
    header.innerHTML =
        '<h1 class="proj-title">' + p.title + '</h1>'
      + '<p class="proj-intro-desc">' + p.lead + '</p>'
      + '<div class="proj-intro-grid">'
      +   '<div class="proj-intro-main">'
      +     '<p class="proj-intro-context">' + p.context + '</p>'
      +     '<div class="proj-intro-po">' + po + '</div>'
      +   '</div>'
      +   '<aside class="proj-intro-side">' + side + '</aside>'
      + '</div>';
  } else {
    // Classic header: eyebrow · title · lead · timeline meta row
    header.classList.remove('proj-header--intro');
    var metaHTML = p.meta.map(function(m){
      return '<div class="proj-meta-item"><h4>' + m.l + '</h4><p>' + m.v + '</p></div>';
    }).join('');
    header.innerHTML =
        '<h1 class="proj-title">' + p.title + '</h1>'
      + '<span class="proj-eyebrow">' + p.eye + '</span>'
      + '<p class="proj-lead">' + p.lead + '</p>'
      + '<div class="proj-timeline"><span class="proj-timeline-label">Project timeline</span>'
      +   '<div class="proj-meta">' + metaHTML + '</div></div>';
  }
  document.getElementById('ph-body').innerHTML = p.sections.map(function(s, i){
    if (s.layout === 'process') {
      // Two-column: narrative (left) + numbered process steps (right).
      var steps = (s.steps || []).map(function(st){
        return '<div class="proj-step"><span class="proj-step-n">' + st.n + '</span>'
          + '<div><h4 class="proj-step-title"><span class="proj-step-label">' + st.label + '</span> ' + st.title + '</h4>'
          + '<div class="proj-step-desc">' + st.desc + '</div></div></div>';
      }).join('');
      return '<div class="proj-section proj-section--process">'
        + '<div class="proj-process-left">'
        +   (s.title ? '<h2 class="proj-section-title">' + s.title + '</h2>' : '')
        +   '<div class="proj-section-desc">' + s.desc + '</div>'
        + '</div>'
        + '<div class="proj-process-right">' + steps + '</div>'
        + '</div>';
    }
    if (s.layout === 'full') {
      // Full-width contained media (wide diagrams / flows) with optional heading + prose above.
      var fVid = s.vid ? getVid(s.vid) : null;
      var fImg = s.img ? getImg(s.img) : null;
      var fMedia = fVid ? '<video src="' + fVid + '" autoplay loop muted playsinline></video>'
        : fImg ? '<img src="' + fImg + '" alt="' + (s.title || '') + '"/>' : '';
      return '<div class="proj-section proj-section--full">'
        + (s.title ? '<h2 class="proj-section-title">' + s.title + '</h2>' : '')
        + (s.desc ? '<div class="proj-section-desc">' + s.desc + '</div>' : '')
        + '<div class="proj-full-media' + (s.crop ? ' proj-full-media--crop' : '') + '">' + fMedia + '</div>'
        + '</div>';
    }
    if (s.layout === 'cols') {
      // Two-column text: optional heading on top, left/right prose columns below (no image).
      var colsCls = 'proj-section proj-section--cols' + (s.size === 'lg' ? ' proj-section--cols-lg' : '');
      return '<div class="' + colsCls + '">'
        + (s.title ? '<h2 class="proj-section-title">' + s.title + '</h2>' : '')
        + (s.desc ? '<div class="proj-section-desc proj-cols-intro">' + s.desc + '</div>' : '')
        + '<div class="proj-cols-grid">'
        +   '<div class="proj-section-desc">' + (s.left || '') + '</div>'
        +   '<div class="proj-section-desc">' + (s.right || '') + '</div>'
        + '</div></div>';
    }
    if (s.layout === 'text-only') {
      var subHTML2 = s.sub ? '<span class="proj-section-sub">' + s.sub + '</span>' : '';
      return '<div class="proj-section proj-section--text-only' + (s.wide ? ' proj-section--wide' : '') + '"><div>'
        + (s.title ? '<h2 class="proj-section-title">' + s.title + '</h2>' : '')
        + subHTML2
        + '<div class="proj-section-desc">' + s.desc + '</div>'
        + '</div></div>';
    }
    var sVid = s.vid ? getVid(s.vid) : null;
    var imgSrc = s.img ? getImg(s.img) : null;
    var pdfSrc = s.pdf ? getPdf(s.pdf) : null;
    var imgHTML;
    if (sVid) {
      imgHTML = '<video src="' + sVid + '" autoplay loop muted playsinline></video>';
    } else if (pdfSrc) {
      imgHTML = '<iframe src="' + pdfSrc + '" class="proj-section-pdf" title="' + (s.title || '') + '"></iframe>';
    } else if (imgSrc) {
      var imgStyle = s.style === 'phone' ? 'border-radius:0;width:100%;height:100%'
        : s.style === 'contain' ? 'border-radius:0;width:100%;height:auto'
        : 'border-radius:0;width:100%;height:100%;object-fit:cover';
      imgHTML = '<img src="' + imgSrc + '" alt="' + (s.title || '') + '" style="' + imgStyle + '"/>';
    } else {
      imgHTML = '<div class="proj-section-img-fill">' + (s.title || '') + '</div>';
    }
    var cls = 'proj-section' + (s.flip ? ' rev' : '');
    var subHTML = s.sub ? '<span class="proj-section-sub">' + s.sub + '</span>' : '';
    var imgCls = 'proj-section-img' + (s.style === 'phone' ? ' proj-section-img--phone' : s.style === 'vid' ? ' proj-section-img--vid' : s.style === 'contain' ? ' proj-section-img--contain' : pdfSrc ? ' proj-section-img--pdf' : '');
    return '<div class="' + cls + '">'
      + '<div class="' + imgCls + '">' + imgHTML + '</div>'
      + '<div>'
      + (s.title ? '<h2 class="proj-section-title">' + s.title + '</h2>' : '')
      + subHTML
      + '<div class="proj-section-desc">' + s.desc + '</div>'
      + '</div></div>';
  }).join('');
  renderPage('project');
  return true;
}

/* goProject — render a case study AND push its clean URL (e.g. /work/n1co-assistant). */
function goProject(id, opts) {
  if (!renderProject(id)) return;
  if (!opts || !opts.noPush) {
    var slug = PROJECT_SLUGS[id];
    var path = '/work/' + slug;
    if (slug && location.pathname !== path) {
      history.pushState({ project: id }, '', path);
    }
  }
}

/* routeFromLocation — read the current URL and show the matching view. Used on
   first load and on browser back/forward. Never pushes a new history entry.
   Case studies live under /work/<slug>; top-level pages keep their own path. */
function routeFromLocation() {
  var path = location.pathname.replace(/^\/+|\/+$/g, '');
  if (path === '' || path === 'work') { renderPage('home'); return; }
  if (PAGE_PATHS[path]) { renderPage(path); return; }
  if (path.indexOf('work/') === 0) {
    var projId = SLUG_TO_PROJECT[path.slice(5)];
    if (projId) { renderProject(projId); return; }
  }
  renderPage('home'); // unknown path → fall back to Work
}

window.addEventListener('popstate', routeFromLocation);
routeFromLocation(); // resolve the initial URL on load

document.querySelectorAll('.pcard').forEach(function(c){
  var btn = c.querySelector('.pcard-btn');
  if(btn) btn.onclick = function(){ goProject(c.dataset.proj); };
});

document.getElementById('burger').onclick = function(){ document.getElementById('mob').classList.add('open'); };
function mobClose(){ document.getElementById('mob').classList.remove('open'); }

/* Contact form — no backend: opens the visitor's email app with the message
   ready to send, and says so (it never claims the message was already sent). */
var CONTACT_EMAIL = 'agabriela.landaverde@gmail.com';
document.getElementById('cform').onsubmit = function(e){
  e.preventDefault();
  var val = function(id){ return document.getElementById(id).value.trim(); };
  if (!this.reportValidity()) return;
  var subject = val('fs') || 'Portfolio contact from ' + val('fn');
  var body = val('fm') + '\n\n' + val('fn') + '\n' + val('fe');
  location.href = 'mailto:' + CONTACT_EMAIL
    + '?subject=' + encodeURIComponent(subject)
    + '&body=' + encodeURIComponent(body);
  document.getElementById('cf-ok').style.display = 'block';
};
