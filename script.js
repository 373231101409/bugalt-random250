
let allQ=[], quiz=[], i=0, ans={}, app=document.getElementById('app');
fetch('questions.json').then(r=>r.json()).then(d=>{allQ=d; newGame();});

function shuffle(a){return a.sort(()=>Math.random()-0.5)}
function newGame(){quiz=shuffle([...allQ]).slice(0,40); i=0; ans={}; show();}
function restart(){i=0; ans={}; show();}

function show(){
 if(i>=quiz.length){result();return;}
 let q=quiz[i];
 app.innerHTML=`<div class='card'><h3>${i+1}/40</h3><p>${q.question}</p>
 ${q.options.map((o,j)=>`<button onclick='pick(${j})'>${o}</button>`).join('')}
 <button onclick='result()'>Завершить тест</button></div>`;
}
function pick(j){
 let q=quiz[i]; ans[q.id]=j;
 let btns=document.querySelectorAll('button');
 btns.forEach((b,k)=>{
  if(k===q.correct)b.classList.add('green');
  else if(k===j)b.classList.add('red');
 });
 setTimeout(()=>{i++;show();},600);
}
function result(){
 let c=0,w=0;
 quiz.forEach(q=>{
  if(ans[q.id]===undefined)return;
  if(ans[q.id]===q.correct)c++; else w++;
 });
 app.innerHTML=`<div class='card'><h2>Результат</h2>
 <p>Правильных: ${c}</p><p>Неправильных: ${w}</p>
 <p>Без ответа: ${40-c-w}</p>
 <button onclick='restart()'>Начать сначала</button>
 <button onclick='newGame()'>Новая партия</button></div>`;
}
