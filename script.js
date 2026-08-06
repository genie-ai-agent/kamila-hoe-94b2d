(function(){
  const S = window.SITE || {};

  // date in the masthead
  const d = new Date();
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const dateEl = document.getElementById('issue-date');
  if (dateEl) dateEl.textContent = months[d.getMonth()] + ' ' + d.getFullYear();
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = d.getFullYear();

  // wears
  const cards = document.querySelector('.cards');
  if (cards && S.wears) {
    cards.innerHTML = S.wears.map((c,i) => `
      <article class="card tint-${(i%4)+1}">
        <span class="num">${c.num}</span>
        <h4>${c.title}</h4>
        <p>${c.body}</p>
      </article>
    `).join('');
  }

  // itinerary
  const it = document.querySelector('.itinerary');
  if (it && S.itinerary) {
    it.innerHTML = S.itinerary.map(r => `
      <li>
        <span class="when">${r.when}</span>
        <span class="what">${r.what}</span>
        <span class="where">${r.where}</span>
      </li>
    `).join('');
  }

  // work tiles
  const wg = document.querySelector('.work-grid');
  if (wg && S.work) {
    wg.innerHTML = S.work.map(t => `
      <a class="tile" href="${t.href}">
        <span class="tag">${t.tag}</span>
        <div>
          <h4>${t.title}</h4>
          <p>${t.body}</p>
        </div>
        <span class="go">Get in →</span>
      </a>
    `).join('');
  }

  // links
  const ll = document.querySelector('.link-list');
  if (ll && S.links) {
    ll.innerHTML = S.links.map(l => `
      <li><a href="${l.href}">
        <span>${l.label}</span>
        <span class="arrow">${l.arrow} →</span>
      </a></li>
    `).join('');
  }
})();
