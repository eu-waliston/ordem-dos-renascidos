(()=>{
const $=id=>document.getElementById(id), KEY="ordem-renascidos";
let cap=0,pos=0,fila=[],log=[],aberta=false;
const ler=()=>{try{return JSON.parse(localStorage.getItem(KEY))}catch{return null}};
const salvar=()=>{try{localStorage.setItem(KEY,JSON.stringify({cap,pos}))}catch{}};
function abrir(c,p=0){
  cap=c;const s=HISTORIA[c];pos=Math.min(p,s.falas.length-1);fila=[];log=[];
  $("jogo").hidden=false;$("log").hidden=true;document.body.style.overflow="hidden";
  $("titulo").textContent=s.titulo;$("fundo").className=s.fundo;Palco.limpar();
  s.falas.slice(0,pos).forEach(x=>{if(!x.escolha){mostrar(x);Palco.completar()}});
  mostrar(s.falas[pos]);$("caixa").focus();
}
function mostrar(f){
  $("escolhas").innerHTML="";aberta=false;
  if(f.escolha){
    aberta=true;
    f.escolha.forEach(([rotulo,falas])=>{
      const b=document.createElement("button");b.textContent=rotulo;
      b.onclick=()=>{fila=[...falas];aberta=false;avancar()};$("escolhas").append(b);
    });
  }else{
    const i=f.indexOf("|"),nome=i<0?"":f.slice(0,i),t=f.slice(i+1);
    $("nome").textContent=nome;Palco.mostrar(nome,t,cap);$("texto").className=nome?"":"narrador";
    log.push((nome?nome+": ":"")+t);
  }
  salvar();
}
function avancar(){
  if(Palco.completar()||aberta)return;
  if(fila.length)return mostrar(fila.shift());
  const s=HISTORIA[cap];
  if(pos<s.falas.length-1)return mostrar(s.falas[++pos]);
  if(cap<HISTORIA.length-1)return abrir(cap+1);
  fechar();
}
function fechar(){Palco.completar();$("jogo").hidden=true;document.body.style.overflow="";menu()}
function menu(){
  const s=ler();$("continuar").hidden=!s;
  $("capitulos").innerHTML="";
  [...HISTORIA.map(c=>c.titulo),"9. A Vigília dos Sete (em breve)"].forEach((t,i)=>{
    const li=document.createElement("li"),b=document.createElement("button");
    b.textContent=t;b.disabled=i>=HISTORIA.length;b.onclick=()=>abrir(i);li.append(b);$("capitulos").append(li);
  });
}
$("novo").onclick=()=>abrir(0);
$("continuar").onclick=()=>{const s=ler();if(s&&HISTORIA[s.cap])abrir(s.cap,s.pos);else abrir(0)};
$("jogo").onclick=e=>{if(!e.target.closest("button,#log"))avancar()};
$("caixa").onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();avancar()}};
$("sair").onclick=fechar;
$("hist").onclick=()=>{const l=$("log");l.hidden=!l.hidden;l.innerText=log.join("\n\n")};
addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("jogo").hidden)fechar()});
menu();
})();
