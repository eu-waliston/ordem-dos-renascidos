// Personagens e objetos desenhados em SVG. Novo personagem: adicione uma entrada em ELENCO.
window.Palco=(()=>{
const olhos=(c="#1b1410")=>`<circle cx="88" cy="92" r="3" fill="${c}"/><circle cx="112" cy="92" r="3" fill="${c}"/>`;
const rosto=(pele,extra="")=>`<ellipse cx="100" cy="95" rx="32" ry="40" fill="${pele}"/><g class="olhos">${olhos()}</g>${extra}`;
const manto=(c,b)=>`<path d="M62 135Q100 118 138 135L178 420H22Z" fill="${c}"/><path d="M100 140V420" stroke="${b}" stroke-width="3" fill="none"/>`;
const capuz=c=>`<path d="M46 150Q38 35 100 25Q162 35 154 150Q130 125 135 90Q128 55 100 55Q72 55 65 90Q70 125 46 150Z" fill="${c}"/>`;
const sete=(x,y,r,c)=>`<g stroke="${c}" stroke-width="2" fill="none"><circle cx="${x}" cy="${y}" r="${r/3}"/>${[0,1,2,3,4,5,6].map(i=>{const a=i*Math.PI*2/7;return`<path d="M${x+Math.cos(a)*r/3} ${y+Math.sin(a)*r/3}L${x+Math.cos(a)*r} ${y+Math.sin(a)*r}"/>`}).join("")}</g>`;
const ELENCO={
"Soren":{lado:"e"},"Edran":{lado:"d"},
"Estranho":{lado:"d",svg:manto("#232a24","#55634f")+'<ellipse cx="100" cy="95" rx="34" ry="42" fill="#0a0c0b"/><g class="olhos">'+olhos("#d8c27a")+'</g>'+capuz("#2f392f")+'<circle cx="100" cy="240" r="24" fill="#b99b55"/>'+sete(100,240,19,"#3a2c10")},
"Figura sem rosto":{lado:"d",svg:manto("#2b2b3d","#9fc4e8")+'<ellipse cx="100" cy="95" rx="32" ry="42" fill="#cfd8e6"/>'+capuz("#3b3b52")+'<g class="brilho">'+sete(100,230,32,"#9fe0ff")+'</g>'},
"Viajante":{lado:"e",svg:manto("#33302d","#776a58")+rosto("#b98a6a")+capuz("#4a433b")+'<path d="M62 122Q100 145 138 122L140 150Q100 170 60 150Z" fill="#7c2f2f"/>'},
"Curandeira":{lado:"d",svg:manto("#3d4a32","#a9b77a")+rosto("#b9805e",'<path d="M67 95Q60 45 100 50Q142 45 133 95Q122 62 100 62Q78 62 67 95" fill="#ddd8cc"/><path d="M128 85q28 40 8 105" stroke="#ddd8cc" stroke-width="14" fill="none" stroke-linecap="round"/>')+'<path d="M55 140Q100 200 145 140L160 230Q100 260 40 230Z" fill="#6a4a5a"/>'}
};
const O=(d)=>`<svg viewBox="0 0 200 200" aria-hidden="true">${d}</svg>`;
const OBJETOS=[
[/sal negro/i,O([30,55,80,100,122,147,170].map((x,i)=>`<path d="M${x} ${95+i%2*20}l9-11 8 12-9 8Z" fill="#111" stroke="#9fc4e8"/>`).join(""))],
[/porta/i,O('<path d="M40 190V70Q100-10 160 70V190Z" fill="#7a5527" stroke="#d6a95a" stroke-width="5"/><path d="M100 30V190" stroke="#2b1b08" stroke-width="3"/>'+sete(100,110,38,"#f0d08a"))],
[/moeda/i,O('<circle cx="100" cy="100" r="78" fill="#a98b4c" stroke="#e5ce8d" stroke-width="7"/>'+sete(100,100,58,"#33260d"))],
[/sarcófago/i,O('<path d="M60 20h80l25 45-25 120H60L35 65Z" fill="#454d5b" stroke="#9fc4e8" stroke-width="3"/>'+sete(100,80,30,"#9fe0ff"))],
[/manuscrito/i,O('<path d="M20 45l80 15 80-15v110l-80 15-80-15Z" fill="#c9b48a"/><path d="M100 60v110M35 75l50 9M35 100l50 9M35 125l50 9" stroke="#5a4525" stroke-width="3"/>'+sete(140,105,28,"#3a2a10"))],
[/sete linhas|símbolo|pilares|nichos/i,O(sete(100,100,85,"#bfe0ff"))]
];
const $=id=>document.getElementById(id), calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
let timer,final="";
const OFICIAL={"Soren":"soren","Edran":"edran"};
// rostos das fichas: 0 sério, 1 grito (Soren) / pensativo (Edran), 2 cabisbaixo (Soren) / surpreso (Edran), 3 atento (Soren) / cabisbaixo (Edran)
function rosto2(n,t){const s=n==="Soren";
  if(/!/.test(t))return s?1:2;
  if(/não sei|talvez|hesit/i.test(t))return s?2:3;
  if(/\?/.test(t))return s?3:1;
  return 0}
function ator(nome){
  const p=ELENCO[nome]||{lado:nome==="Soren"?"e":"d"},slot=$("ator-"+p.lado);
  if(slot.dataset.nome!==nome){slot.dataset.nome=nome;slot.innerHTML=OFICIAL[nome]?`<img src="img/${OFICIAL[nome]}.webp" alt="${nome}">`:`<svg viewBox="0 0 200 420" role="img" aria-label="${nome}">${p.svg}</svg>`;}
}
function completar(){if(!timer)return false;clearInterval(timer);timer=null;$("texto").textContent=final;return true}
function mostrar(nome,t,cap){
  completar();
  if(ELENCO[nome])ator(nome);
  else if(!nome)[[/Soren|ferreiro/,"Soren"],[/Edran/,"Edran"],[/estranho|desconhecido/i,"Estranho"],[/viajante/i,cap?"Edran":"Viajante"],[/curandeira/i,"Curandeira"]].forEach(([r,n])=>r.test(t)&&ator(n));
  const lado=ELENCO[nome]?.lado;
  $("caixa").className=lado?"balao "+lado:nome?"escrito":"legenda";
  for(const l of "ed")$("ator-"+l).classList.toggle("apagado",!!nome&&l!==lado);
  const obj=OBJETOS.find(([r])=>r.test(t));
  $("objeto").innerHTML=obj?obj[1]:"";
  $("leitor").textContent=(nome?nome+": ":"")+t;
  const r=$("retrato");r.hidden=!OFICIAL[nome];if(OFICIAL[nome])r.src=`img/${OFICIAL[nome]}${rosto2(nome,t)}.jpg`;
  const c=$("caixa");c.style.animation="none";c.offsetWidth;c.style.animation="";
  final=t;
  if(calmo){$("texto").textContent=t;return}
  let n=0;$("texto").textContent="";
  timer=setInterval(()=>{$("texto").textContent=t.slice(0,++n);if(n>=t.length)completar()},18);
}
function limpar(){completar();for(const l of "ed"){const s=$("ator-"+l);s.innerHTML="";delete s.dataset.nome}$("objeto").innerHTML="";
  const j=$("jogo");j.classList.remove("entra");j.offsetWidth;j.classList.add("entra")}
return{mostrar,limpar,completar};
})();
