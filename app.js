const redNumbers = new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]);
let counts = {red:0, black:0, zero:0};
let total = 0;
let history = [];
const $ = id => document.getElementById(id);
function colorOf(n){return n===0?'zero':redNumbers.has(n)?'red':'black'}
function runOne(){
  const n = Math.floor(Math.random()*37);
  const c = colorOf(n);
  total++; counts[c]++; history.unshift({n,c});
  if(history.length>60) history.pop();
  render(n,c);
}
function runBatch(){for(let i=0;i<100;i++){const n=Math.floor(Math.random()*37);const c=colorOf(n);total++;counts[c]++;history.unshift({n,c});}history=history.slice(0,60);render(history[0].n,history[0].c)}
function pct(v){return total?((v/total)*100).toFixed(1):'0.0'}
function render(lastN,lastC){
  $('total').textContent=total.toLocaleString('pt-PT');
  $('red').textContent=counts.red.toLocaleString('pt-PT');
  $('black').textContent=counts.black.toLocaleString('pt-PT');
  $('zero').textContent=counts.zero.toLocaleString('pt-PT');
  for(const c of ['red','black','zero']){$(c+'Pct').textContent=pct(counts[c])+'%';$(c+'Bar').style.width=pct(counts[c])+'%'}
  if(lastN!==undefined){$('lastResult').textContent=lastN;$('lastResult').className='last-result '+(lastC==='zero'?'green':lastC);$('lastLabel').textContent=lastC==='zero'?'Zero':lastC==='red'?'Vermelho':'Preto'}
  $('history').innerHTML=history.length?history.slice(0,30).map(x=>`<span class="chip ${x.c==='zero'?'green':x.c}" aria-label="${x.n}">${x.n}</span>`).join(''):'<span class="muted">O histórico aparecerá aqui.</span>';
}
$('spin').addEventListener('click',runOne);
$('batch').addEventListener('click',runBatch);
$('clear').addEventListener('click',()=>{counts={red:0,black:0,zero:0};total=0;history=[];$('lastResult').textContent='—';$('lastResult').className='last-result';$('lastLabel').textContent='Histórico reiniciado.';render()});
render();