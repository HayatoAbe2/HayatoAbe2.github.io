// ===== サイト全体の資料リンク =====
// URL を入れると、ページ上部のナビとプロフィール欄にボタンが表示されます(空欄なら非表示)
const siteLinks=[
{label:"📄 プログラム説明資料",url:""},
{label:"📁 ポートフォリオ",url:""}
];

// ===== 作品データ =====
// gif: ホバー/クリック時に流す動画。.gif のほか .mp4 / .webm も使えます(mp4 の方がかなり軽量)
const games=[
{id:"madan",title:"魔弾ダンダンジョン",category:"就職作品 / 現在制作中",members:"制作人数：1人",period:"",image:"images/魔弾ダンダンジョン.png",gif:"",description:"ローグライク要素を持つアクションシューティング",role:"個人制作",youtube:"",pdf:""},
{id:"mogura",title:"モグラ相撲",category:"2年生 / チーム制作",members:"制作人数：4人",period:"制作期間：10日",image:"images/モグラ相撲.png",gif:"",description:"敵AIと落とし合う、ターン性ひっぱりアクション",role:"",youtube:"https://youtu.be/zrvy-mwzmvk",pdf:""},
{id:"karasu",title:"急降下カラス飛行",category:"2年生 / チーム制作",members:"制作人数：3人",period:"制作期間：1ヶ月",image:"images/急降下カラス飛行.png",gif:"",description:"「急降下」で攻撃する自動移動2Dアクション",role:"",youtube:"https://youtu.be/xlVGWxQMN6c",pdf:""},
{id:"bunbun",title:"ブンブンている",category:"2年生 / チーム制作",members:"制作人数：4人",period:"制作期間：1ヶ月",image:"images/ブンブンている.png",gif:"",description:"尻尾で攻撃する見下ろし視点ボス戦アクション",role:"",youtube:"https://youtu.be/id5O8JI2rwc",pdf:""},
{id:"soutai",title:"相対傘",category:"2年生 / チーム制作",members:"制作人数：3人",period:"制作期間：1ヶ月",image:"images/相対傘.png",gif:"",description:"歌舞伎風のボス戦アクション",role:"",youtube:"https://youtu.be/oC-jBzdE3Kk",pdf:""},
{id:"saiguy",title:"災Guy",category:"3年生 / チーム制作",members:"制作人数：3人",period:"制作期間：4ヶ月",image:"images/災Guy.png",gif:"",description:"ブロック破壊が爽快な落下アクション",role:"",youtube:"https://youtu.be/YpGYRxa5FFo",pdf:""},
{id:"wataru",title:"わたる",category:"3年生 / チーム制作",members:"制作人数：3人",period:"制作期間：10日",image:"images/わたる.png",gif:"",description:"風を操り綿毛をゴールさせる2Dアクション",role:"",youtube:"",pdf:""},
{id:"chameleon",title:"カメレオンブロック",category:"1年生 / チーム制作",members:"チーム制作",period:"",image:"images/カメレオンブロック.png",gif:"",description:"",role:"",youtube:"https://youtu.be/hnraIZnrIc4",pdf:""},
{id:"utsuro",title:"うつろなカタチ",category:"1年生 / チーム制作",members:"チーム制作",period:"",image:"images/うつろなカタチ.png",gif:"",description:"",role:"",youtube:"https://youtu.be/Oe-dwgPQEFk",pdf:""},
{id:"smogrin",title:"スモグリン",category:"1年生 / チーム制作",members:"チーム制作",period:"",image:"images/スモグリン.png",gif:"",description:"",role:"",youtube:"https://youtu.be/EC734TCm67M",pdf:""},
{id:"ishizuna",title:"石絆",category:"1年生 / 個人制作",members:"個人制作",period:"",image:"images/石絆.png",gif:"",description:"",role:"",youtube:"https://youtu.be/qn9yS41fRxM",pdf:""},
{id:"fruitsshooter",title:"FruitsShooter",category:"1年生 / 個人制作",members:"個人制作",period:"",image:"images/FruitsShooter.png",gif:"",description:"",role:"",youtube:"https://youtu.be/CJxDBQTC9u8",pdf:""}
];

const $=id=>document.getElementById(id);
const isVideo=src=>/\.(mp4|webm)(\?|$)/i.test(src);
const canHover=window.matchMedia("(hover:hover)").matches;

// ===== カード生成 =====
function createCard(g,featured=false){
  const c=document.createElement("article");
  c.className=featured?"featured-card":"game-card";
  c.tabIndex=0;
  c.innerHTML=`<div class="thumb-wrap"><img class="game-thumb" src="${g.image}" alt="${g.title}" loading="lazy"></div><div class="game-card-body"><p class="game-category">${g.category}</p><h3>${g.title}</h3>${featured&&g.description?`<p>${g.description}</p>`:""}</div>`;
  c.onclick=()=>openModal(g);
  c.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openModal(g)}};
  if(g.gif)setupPreview(c,g);
  return c;
}

// ホバー(またはキーボードフォーカス)でGIF/動画を再生
function setupPreview(card,g){
  const wrap=card.querySelector(".thumb-wrap");
  const video=isVideo(g.gif);
  const p=document.createElement(video?"video":"img");
  p.className="game-preview";p.alt="";p.setAttribute("aria-hidden","true");
  if(video){p.muted=true;p.loop=true;p.playsInline=true;p.preload="none"}
  wrap.appendChild(p);
  if(canHover){const b=document.createElement("span");b.className="preview-badge";b.textContent="▶ HOVER";wrap.appendChild(b)}
  const start=()=>{
    if(video){if(!p.src)p.src=g.gif;p.currentTime=0;p.play().catch(()=>{})}
    else{p.src=g.gif} // 毎回セットし直して最初から再生
    card.classList.add("is-previewing");
  };
  const stop=()=>{
    card.classList.remove("is-previewing");
    if(video)p.pause();else p.removeAttribute("src");
  };
  card.addEventListener("mouseenter",start);
  card.addEventListener("mouseleave",stop);
  card.addEventListener("focus",start);
  card.addEventListener("blur",stop);
}

function render(){
  $("featuredWork").appendChild(createCard(games[0],true));
  const groups={secondYearTeam:["mogura","karasu","bunbun","soutai"],thirdYearTeam:["saiguy","wataru"],firstYearTeam:["chameleon","utsuro","smogrin"],firstYearPersonal:["ishizuna","fruitsshooter"]};
  for(const [id,ids] of Object.entries(groups)){ids.forEach(x=>$(id).appendChild(createCard(games.find(g=>g.id===x))))}
}

// ===== 資料リンク =====
function renderSiteLinks(){
  siteLinks.filter(l=>l.url).forEach(l=>{["heroLinks","navLinks"].forEach(box=>addLink($(box),l.label,l.url,""))});
}

function addLink(box,label,url,cls="modal-link"){if(!url)return;const a=document.createElement("a");if(cls)a.className=cls;a.href=url;a.target="_blank";a.rel="noopener noreferrer";a.textContent=label;box.appendChild(a)}

// ===== モーダル(クリック後はGIF/動画を表示) =====
function openModal(g){
  const img=$("modalImage"),vid=$("modalVideo");
  if(g.gif&&isVideo(g.gif)){
    img.hidden=true;vid.hidden=false;vid.src=g.gif;vid.currentTime=0;vid.play().catch(()=>{});
  }else{
    vid.hidden=true;vid.pause();vid.removeAttribute("src");
    img.hidden=false;img.src=g.gif||g.image;img.alt=g.title;
  }
  $("modalCategory").textContent=g.category;$("modalTitle").textContent=g.title;$("modalMembers").textContent=g.members;$("modalPeriod").textContent=g.period;$("modalDescription").textContent=g.description;$("modalRole").textContent=g.role?"担当・制作形態："+g.role:"";
  const box=$("modalLinks");box.innerHTML="";addLink(box,"▶ 紹介動画を見る",g.youtube);addLink(box,"📄 プログラム説明資料を見る",g.pdf);
  $("modal").classList.add("is-open");$("modal").setAttribute("aria-hidden","false");document.body.style.overflow="hidden";$("modalClose").focus();
}
function closeModal(){
  $("modal").classList.remove("is-open");$("modal").setAttribute("aria-hidden","true");document.body.style.overflow="";
  const vid=$("modalVideo");vid.pause();
  $("modalImage").removeAttribute("src"); // 次に開いたときGIFが最初から流れるように
}

// ===== ナビ: 今見ているセクションをハイライト =====
function setupNavHighlight(){
  const links=[...document.querySelectorAll(".nav-list a")];
  const map=new Map(links.map(a=>[a.getAttribute("href").slice(1),a]));
  const io=new IntersectionObserver(entries=>{
    entries.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.classList.remove("is-active"));const a=map.get(e.target.id);if(a){a.classList.add("is-active");const list=a.closest(".nav-list");list.scrollLeft=a.offsetLeft-list.offsetLeft-12}}});
  },{rootMargin:"-40% 0px -55% 0px"});
  map.forEach((_,id)=>{const s=$(id);if(s)io.observe(s)});
}

$("modalClose").onclick=closeModal;$("modalOverlay").onclick=closeModal;document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
render();renderSiteLinks();setupNavHighlight();
