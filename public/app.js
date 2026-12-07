import { CANDIDATES, chooseVideo } from './decision.js';
const state = { intent: 'surprise', interests: {}, dismissed: [], hesitation: 0, current: null };
const list = document.querySelector('#queueList');
const result = document.querySelector('#pickResult');
function renderList() {
  list.innerHTML = CANDIDATES.map(v => `<div class="queue-row ${state.current?.id === v.id ? 'dim' : ''}" data-id="${v.id}" style="--thumb:${v.color}"><div class="thumb"><span>${v.glyph}</span><span class="play-small">${v.duration}</span></div><div><div class="video-title">${v.title}</div><div class="channel">${v.channel} · ${v.views}</div></div><button class="interest ${state.interests[v.id] ? 'liked' : ''}" title="${state.interests[v.id] ? 'Remove interest' : 'I am interested'}" aria-label="Toggle interest in ${v.title}" data-like="${v.id}">${state.interests[v.id] ? '♥' : '♡'}</button></div>`).join('');
  list.querySelectorAll('.queue-row').forEach(row => row.addEventListener('click', e => { if (!e.target.closest('[data-like]')) { state.interests[row.dataset.id] = (state.interests[row.dataset.id] || 0) + 1; decide(); } }));
  list.querySelectorAll('[data-like]').forEach(btn => btn.addEventListener('click', e => { e.stopPropagation(); const id=btn.dataset.like; state.interests[id] = state.interests[id] ? 0 : 1; decide(); }));
}
function decide() {
  state.current = chooseVideo(state); renderList();
  if (!state.current) { result.innerHTML='<p class="result-title">You explored every pick.</p>'; return; }
  const v=state.current;
  result.innerHTML=`<div class="result-art" style="--thumb:${v.color}"><span class="result-glyph">${v.glyph}</span><span class="result-play">▶</span><span class="result-duration">${v.duration}</span></div><p class="result-title">${v.title}</p><div class="result-channel">${v.channel} · ${v.views}</div>`;
  const reasons={learn:'Picked for your learn something mood.',relax:'A calm pick from your saved queue.',quick:'A short watch, so you can get right into it.',creative:'A cozy, creative pick from your queue.',surprise:'Your next watch, picked from six saved videos.'};
  const extra=state.interests[v.id] ? ' Your interest tap nudged it up.' : '';
  document.querySelector('#whyText').textContent=reasons[state.intent]+extra;
  document.querySelector('#signalText').textContent=state.interests[v.id] ? 'Interest signal picked up' : `${state.intent === 'surprise' ? 'Queue' : 'Mood'} signal picked up`;
}
document.querySelectorAll('[data-intent]').forEach(btn=>btn.addEventListener('click',()=>{state.intent=btn.dataset.intent;state.dismissed=[];document.querySelectorAll('.mood').forEach(x=>x.classList.toggle('active',x===btn));decide()}));
document.querySelector('#anotherBtn').addEventListener('click',()=>{if(state.current){state.dismissed.push(state.current.id);state.hesitation++;decide()}});
document.querySelector('#resetBtn').addEventListener('click',()=>{state.intent='surprise';state.interests={};state.dismissed=[];state.hesitation=0;document.querySelectorAll('.mood').forEach((x,i)=>x.classList.toggle('active',i===0));decide()});
document.querySelector('#playBtn').addEventListener('click',()=>{document.querySelector('#whyText').textContent=`Ready to play “${state.current?.title}”. In this demo, the queue is sample data.`});
renderList();decide();
