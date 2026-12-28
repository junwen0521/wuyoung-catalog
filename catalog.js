'use strict';
(() => {
 const $=s=>document.querySelector(s);
 const grid=$('#productGrid'),cards=[...grid.querySelectorAll('.product')];
 let category='all';
 function apply(){
  const terms=$('#search').value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const cost=$('#cost').value;
  let count=0;
  for(const card of cards){
   const price=Number(card.dataset.price);
   const visible=(category==='all'||card.dataset.category===category)&&
    (cost==='all'||(cost==='free'?price===0:price>0))&&
    terms.every(term=>card.dataset.search.includes(term));
   card.hidden=!visible;if(visible)count++;
  }
  const sort=$('#sort').value;
  const sorted=[...cards].sort((a,b)=>{
   if(sort==='low')return Number(a.dataset.price)-Number(b.dataset.price)||Number(a.dataset.order)-Number(b.dataset.order);
   if(sort==='high')return Number(b.dataset.price)-Number(a.dataset.price)||Number(a.dataset.order)-Number(b.dataset.order);
   if(sort==='name')return a.querySelector('h2').textContent.localeCompare(b.querySelector('h2').textContent,document.documentElement.lang);
   return Number(a.dataset.order)-Number(b.dataset.order);
  });
  grid.append(...sorted);
  $('#count').textContent=window.CATALOG.count.replace('{n}',count).replace('{total}',cards.length);
  $('#empty').hidden=count!==0;
  document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===category)));
 }
 $('#search').addEventListener('input',apply);
 $('#cost').addEventListener('change',apply);
 $('#sort').addEventListener('change',apply);
 document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{category=b.dataset.filter;apply();}));
 function reset(){category='all';$('#search').value='';$('#cost').value='all';$('#sort').value='default';apply();}
 $('#clear').addEventListener('click',reset);
 try{
  const saved=JSON.parse(sessionStorage.getItem('catalog-transfer')||'null');
  sessionStorage.removeItem('catalog-transfer');
  if(saved&&Date.now()-saved.time<60000){
   category=saved.category;$('#search').value=saved.search;$('#cost').value=saved.cost;$('#sort').value=saved.sort;
  }
 }catch(e){}
 document.querySelectorAll('[data-language]').forEach(a=>a.addEventListener('click',()=>{
  try{sessionStorage.setItem('catalog-transfer',JSON.stringify({time:Date.now(),category,search:$('#search').value,cost:$('#cost').value,sort:$('#sort').value}));}catch(e){}
 }));
 apply();document.body.dataset.ready='true';
})();
