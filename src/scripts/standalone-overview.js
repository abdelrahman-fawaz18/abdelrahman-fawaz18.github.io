const block=document.querySelector('.netblock'), wrap=document.querySelector('#network'), dialog=document.querySelector('dialog[aria-labelledby="network-title"]'), toggle=block.querySelector('.grow');
const buttons=block.querySelectorAll('[data-mode]'), captions=block.querySelectorAll('[data-note]');
for(const button of buttons) button.addEventListener('click',()=>{
 block.dataset.layer=button.dataset.mode;
 for(const item of buttons) item.setAttribute('aria-pressed',String(item===button));
 for(const note of captions) note.hidden=note.dataset.note!==button.dataset.mode;
});
function label(text){toggle.setAttribute('aria-label',text);toggle.title=text}
toggle.addEventListener('click',()=>{
 if(dialog.open) {dialog.close();return}
 wrap.style.minHeight=wrap.offsetHeight+"px";dialog.append(block);label('Close expanded diagram');dialog.showModal();toggle.focus({preventScroll:true});
});
dialog.addEventListener('close',()=>{wrap.prepend(block);wrap.style.minHeight="";label('Expand network diagram');toggle.focus({preventScroll:true})});
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
const view=document.querySelector('#detail-view');
const bar=document.querySelector('.jumpbar>div');
const anchors=[...bar.querySelectorAll('a')];
const targets=anchors.map(a=>document.getElementById(a.hash.slice(1)));
let last=0;
function fade(){
bar.classList.toggle("cut",bar.scrollLeft>4);
bar.classList.toggle("end",bar.scrollLeft+bar.clientWidth>=bar.scrollWidth-5)
}
bar.addEventListener('scroll',fade,{passive:true});fade();
window.addEventListener('resize',fade);
function mark(){
 let idx=0;
 for(const [i,el] of targets.entries()) if(el.getBoundingClientRect().top<=108) idx=i;
 if(document.documentElement.scrollHeight-window.innerHeight-scrollY<5) idx=targets.length-1;
 if(idx===last) return;
 anchors[last].removeAttribute('aria-current');
 const a=anchors[idx];last=idx;a.setAttribute('aria-current','location');
 const current=a.getBoundingClientRect(),parent=bar.getBoundingClientRect();
 if(current.right>parent.right-16||current.left<parent.left+16)bar.scrollLeft+=current.left-parent.left-(bar.clientWidth-current.width)/2;fade();
}
window.addEventListener('scroll',mark,{passive:true});window.addEventListener('resize',mark);mark();
function expandHash(){
 const t=document.getElementById(location.hash.slice(1));
 if(t?.matches('details')){t.open=true;t.scrollIntoView({block:'start'})}
}
window.addEventListener('hashchange',expandHash);expandHash();
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');
 if(a && a.hash){const t=document.getElementById(a.hash.slice(1));if(t?.matches('details'))t.open=true}
 const b=e.target.closest('[data-pick]');
 if(!b)return;
 const f=b.closest('.plate');
 for (const el of f.querySelectorAll('[data-pick]'))el.setAttribute('aria-pressed',String(el===b));
 for (const el of f.querySelectorAll('[data-show]'))el.hidden=el.dataset.show!==b.dataset.pick;
});
let fig,slot,trigger;
for (const b of document.querySelectorAll('.enlarge')) b.addEventListener('click',()=>{
 trigger=b;fig=b.closest('figure');slot=document.createElement('div');slot.className='slot';
 slot.style.height=fig.offsetHeight+'px';fig.replaceWith(slot);
 view.setAttribute('aria-label',fig.getAttribute('aria-label'));
 view.append(fig);view.showModal();view.scrollTop=0;
 view.querySelector('button.exit').focus({preventScroll:true});
});
view.addEventListener('close',()=>{slot.replaceWith(fig);trigger.focus({preventScroll:true})});
view.addEventListener('click',e=>{if(e.target===view||e.target.closest('.exit'))view.close()});
