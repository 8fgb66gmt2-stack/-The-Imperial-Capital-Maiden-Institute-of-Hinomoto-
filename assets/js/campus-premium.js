(() => {
  "use strict";
  const root=document.documentElement;
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const progress=document.createElement("div");
  progress.className="campus-reading-line";
  progress.setAttribute("aria-hidden","true");
  document.body.append(progress);
  const top=document.createElement("a");
  top.className="campus-backtop";
  top.href="#top";
  top.setAttribute("aria-label","ページの先頭へ戻る");
  top.innerHTML="<span aria-hidden=\"true\">↑</span>";
  document.body.append(top);
  const seasonData=[
    {name:"春の観測",latin:"VER · THE SEASON OF BEGINNING",mark:"❀",message:"新しい問いが、窓辺にひとつ芽吹く。今日も學び舎の頁を、ゆっくりひらいて。"},
    {name:"夏の観測",latin:"AESTAS · THE SEASON OF LIGHT",mark:"✧",message:"光の長い季節。熱を帯びた知性と、静かな読書の時間を。"},
    {name:"秋の観測",latin:"AUTUMNUS · THE SEASON OF INK",mark:"❦",message:"頁をめくる音が、少し深く響く。記録と記憶を辿る季節。"},
    {name:"冬の観測",latin:"HIEMS · THE SEASON OF SILENCE",mark:"✥",message:"凛とした静けさのなかで、言葉はゆっくりと結晶する。"}
  ];
  const month=new Date().getMonth();
  const season=seasonData[month>=2&&month<=4?0:month>=5&&month<=7?1:month>=8&&month<=10?2:3];
  const box=document.createElement("aside");
  box.className="campus-season";
  box.setAttribute("aria-label","季節観測室");
  box.innerHTML='<button class="campus-season-toggle" type="button" aria-expanded="false" aria-controls="campus-season-panel"><span class="campus-season-seal" aria-hidden="true">'+season.mark+'</span><span class="campus-season-copy"><small>SEASONAL OBSERVATORY</small><strong>'+season.name+'</strong></span><span class="campus-season-chevron" aria-hidden="true">⌃</span></button><div class="campus-season-panel" id="campus-season-panel" hidden><p class="season-date">'+season.latin+'</p><p>'+season.message+'</p><div class="campus-season-links"><a href="#life">學院の日々 ↗</a><a href="#campus">校舎を巡る ↗</a></div></div>';
  document.body.append(box);
  const button=box.querySelector("button"),panel=box.querySelector(".campus-season-panel");
  button.addEventListener("click",()=>{const open=button.getAttribute("aria-expanded")==="true";button.setAttribute("aria-expanded",String(!open));panel.hidden=open;});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!panel.hidden){panel.hidden=true;button.setAttribute("aria-expanded","false");button.focus();}});
  let ticking=false;
  function update(){
    const max=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
    const value=Math.min(100,Math.max(0,window.scrollY/max*100));
    root.style.setProperty("--campus-progress",value.toFixed(2));
    top.classList.toggle("is-visible",window.scrollY>420);
    const hero=document.querySelector(".hero-grand .hero-visual");
    if(hero&&!reduced&&window.innerWidth>760)root.style.setProperty("--hero-depth",Math.min(34,window.scrollY*.045).toFixed(1));
    ticking=false;
  }
  window.addEventListener("scroll",()=>{if(!ticking){window.requestAnimationFrame(update);ticking=true;}},{passive:true});
  window.addEventListener("resize",update,{passive:true});
  update();
})();