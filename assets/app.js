const byId = id => document.getElementById(id);
const safeUrl = value => { try { const url = new URL(value); return url.protocol === 'https:' ? url.href : '#'; } catch { return '#'; } };
const make = (tag, text, className) => { const el = document.createElement(tag); if (text != null) el.textContent = text; if (className) el.className = className; return el; };
const key = 'path-to-usa-shortlist-v1';
let colleges = [], shortlist = new Set(), persistence = true;
try { const value = JSON.parse(localStorage.getItem(key) || '[]'); if (Array.isArray(value)) shortlist = new Set(value.filter(x => typeof x === 'string')); }
catch { persistence = false; }
function saveShortlist() {
  try { localStorage.setItem(key, JSON.stringify([...shortlist])); }
  catch { persistence = false; }
  byId('storage-status').textContent = persistence ? 'Your shortlist is saved in this browser.' : 'Shortlist is available for this session only. Browser storage is unavailable.';
}
function render() {
  const query = byId('search').value.trim().toLocaleLowerCase();
  const filtered = colleges.filter(c => [c.name,c.city,c.state].some(x => x.toLocaleLowerCase().includes(query)) && (!byId('control').value || c.control === byId('control').value) && (!byId('saved').value || shortlist.has(c.id)));
  const list = byId('college-list'); list.replaceChildren();
  byId('count').textContent = filtered.length + ' of ' + colleges.length + ' universities';
  byId('empty').hidden = filtered.length !== 0;
  filtered.forEach(c => {
    const card = make('article',null,'college'), top = make('div',null,'college-top');
    top.append(make('span',c.control),make('span',c.state)); card.append(top,make('h3',c.name),make('p',c.city + ', ' + c.state));
    const actions = make('div',null,'college-actions'), link = make('a','Official website ↗'), button = make('button',shortlist.has(c.id)?'Saved ✓':'Save','save');
    link.href = safeUrl(c.website); link.target = '_blank'; link.rel = 'noopener noreferrer';
    button.type = 'button'; button.setAttribute('aria-pressed',String(shortlist.has(c.id))); button.setAttribute('aria-label',(shortlist.has(c.id)?'Remove ':'Save ') + c.name + (shortlist.has(c.id)?' from shortlist':' to shortlist'));
    button.addEventListener('click',()=>{ if (shortlist.has(c.id)) shortlist.delete(c.id); else shortlist.add(c.id); saveShortlist(); render(); const next=[...document.querySelectorAll('.save')].find(b=>b.dataset.id===c.id); if(next) next.focus(); });
    button.dataset.id=c.id; actions.append(link,button);card.append(actions);list.append(card);
  });
}
function renderFunding(items) {
  const root=byId('funding-list');
  items.forEach(item=>{ const card=make('article',null,'fund-card'); card.append(make('span',item.level,'eyebrow'),make('h3',item.name),make('p',item.description)); const a=make('a','Visit official resource ↗'); a.href=safeUrl(item.url); a.target='_blank'; a.rel='noopener noreferrer'; card.append(a); root.append(card); });
}
async function load() {
  try {
    const responses=await Promise.all([fetch('data/colleges.json'),fetch('data/scholarships.json')]);
    if (responses.some(r=>!r.ok)) throw new Error('Could not load data files');
    const [schools,awards]=await Promise.all(responses.map(r=>r.json()));
    colleges=schools.colleges; renderFunding(awards.scholarships); saveShortlist(); render();
  } catch(error) { byId('count').textContent='Data unavailable'; byId('college-list').textContent='Could not load the data. If opening locally, start a local server as described in the README.'; console.error(error); }
}
['search','control','saved'].forEach(id=>byId(id).addEventListener(id==='search'?'input':'change',render));
byId('reset').addEventListener('click',()=>{ byId('search').value='';byId('control').value='';byId('saved').value='';render(); });
load();