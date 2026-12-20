// Route and component inspection share the same in-page and expanded diagram.
const board = document.querySelector('.ev-board');
const map = board.querySelector('.ev-map');
const routes = [...board.querySelectorAll('[data-route]')];
const stages = [...board.querySelectorAll('[data-stage]')];
const caption = board.querySelector('#ev-detail');
stages.forEach(button => { button.disabled=false; });
function select(buttons, target) {
  buttons.forEach(button => button.setAttribute('aria-pressed',String(button === target)));
}
function inspect(stage) {
  const route = routes.find(b => b.getAttribute('aria-pressed') === 'true');
  select(stages,stage);
  const direction = route.dataset.route;
  map.dataset.direction = direction;
  caption.querySelector('b').textContent = (stage || route).dataset.title;
  caption.querySelector('span').textContent = stage ?
    stage.dataset[direction === 'down' ? 'down' : 'up'] : route.dataset.detail;
}
routes.forEach(button => button.addEventListener('click',()=>{
  select(routes,button);
  inspect(stages.find(b=>b.getAttribute('aria-pressed')==='true'));
}));
stages.forEach(button => button.addEventListener('click',()=>{
  inspect(button.getAttribute('aria-pressed')==='true'?null:button);
  if (matchMedia('(max-width: 800px)').matches) {
    const box = caption.getBoundingClientRect();
    if (box.bottom>innerHeight) caption.scrollIntoView({block:'nearest'});
  }
}));
const modal = document.querySelector('.ev-modal');
const expand = board.querySelector('.ev-expand');
const glyph = expand.querySelector('path');
const original = glyph.getAttribute('d');
let previousY;
expand.addEventListener('click',()=>{
  if (modal.open) return modal.close();
  previousY=window.scrollY;
  modal.append(board);
  expand.setAttribute('aria-label','Close expanded diagram');
  glyph.setAttribute('d','M5 5l14 14M5 19 19 5');
  modal.showModal();
  expand.focus({preventScroll:true});
});
modal.addEventListener('close',()=>{
  modal.before(board);
  window.scrollTo({top:previousY,behavior:"instant"});
  glyph.setAttribute('d',original);
  expand.setAttribute('aria-label','Expand system diagram');
  expand.focus({preventScroll:true});
});
modal.addEventListener('click',event=>{
  if (event.target===modal) modal.close();
});

const choices=[...document.querySelectorAll('.ev-counts button')];
const grant = document.querySelector('.ev-budget');
choices.forEach(choice=>choice.addEventListener('click',()=>{
  select(choices,choice);
  const n=Number(choice.dataset.count);
  const budget=(1500/n).toLocaleString('en-US');
  grant.querySelectorAll('.ev-shares div').forEach((part,i)=>{
    part.hidden=i>=n;
    part.querySelector('b').textContent=budget+' B';
  });
  grant.querySelector('figcaption').textContent='1,500 B ÷ '+n+' active channel'+(n===1?'':'s')+' = '+budget+' B per channel. A channel with less data can send fewer bytes.';
}));
