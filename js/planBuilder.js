"use strict";
/* ================= 선택 항목 데이터 ================= */
const CHOICES = {
  learner: [
    ["read","글 읽기가 어려움","글 대신 그림과 음성으로 안내합니다."],
    ["nonverbal","말로 답하기 어려움","말하기·글쓰기 대신 그림을 눌러 답하게 합니다."],
    ["motor","손 조작이 어려움","정밀한 끌기 없이 큰 버튼 터치만으로 할 수 있게 합니다."],
    ["vision","잘 안 보임(저시력)","글자·그림을 크게, 대비를 뚜렷하게 하고 음성으로도 알려 줍니다."],
    ["hearing","잘 안 들림","모든 소리에 글자·그림 신호를 함께 보여 줍니다."],
    ["attention","집중 시간이 짧음","한 화면에 한 가지 활동만, 정보는 적게 보여 줍니다."],
    ["sensory","소리·빛에 민감함","갑작스러운 큰 소리·깜빡임·흔들림을 쓰지 않습니다."],
    ["predict","변화에 불안해함","화면 배치와 순서를 늘 같게 하고, 다음 할 일을 미리 보여 줍니다."]
  ],
  device: [
    ["board","전자칠판","멀리서도 보이는 큰 글자와 그림"],
    ["tablet","태블릿 PC","손가락으로 누르기 좋은 넉넉한 버튼 간격"],
    ["phone","스마트폰","작은 화면에 맞춘 간결한 배치"],
    ["pc","PC(마우스)","마우스·키보드로도 모든 조작 가능"]
  ],
  ratio: [
    ["landscape","16:9 가로","활동과 보기를 좌우로 배치"],
    ["portrait","9:16 세로","안내·활동·보기를 위아래로 배치"]
  ],
  mood: [
    ["pastel","따뜻한 파스텔","부드러운 파스텔 색과 둥근 모서리의 따뜻한 분위기"],
    ["bright","밝고 선명한","밝고 선명한 원색 포인트의 활기찬 분위기"],
    ["calm","차분한 고대비","장식을 줄이고 배경과 글자 대비가 뚜렷한 차분한 분위기"],
    ["game","게임 세계","지도·캐릭터·별이 있는 모험 게임 분위기(자극적인 효과는 빼고)"]
  ],
  art: [
    ["svg","코드로 그리기","학습 그림은 코드(인라인 SVG)로 선명한 2D 그림을 그립니다. 이모지만으로 사물을 대신하지 않습니다."],
    ["ai","AI 이미지 생성","학습 그림은 AI 이미지 생성으로 만들어 이미지 파일로 넣습니다."],
    ["provided","내가 준비한 파일","제가 첨부하는 그림 파일을 사용합니다. 첨부되지 않은 그림은 새로 그리지 말고 빠진 파일 이름을 알려 주세요."]
  ],
  style: [
    ["photo","실사 사진","실제 사물을 찍은 듯한 사진 화풍"],
    ["fairy","동화 일러스트","부드러운 선과 따뜻한 색의 그림책(동화) 일러스트 화풍"],
    ["3d","3D 캐릭터","둥글고 입체감 있는 3D 캐릭터 화풍"],
    ["picto","그림 상징(픽토그램)","배경 없이 굵은 윤곽선과 단순한 면으로 그린 그림 상징(AAC 픽토그램) 화풍"],
    ["clay","클레이·만들기","찰흙·종이로 만든 듯한 손으로 만든 느낌의 화풍"]
  ],
};
const SINGLE = { mood:true, art:true, style:true };
/* 결과물 형태는 그림 방식으로 정한다: 코드로 그리기 → HTML 1개, 사진·내 그림 → 이미지 포함 폴더 */
const isSingle=()=>state.picks.art[0]==="svg";

const COMMON = [
  { group:"기본 화면 틀", items:[
    ["topbar","상단바","홈·소리 켜기/끄기·전체화면 버튼","모든 화면 위쪽에 같은 상단바를 두고 홈·소리 켜기/끄기·전체화면 버튼을 같은 자리에 배치합니다. 홈 버튼은 화면 1로 돌아가고, 소리 끄기는 음성과 효과음을 모두 끕니다.",true],
    ["progress","진행 표시","지금 몇 번째인지 보여 주기","지금 몇 번째 활동인지(예: 2/5)를 그림 칸이나 점으로 늘 보여 줍니다.",true],
    ["nav","이전·다음 버튼","화면 사이 이동","화면 아래쪽 같은 자리에 큰 이전·다음 버튼을 둡니다. 활동을 마쳐야 다음 버튼이 켜집니다.",true],
    ["restart","다시 시작","처음부터 다시","상단바(또는 축하 화면)의 '다시 시작'을 누르면 점수·별·배치·음성·타이머를 모두 처음 상태로 되돌리고 첫 활동 화면으로 갑니다.",true],
    ["oneview","한 화면에 맞추기","스크롤 없이","모든 화면이 스크롤 없이 한 화면(100dvh)에 겹침·잘림 없이 들어오게 합니다.",true]
  ]},
  { group:"음성·소리", items:[
    ["tts","지시문 읽어 주기","화면이 열리면 자동으로","화면이 열리면 지시문을 한국어 음성(speechSynthesis, ko-KR, 속도 0.9)으로 읽어 줍니다. 브라우저가 막으면 첫 터치 때 읽습니다. 새 음성 전에는 이전 음성을 멈춥니다.",true],
    ["relisten","다시 듣기 버튼","언제든 다시 듣기","지시문을 다시 들을 수 있는 '다시 듣기' 버튼을 늘 같은 자리에 둡니다.",true],
    ["sfx","효과음","정답·완료 소리","정답·완료 때 부드러운 효과음을 Web Audio API로 만들어 냅니다(외부 음원 파일 없이).",true],
    ["caption","자막과 시각 신호","소리 없이도 할 수 있게","모든 음성·효과음에 같은 내용의 글자와 시각 효과를 함께 보여 줘 소리 없이도 활동을 마칠 수 있게 합니다.",false]
  ]},
  { group:"조작", items:[
    ["bigbtn","큰 버튼","60px 이상, 간격 12px","모든 버튼·카드는 60px 이상, 사이 간격은 12px 이상으로 크게 만듭니다.",true],
    ["tap2","끌기 + 터치 두 번","끌기 어려운 학생도 가능","옮기는 활동은 끌어다 놓기와 [카드 터치 → 놓을 곳 터치]를 함께 지원합니다(Pointer Events, touch-action:none).",false],
    ["lock","연타 막기","중복 입력 방지","정답 판정·음성 재생·화면 전환 중에는 입력을 잠시 잠가 연타로 단계를 건너뛰지 않게 합니다.",true],
    ["palm","손바닥 터치 무시","넓은 접촉 무시","손바닥·옷소매처럼 넓게 닿는 터치는 입력으로 처리하지 않습니다.",false]
  ]},
  { group:"도움·피드백", items:[
    ["hint","자동 힌트","5초 무반응·2번 오답 때","5초 동안 반응이 없거나 2번 틀리면 정답을 테두리로 비추는 힌트를 보여 줍니다.",true],
    ["slp","3단계 힌트","음성 → 강조 → 시범","힌트를 3단계로 올립니다: 1단계 짧은 음성 → 2단계 정답 테두리 강조 → 3단계 정답 비추기와 시범 손가락. 다음 문항은 다시 1단계부터 시작합니다.",false],
    ["errorless","틀려도 괜찮게","실패 화면 없음","틀려도 실패 화면·감점·빨간 X 없이 오답만 흐리게 하고 다시 고르게 합니다.",true],
    ["praise","바로 칭찬","음성 + 짧은 효과","정답이면 1초 안에 '잘했어요!' 같은 칭찬 음성과 짧은 효과를 보여 줍니다. 칭찬 문구는 3가지 이상 번갈아 씁니다.",true],
    ["token","별 모으기","토큰판","화면 위쪽에 별 5칸을 두고 활동을 마칠 때마다 하나씩 채웁니다.",false]
  ]},
  { group:"보기 편하게", items:[
    ["contrast","뚜렷한 대비","색만으로 구분 안 함","배경과 글자·그림의 대비를 4.5:1 이상으로 하고, 색만으로 구분하지 않고 모양·글자를 함께 씁니다.",true],
    ["motion","자극 줄이기","깜빡임·흔들림 없음","깜빡임·흔들림·자동 재생 애니메이션과 자극적인 경고음을 쓰지 않고, 기기의 '동작 줄이기' 설정을 따릅니다.",true],
    ["aria","버튼 이름 붙이기","화면 읽기 도구 대응","모든 버튼·카드·그림에 aria-label 이름을 붙입니다.",false]
  ]},
  { group:"교사용", items:[
    ["teacherset","교사 설정 창","문제 수·보기 수 바꾸기","상단바(없으면 오른쪽 위)의 작은 '교사' 버튼으로 여는 교사 설정 창을 둡니다. 학생 화면 흐름에는 넣지 않고, 4장 '화면에 나올 자료'에 적힌 문제 수·보기 수 같은 수량을 기본값으로 보여 주며 교사가 바꿀 수 있게 합니다. 바꾼 값은 브라우저(localStorage)에 저장하고 활동에 바로 반영합니다. '닫기'를 누르면 보던 화면으로 돌아갑니다.",false],
    ["teacherlock","교사 버튼 보호","3초 길게 누르기","교사 설정 버튼은 3초 길게 눌러야 열리게 해 학생이 실수로 열지 않게 합니다.",false],
    ["record","학습 기록","교사만 보는 결과 표","교사 설정 창에 '학습 기록'을 둡니다. 문항마다 날짜·화면·문항·첫 시도 정답 여부·시도 횟수·사용한 가장 높은 힌트 단계를 브라우저(localStorage)에 쌓아 표로 보여 주고, 화면별 첫 시도 정답률을 함께 보여 줍니다. 학생 이름 같은 개인정보는 저장하지 않습니다. 'CSV로 내려받기' 버튼과, 교사 확인 뒤 지우는 '기록 지우기' 버튼을 둡니다. 학생 화면에는 기록을 보여 주지 않습니다.",false],
    ["wake","화면 꺼짐 방지","수업 중 계속 켜짐","수업 중에는 화면이 저절로 꺼지지 않게 합니다(Screen Wake Lock, 지원하지 않으면 그냥 넘어감).",false],
    ["save","진행 기억","새로 고쳐도 이어서","진행 상황을 브라우저(localStorage)에 저장해 새로 고쳐도 이어서 할 수 있게 합니다. 개인정보는 저장하지 않습니다.",false]
  ]}
];





/* 교사 설정 창이 있어야 의미가 있는 기능 */
const NEED={teacherlock:"teacherset",record:"teacherset"};
/* ================= 상태 ================= */
const KEY = "planBuilderDraft.v1";
let uid = 1;
function defaultCommon(){ const o={}; COMMON.forEach(g=>g.items.forEach(i=>o[i[0]]=false)); return o; }   // 처음에는 모두 꺼 둔다
/* 화면마다 교사가 적는 칸 */
const PH={content:"예: 1~5 카드(사과 1개·바나나 2개·포도 3송이·딸기 4개·귤 5개), 카드마다 큰 숫자와 '하나, 둘…' 세는 소리",
  task:"예: 과일 그림을 보고 개수를 센다 → 맞는 숫자 카드를 누른다 → 칭찬 소리를 듣는다",goal:"예: 1~5까지 물건을 셀 수 있다",done:"예: 5문제를 모두 맞히면"};
function newScreen(name=""){ return {id:uid++,name,content:"",task:"",goal:"",done:""}; }
function blankState(){
  return { appName:"", learnerEtc:"", extra:"",
    picks:{ learner:[], device:[], ratio:[], mood:[], art:[], style:[] },   // 처음에는 아무것도 고르지 않는다
    common: defaultCommon(),
    screens: [newScreen("")] };
}
/* 저장본·불러온 파일이 일부만 있거나 옛 형식이어도 안전하게 채운다 */
function normalizeState(raw){
  const s=blankState();
  if(!raw||typeof raw!=="object") return s;
  ["appName","learnerEtc","extra"].forEach(k=>{ if(typeof raw[k]==="string") s[k]=raw[k]; });
  if(raw.picks&&typeof raw.picks==="object"&&Array.isArray(raw.picks.art)&&raw.picks.art[0]==="photo"){ raw.picks.art=["ai"]; raw.picks.style=["photo"]; }
  if(raw.picks&&typeof raw.picks==="object") Object.keys(s.picks).forEach(g=>{
    const ok=CHOICES[g].map(c=>c[0]);
    const v=Array.isArray(raw.picks[g])?raw.picks[g].filter(x=>ok.includes(x)):[];
    if(v.length||g==="learner") s.picks[g]=SINGLE[g]?v.slice(0,1):v;
    if(!s.picks[g].length&&g!=="learner") s.picks[g]=blankState().picks[g];
  });
  if(raw.common&&typeof raw.common==="object") Object.keys(s.common).forEach(k=>{ if(typeof raw.common[k]==="boolean") s.common[k]=raw.common[k]; });
  if(Array.isArray(raw.screens)){
    const used=new Set();
    // 예전 교사용 화면은 공통 기능 '교사 설정 창'으로 바꾼다
    if(raw.screens.some(x=>x&&(x.teacher===true||x.type==="teacher"))) s.common.teacherset=true;
    s.screens=raw.screens.filter(x=>x&&typeof x==="object"&&x.teacher!==true&&x.type!=="teacher").map(x=>{
      const n=newScreen("");
      if(Number.isInteger(x.id)&&x.id>0&&!used.has(x.id)) n.id=x.id; used.add(n.id);
      if(typeof x.name==="string") n.name=x.name;
      if(typeof x.content==="string") n.content=x.content;
      ["task","goal","done"].forEach(k=>{ if(typeof x[k]==="string") n[k]=x[k]; });
      return n;
    });
  }
  return s;
}
let state;
// 처음 열면 늘 빈 상태로 시작한다. 같은 창에서 새로 고침할 때만(sessionStorage) 이어서 보여 준다.
// 계획서를 남기려면 '내 계획서 보관함'에 저장한다.
try { localStorage.removeItem(KEY); } catch(e){}
try { state = normalizeState(JSON.parse(sessionStorage.getItem(KEY))); } catch(e){ state = blankState(); }
function fixUid(){ uid=Math.max(uid,...state.screens.map(s=>s.id+1)); }
fixUid();
function save(){ try{ sessionStorage.setItem(KEY, JSON.stringify(state)); }catch(e){} }

/* ================= 화면 그리기 ================= */
const $ = s => document.querySelector(s);
function el(tag, attrs={}, ...kids){
  const n=document.createElement(tag);
  for(const [k,v] of Object.entries(attrs)){
    if(k==="text") n.textContent=v; else if(k.startsWith("on")) n.addEventListener(k.slice(2),v);
    else if(v!==false && v!=null) n.setAttribute(k, v===true?"":v);
  }
  kids.flat().forEach(c=>c!=null && n.append(c)); return n;
}

function renderChips(){
  document.querySelectorAll(".chips[data-group]").forEach(box=>{
    const g=box.dataset.group; box.replaceChildren();
    const lab=box.previousElementSibling&&box.previousElementSibling.matches("label.f")?box.previousElementSibling:box.parentElement.querySelector("label.f");
    box.setAttribute("role","group"); if(lab) box.setAttribute("aria-label",lab.textContent.trim());
    CHOICES[g].forEach(([id,label,desc])=>{
      const on=state.picks[g].includes(id);
      box.append(el("button",{type:"button",class:"chip","aria-pressed":String(on),title:desc,text:label,onclick:()=>{
        const arr=state.picks[g];
        if(SINGLE[g]) state.picks[g]=[id];
        else if(arr.includes(id)) arr.splice(arr.indexOf(id),1);
        else arr.push(id);
        clearNeed(box); renderChips(); update();
        const again=document.querySelector(`.chips[data-group="${g}"] .chip:nth-child(${CHOICES[g].findIndex(c=>c[0]===id)+1})`); again&&again.focus();
      }}));
    });
  });
}
function renderCommon(){
  const box=$("#commonGroups"); box.replaceChildren();
  if(!state.common.teacherset) Object.keys(NEED).forEach(k=>state.common[k]=false);
  COMMON.forEach(g=>box.append(el("div",{class:"group"}, el("h3",{text:g.group}), ...g.items.map(([id,label,hint])=>{
    const off=NEED[id]&&!state.common[NEED[id]];
    return el("label",{class:"opt"+(off?" off":"")},
    el("input",{type:"checkbox",id:"c-"+id,checked:!!state.common[id],disabled:!!off,onchange:e=>{state.common[id]=e.target.checked; if(id in {teacherset:1}){ renderCommon(); const b=$("#c-"+id); b&&b.focus(); } update();}}),
    el("span",{}, el("b",{text:label}), el("small",{text:off?"'교사 설정 창'을 먼저 켜면 고를 수 있어요":hint})));
  }))));
}
function renderFlow(){
  const f=$("#flow"); f.replaceChildren();
  if(!state.screens.length){ f.append(el("span",{class:"empty",text:"아래에서 화면을 추가하면 흐름이 여기에 보입니다."})); return; }
  flowIdx().forEach((i,k)=>{ if(k) f.append(el("span",{class:"arrow",text:"→"})); f.append(el("span",{class:"node",text:`${i+1}. ${sName(state.screens[i])}`})); });
}
function renderScreens(){
  const box=$("#screens"); box.replaceChildren();
  state.screens.forEach((s,i)=>{
    const move=d=>{ const j=i+d; if(j<0||j>=state.screens.length) return; [state.screens[i],state.screens[j]]=[state.screens[j],state.screens[i]]; renderScreens(); update(); const card=document.querySelectorAll("#screens .screen")[j]; let b=card&&card.querySelector(d<0?"[data-act=up]":"[data-act=down]"); if(b&&b.disabled) b=card.querySelector(d<0?"[data-act=down]":"[data-act=up]"); b&&b.focus(); toast(`화면 ${j+1}번으로 옮겼어요`); };
    const head=el("div",{class:"screen-head"},
      el("span",{class:"no",text:`화면 ${i+1}`}), 
      el("input",{type:"text",value:s.name,placeholder:"화면 이름 (예: 시작 화면, 수 세기 퀴즈)","aria-label":`화면 ${i+1} 이름`,oninput:e=>{s.name=e.target.value;renderFlow();update(false);}}),
      el("span",{class:"tools"},
        el("button",{type:"button",class:"icon","data-act":"up",title:"위로 옮기기","aria-label":`화면 ${i+1} 위로 옮기기`,text:"↑",disabled:i===0,onclick:()=>move(-1)}),
        el("button",{type:"button",class:"icon","data-act":"down",title:"아래로 옮기기","aria-label":`화면 ${i+1} 아래로 옮기기`,text:"↓",disabled:i===state.screens.length-1,onclick:()=>move(1)}),
        el("button",{type:"button",class:"icon",title:"복제","aria-label":`화면 ${i+1} 복제`,text:"⧉",onclick:()=>{const c=JSON.parse(JSON.stringify(s));c.id=uid++;state.screens.splice(i+1,0,c);renderScreens();update();const inp=document.querySelectorAll("#screens .screen")[i+1]?.querySelector(".screen-head input");inp&&inp.focus();toast(`화면 ${i+2}번으로 복제했어요`);}}),
        el("button",{type:"button",class:"icon",title:"삭제","aria-label":`화면 ${i+1} 삭제`,text:"✕",onclick:()=>{
          const del=()=>{ state.screens.splice(i,1); renderScreens(); update(); toast("화면을 지웠어요"); const h=document.querySelector("#picker button"); h&&h.focus(); };
          if([s.content,s.task,s.goal,s.done].some(v=>(v||"").trim())) askConfirm(`'${sName(s)}' 화면에 적은 내용까지 지울까요?`,"화면 지우기",del); else del(); }})));
    const field=(k,label,help,phv)=>{ const id=`f${s.id}-${k}`; const ta=el("textarea",{class:"intent",id,rows:"2",placeholder:phv||"","aria-describedby":id+"-h",oninput:e=>{s[k]=e.target.value;update(false);}}); ta.value=s[k]||"";
      return el("div",{class:"ifield"}, el("label",{class:"f",for:id,text:label}), el("small",{class:"fhelp",id:id+"-h",text:help}), ta); };
    const intentBox=el("div",{}, el("h4",{text:"이 화면의 의도"}));
    intentBox.append(
      field("task","① 학생 행동 순서","학생이 화면을 보고 손·눈·입으로 하는 행동을 순서대로 적어요. 배울 내용이나 버튼 모양은 쓰지 않아요(버튼은 AI가 정해요). 화살표(→) 대신 줄을 바꿔 적어도 돼요.",PH.task),
      field("goal","② 이 화면에서 익히는 것 (선택)","이 화면을 마치면 학생이 알게 되거나 할 수 있게 되는 것 한 가지를 '~할 수 있다'로 적어요. 시작·마치는 화면은 비워도 돼요.",PH.goal),
      field("done","③ 끝났다고 보는 조건 (선택)","몇 문제를 맞히면, 모두 보면처럼 다음 화면으로 넘어가는 조건이에요. 비우면 '학생 행동 순서를 모두 마치면'으로 적혀요.",PH.done));
    const body=el("div",{class:"screen-body"},
      el("div",{}, el("label",{class:"h4",for:`f${s.id}-content`,text:"화면에 나올 자료"}), el("small",{class:"fhelp",id:`f${s.id}-content-h`,text:"화면에 실제로 나올 글자·그림·소리·문항과 개수를 적어요. 학생 행동이나 목표는 ‘이 화면의 의도’ 칸에 적어요."}), el("textarea",{id:`f${s.id}-content`,class:"content",placeholder:PH.content,"aria-describedby":`f${s.id}-content-h`,oninput:e=>{s.content=e.target.value;update(false);}})),
      intentBox);
    body.querySelector("textarea").value=s.content;
    box.append(el("div",{class:"screen"},head,body));
  });
  renderFlow();
}
function renderPicker(){
  const p=$("#picker"); p.replaceChildren(el("button",{type:"button",class:"btn addscr",text:"+ 화면 추가",onclick:()=>{
    const ns=newScreen(""); state.screens.push(ns);
    renderScreens(); update(); toast("새 화면을 추가했어요");
    const k=state.screens.indexOf(ns); const c=document.querySelectorAll("#screens .screen")[k]; const inp=c&&c.querySelector(".screen-head input"); if(inp){ inp.focus(); c.scrollIntoView({block:"center"}); }
  }}));
}
function renderInputs(){
  ["appName","learnerEtc","extra"].forEach(k=>{ $("#"+k).value=state[k]||""; });
}

/* ================= 계획서(md) 만들기 ================= */
const pick=(g)=>CHOICES[g].filter(c=>state.picks[g].includes(c[0]));
function bullets(text, indent="  "){ return text.split(/\n+/).map(t=>t.trim()).filter(Boolean).map(t=>`${indent}- ${t}`).join("\n"); }
/* ---- 계획서가 AI에게 정확히 전달되도록: 적용 범위·완료 조건·이동을 화면 번호로 못 박는다 ---- */
const sName=(s)=>s.name.trim()||"이름 없는 화면";
const sRef=(i)=>`화면 ${i+1}(${sName(state.screens[i])})`;
function idxWhere(fn){ return state.screens.map((s,i)=>fn(s)?i:-1).filter(i=>i>=0); }
// 공통 기능이 실제로 적용될 화면
const COMMON_SCOPE={
  hint:"학생이 답을 고르거나, 순서대로 놓기·색칠하기·세기·따라 하기처럼 직접 해 보는 활동이 있는 화면. 보거나 듣기만 하는 화면은 빼고, 직접 하는 활동은 다음에 할 일(누를 곳)을 비춥니다", slp:"학생이 답을 고르거나, 직접 해 보는 활동이 있는 화면. 직접 하는 활동은 다음에 할 일(누를 곳)을 정답처럼 다룹니다", errorless:"학생이 답을 고르거나 맞히는 활동이 있는 화면",
  praise:"학생이 답을 고르거나 맞히는 활동이 있는 화면", token:"학생이 답을 고르거나 맞히는 활동이 있는 화면",
  tap2:"카드나 그림을 옮기는 활동이 있는 화면"
};
const nums=(arr)=>arr.map(i=>`화면 ${i+1}`).join("·");
// 화면 1에 '익히는 것'이 없으면 시작·안내 화면으로 본다
function isIntro(i){ return i===0&&state.screens.length>1&&!(state.screens[0].goal||"").trim(); }
// 완료 조건이 '~을 누르면'이면 그 버튼이 곧 이동 버튼이다
function isBtnDone(s){ const d=(s.done||"").trim(); return /^[^\d\n]{1,20}[을를]\s*누르면$/.test(d)&&!/(모두|다\s|장|개|번|각|문제)/.test(d); }
// 활동 화면: '익히는 것'을 적은 화면. 하나도 없으면 시작·마지막 화면을 뺀 화면
function activityIdx(){
  const g=idxWhere(s=>(s.goal||"").trim());
  if(g.length) return g;
  const n=state.screens.length; return state.screens.map((s,i)=>i).filter(i=>!(isIntro(i))&&!(i===n-1&&n>1));
}
function firstAct(){ return isIntro(0)?1:0; }
function scopeText(id){
  if(id==="nav"){ const n=state.screens.length; const a=idxWhere(s=>!isBtnDone(s)).filter(i=>i<n-1); return a.length?` (적용: ${nums(a)})`:""; }
  if(id==="progress"){ const a=activityIdx(); return a.length?` (적용: 활동 화면 ${a.length}개 — ${nums(a)}. 표시는 1/${a.length}부터)`:""; }
  const f=COMMON_SCOPE[id]; return f?` (적용: ${f})`:""; }
// 기능 설명을 이 계획서에 맞게 구체화한다
function commonText(id,t){
  const a=activityIdx();
  if(id==="token"&&a.length) t=`화면 위쪽에 별 ${a.length}칸을 두고, 활동 화면(${nums(a)})을 하나 마칠 때마다 별 하나를 채웁니다. 마지막 화면에는 모은 별 ${a.length}개를 보여 줍니다.`;
  if(id==="restart"&&state.screens.length) t=t.replace("첫 활동 화면으로 갑니다",`첫 활동 화면(${sRef(firstAct())})으로 갑니다`);
  if(id==="progress"&&a.length) t=t.replace("(예: 2/5)","");
  if(id==="tts") t+=" 기기에 한국어 음성(ko-KR)이 없거나 읽어 주기가 실패하면 멈추지 말고 글자·그림 안내만으로 진행하며, 화면 구석에 작은 '음성 없음' 표시를 보여 줍니다.";
  if(id==="hint"&&state.common.slp) t+=" 힌트의 단계와 모양은 아래 '3단계 힌트'를 따릅니다.";
  if(id==="tap2"&&state.picks.learner.includes("motor")) t+=" (2장 '손 조작이 어려움' 규칙과 같은 뜻입니다.)";
  return t;
}
function flowIdx(){ return state.screens.map((s,i)=>i); }
function nextOf(i){ const f=flowIdx(); const k=f.indexOf(i); return k>=0&&k<f.length-1?f[k+1]:-1; }
function doneRule(s,i){
  const GO=state.common.nav?"'다음' 버튼이 켜집니다":"1초 뒤 자동으로 다음 화면으로 갑니다";
  const dn=(s.done||"").trim();
  if(nextOf(i)<0&&!dn) return "마지막 화면입니다.";
  if(isBtnDone(s)) return nextOf(i)>=0?`${dn.replace(/\s*\n\s*/g," / ")} 이 화면을 마친 것으로 봅니다. 그 버튼을 누르면 바로 다음 화면이 열리므로, 이 화면에는 따로 '다음' 버튼을 두지 않습니다.`:`${dn.replace(/\s*\n\s*/g," / ")} 이 화면을 마친 것으로 봅니다.`;
  if(dn) return `${dn.replace(/\s*\n\s*/g," / ").replace(/[.。]$/,"")} 이 화면을 마친 것으로 봅니다. 그때 ${GO}.`;
  return `'학생 행동 순서'를 모두 마치면 ${GO}. 정답을 고르는 활동이면 모두 맞혔을 때 마친 것으로 봅니다.`;
}
function moveText(i){
  const s=state.screens[i], f=flowIdx();
  const n=nextOf(i);
  if(n>=0) return `완료하면 ${sRef(n)}`;
  const again=`${sRef(firstAct())}${isIntro(0)?" (화면 1은 시작 화면이므로 첫 활동 화면으로)":""}`;
  return `마지막 화면입니다. 이동 버튼: '다시 하기' → ${again}, '처음으로' → ${sRef(f[0]??0)}. 다시 시작할 때 점수·별·배치·음성을 모두 처음 상태로 되돌립니다.`;
}
// 학생 특성에서 반드시 따라야 할 규칙 (화면별 기능보다 우선)
const LEARNER_RULES={
  read:"화면이 열리면 지시문을 소리로 읽어 줍니다. 모든 버튼과 카드에는 글자와 함께 그림(아이콘)을 둡니다. 낱말·그림 카드는 누르면 그 이름을 읽어 주고, 정답을 고르는 카드는 고른 뒤 그 이름과 칭찬을 읽어 줍니다(고르기 전에 정답을 읽어 주지 않음). 이동 버튼(이전·다음·홈)은 그림과 글자만 두고 따로 읽지 않습니다. 글만으로 된 지시는 없게 합니다.",
  nonverbal:"말하기·글자 입력을 요구하는 활동은 만들지 않습니다. 모든 답은 그림을 눌러서 합니다.",
  motor:"옮기는 활동은 모두 [카드 터치 → 놓을 곳 터치] 방식도 함께 지원하고, 시간 제한을 두지 않습니다. 누르는 대상은 80px 이상으로 합니다.",
  vision:"핵심 글자는 32px 이상, 대비는 7:1 이상으로 하고, 화면의 글과 선택 결과를 모두 음성으로도 알려 줍니다.",
  hearing:"모든 음성·효과음과 같은 내용을 같은 자리에 글자와 그림으로도 보여 줍니다. 소리 없이도 모든 활동을 마칠 수 있어야 합니다.",
  attention:"한 화면에는 한 가지 활동만 두고, 보기는 3개 이하로 합니다.",
  sensory:"갑작스러운 큰 소리·깜빡임·흔들림을 쓰지 않고, 효과음은 작고 부드럽게 합니다.",
  predict:"모든 화면의 배치(상단바·활동 영역·버튼 자리)를 같게 하고, 화면이 바뀌기 전에 다음 할 일을 그림으로 미리 보여 줍니다."
};
function buildMd(){
  const name=state.appName.trim()||"(앱 이름)";
  const scr=state.screens, flow=flowIdx(), teach=state.common.teacherset;
  const dv=pick("device"), rt=pick("ratio"), art=pick("art")[0], mood=pick("mood")[0], style=pick("style")[0];
  const single=isSingle();
  const L=[];
  L.push(`# 제작 계획서: ${name}`,"");
  L.push("> AI 코딩 도구에게: 이 문서는 특수교육 대상 학생이 쓸 교육용 웹앱의 제작 계획서입니다. 끝까지 읽은 뒤 0장의 작업 규칙에 따라, 적힌 화면과 기능을 하나도 빠짐없이 구현해 주세요.","");

  L.push("## 0. 작업 규칙 (가장 먼저 지킬 것)");
  L.push("- 4장의 모든 화면과 각 화면의 '의도', '화면에 나올 자료', '완료 조건', '이동'을 빠짐없이 구현합니다. '추후 구현', '// 생략', 빈 함수, 가짜 버튼을 남기지 않습니다.");
  L.push("- '화면에 나올 자료'에 적힌 낱말·수량·문항 수·순서는 바꾸거나 줄이지 말고 그대로 씁니다.");
  L.push("- 계획서에 없는 화면·기능은 더하지 않습니다. 꼭 필요해 보이면 완성 뒤에 제안만 합니다.");
  L.push(`- 화면마다 최상위 요소의 id를 계획서 번호대로 \`screen-1\` ~ \`screen-${scr.length||1}\`로 붙이고, 낱말·문항·정답 같은 내용 데이터는 코드 위쪽의 데이터 객체 한 곳에 모읍니다.`);
  L.push("- 규칙이 서로 부딪히면 이 순서로 따릅니다: ① 2장 학생 특성 규칙 → ② 4장 화면의 '화면에 나올 자료' → ③ 4장 화면의 '의도'와 '완료 조건' → ④ 3장 공통 기능 → ⑤ 5장 디자인. 단, 결과물 형태(파일 하나/폴더)는 6장을 따릅니다.");
  if(teach) L.push("- 교사 설정 창에서 바꿀 수 있는 값은, '화면에 나올 자료'에 적힌 수량을 기본값으로 쓰고 교사가 바꾸면 그 값을 따릅니다.");
  L.push("- 4장의 '이 화면의 의도'는 화면을 만드는 목적입니다. 버튼·동작·피드백 같은 구현 방식은 이 의도를 학생이 가장 쉽게 이루도록 AI가 설계하되, 2장 학생 특성 규칙과 3장 공통 기능은 반드시 지킵니다.");
  L.push("- 계획서만으로 정하기 어려운 부분은 학생에게 더 쉬운 쪽으로 정하고, 완성 뒤 '가정한 점'으로 알려 줍니다.","");

  L.push("## 1. 만들 앱");
  L.push(`- 앱 이름: ${name}`);
  L.push(`- 학생 화면 흐름 (${flow.length}개): ${flow.map(i=>`${i+1}. ${sName(scr[i])}`).join(" → ")||"(화면을 추가하세요)"}`);
  if(teach) L.push("- 화면 흐름 밖: 교사 설정 창 (3장 '교사 설정 창' 참고, 교사 버튼으로만 엽니다)");
  L.push(`- 전체 화면 수: ${scr.length}개`,"");

  L.push("## 2. 사용 학생과 환경");
  const lr=pick("learner");
  if(lr.length||state.learnerEtc.trim()){
    L.push("- 학생 특성과 반드시 지킬 규칙 (모든 화면에 적용, 다른 규칙보다 우선):");
    lr.forEach(c=>L.push(`  - ${c[1]}: ${LEARNER_RULES[c[0]]}`));
    if(state.learnerEtc.trim()) L.push(`  - 그 밖에: ${state.learnerEtc.trim()}`);
    L.push("  - 장애명만으로 능력을 단정하지 말고 위 특성을 기준으로 난이도와 도움을 정합니다.");
  }
  L.push(`- 기기: ${dv.map(c=>`${c[1]}(${c[2]})`).join(", ")||"(아직 고르지 않음)"}`);
  L.push(`- 화면 비율: ${rt.map(c=>`${c[1]}(${c[2]})`).join(", ")||"(아직 고르지 않음)"}`);
  if(dv.length*rt.length>1) L.push("- 하나의 반응형 웹앱에서 위의 모든 기기·비율 조합을 지원합니다."+(rt.length>1?" 가로·세로 배치는 화면 방향에 따라 CSS 미디어쿼리로 자동 전환합니다(전환 버튼 없음).":""));
  if(state.picks.device.includes("pc")) L.push("- 마우스와 키보드(Tab·Enter·Space)로도 모든 조작을 할 수 있어야 합니다.");
  L.push("");

  L.push("## 3. 공통 기능 (반드시 지킬 것)","괄호 안에 적용 화면이 없는 항목은 모든 화면에 적용합니다.");
  COMMON.forEach(g=>{
    const on=g.items.filter(i=>state.common[i[0]]);
    if(!on.length) return;
    L.push("",`### ${g.group}`);
    on.forEach(i=>L.push(`- **${i[1]}**: ${commonText(i[0],i[3])}${scopeText(i[0])}`));
  });
  L.push("","### 언제나 지킬 것");
  L.push("- 화면을 바꿀 때 재생 중인 음성·효과음·타이머·애니메이션을 모두 멈춥니다.");
  L.push("- 한 화면은 스크롤 없이 기기 화면 안에 들어오게 하고, 글자·그림이 잘리거나 겹치지 않게 합니다.");
  if(!state.common.tts&&!state.common.relisten) L.push("- 음성을 쓰는 곳이 있다면, 기기에 한국어 음성이 없을 때도 글자·그림 안내만으로 활동을 마칠 수 있게 합니다.");

  L.push("","## 4. 화면별 구성");
  if(!scr.length) L.push("(아직 화면이 없습니다.)");
  scr.forEach((s,i)=>{
    L.push("",`### 화면 ${i+1}. ${sName(s)}`);
    const task=(s.task||"").trim(), goal=(s.goal||"").trim();
    if(task||goal){
      L.push("- 이 화면의 의도 (구현 방식은 이 의도를 가장 잘 이루도록 설계):");
      if(task) L.push(`  - 학생 행동 순서: ${task.split(/\n+/).map(t=>t.trim().replace(/^(\d+[.)]|[-*•])\s*/,"")).filter(Boolean).join(" → ")}`);
      if(goal) L.push(`  - 이 화면에서 익히는 것: ${goal.replace(/\s*\n\s*/g," / ")}`);
    }else L.push("- 이 화면의 의도: 교사가 적지 않았습니다. 화면 이름과 '화면에 나올 자료'에 맞게 정하고 '가정한 점'에 적어 주세요.");
    if(s.content.trim()) L.push("- 화면에 나올 자료 (그대로 사용):", bullets(s.content));
    else L.push("- 화면에 나올 자료: 교사가 적지 않았습니다. 화면 이름과 앱 이름에 맞는 쉬운 예시로 채우고, 채운 내용을 완성 뒤 '가정한 점'에 적어 주세요.");
    L.push(`- 완료 조건: ${doneRule(s,i)}`);
    L.push(`- 이동: ${moveText(i)}`);
  });

  L.push("","## 5. 디자인");
  if(mood) L.push(`- 분위기: ${mood[2]}`);
  if(art) L.push(`- 이미지 만드는 방법: ${art[2]}`);
  if(art&&art[0]==="ai"&&style) L.push(`- 화풍: ${style[1]} — ${style[2]}. 모든 이미지는 이 같은 화풍으로 만들고, 화면마다 그림 느낌·색감·캐릭터 생김새가 달라지지 않게 합니다.`);
  else L.push("- 모든 그림은 한 가지 같은 그림체로 맞추고, 화면마다 그림 느낌·색감·캐릭터 생김새가 달라지지 않게 합니다.");
  L.push("- 같은 역할의 버튼·안내는 모든 화면에서 같은 자리, 같은 모양으로 둡니다.");
  if(state.extra.trim()) L.push("- 추가 요청:", bullets(state.extra));
  if(art&&art[0]==="ai"){
    const sty=style?style[2]:"한 가지 같은 화풍";
    L.push("","### 이미지 만들기 목록 (코드를 쓰기 전에 먼저 작성)");
    L.push("- 4장 모든 화면에 필요한 그림을 빠짐없이 모아 아래 표로 먼저 보여 줍니다. 같은 그림은 한 줄만 씁니다.");
    L.push("  | 파일 이름 | 쓰이는 화면 | 그림 설명 | 이미지 생성 프롬프트 |","  |---|---|---|---|");
    L.push("- 파일 이름은 영문 소문자·숫자·하이픈(-)만 써서 images/ 아래 PNG로 합니다(예: apple-3.png).");
    L.push(`- 모든 프롬프트는 같은 화풍 문장으로 시작합니다: "${sty}, 정사각형, 흰 배경, 글자·워터마크 없음, 한 장에 대상 하나". 그 뒤에 그림 설명을 붙입니다.`);
    L.push("- 개수를 세는 그림은 프롬프트에 정확한 개수와 '겹치지 않게 한 줄로'를 적습니다.");
    L.push("- 캐릭터가 나오면 첫 줄을 캐릭터 기준 그림(character-main.png)으로 하고, 다른 프롬프트에는 '기준 그림과 같은 얼굴·옷·색'을 붙입니다.");
    L.push("- 그림을 직접 만들 수 없는 도구라면 이 표를 완성 뒤 답변에 다시 보여 줘, 교사가 다른 이미지 도구로 만들어 images/에 넣을 수 있게 합니다. 파일을 넣기만 하면 코드 수정 없이 그림이 나타나야 합니다.");
    L.push("- 그림 파일이 없는 동안의 빈 자리 카드에는 '그림 준비 중'과 파일 이름만 보여 줍니다. 정답 고르기 보기 카드에는 그림 설명을 쓰지 않아, 빈 카드의 글이 정답을 알려 주지 않게 합니다.");
  }else if(art&&art[0]==="provided"){
    L.push("","### 준비할 그림 파일 목록 (코드를 쓰기 전에 먼저 작성)");
    L.push("- 4장 모든 화면에 필요한 그림을 표로 먼저 보여 줍니다: | 파일 이름 | 쓰이는 화면 | 그림 설명 | 첨부 여부 |. 첨부된 파일은 그 이름을, 없는 파일은 '필요함'으로 적습니다.");
  }

  L.push("","## 6. 결과물 형태와 꼭 지킬 것");
  if(single){
    L.push("- 결과물: index.html 파일 하나. 모든 HTML·CSS·JS와 그림을 이 파일 안에 넣습니다. React·빌드 도구·외부 CDN 없이 더블클릭으로 바로 열려야 합니다.");
    L.push("- 처음부터 끝까지(<!DOCTYPE html> ~ </html>) 생략 없이 전체 코드를 한 번에 출력합니다.");
    if(art&&art[0]==="provided") L.push("- 첨부한 그림은 base64(data URI)로 index.html 안에 넣습니다. 첨부되지 않은 그림은 그 자리에 '그림 준비 중' 카드를 두고, 빠진 파일 이름을 알려 줍니다.");
  }else{
    L.push("- 결과물: learning-app/ 폴더 (index.html, style.css, app.js, images/). 순수 HTML·CSS·바닐라 JS로 만들고 빌드 도구·서버 없이 index.html 더블클릭으로 열려야 합니다.");
    L.push("- file://에서 동작하도록 `<script src=\"./app.js\" defer>`만 쓰고, type=\"module\"·import/export·fetch()로 로컬 파일 읽기는 쓰지 않습니다.");
    if(art&&art[0]==="provided") L.push("- 제가 첨부한 그림 파일은 images/에 넣고, 파일 이름은 영문 소문자로 바꿔 ./images/파일이름 상대경로로 연결합니다. 어떤 파일을 어느 화면에 썼는지 완성 뒤 표로 알려 줍니다.");
    else L.push("- 그림은 images/에 영문 소문자 PNG 파일로 저장하고 ./images/파일이름.png 상대경로로 연결합니다. 같은 그림은 한 장만 만들어 여러 곳에 재사용합니다.");
    if(art&&art[0]==="provided") L.push("- 첨부되지 않은 그림은 새로 그리지 말고 그 자리에 '그림 준비 중' 카드를 두며, 필요한 파일 이름과 그림 설명 목록을 알려 줍니다.");
    else L.push("- 이미지를 만들 수 없는 도구라면 가짜 그림을 넣지 말고, 빈 자리 안내 카드와 함께 필요한 PNG 파일 이름과 그림 설명 목록을 알려 줍니다. 빈 자리 카드의 글이 정답을 알려 주지 않게 합니다.");
  }
  L.push("- 학생 화면의 모든 글자·버튼·안내는 쉬운 한국어로 씁니다. 영어 버튼과 브라우저 alert/confirm 팝업은 쓰지 않습니다.");
  L.push("- 외부 CDN·웹폰트·원격 이미지·외부 음원을 쓰지 않고 인터넷 없이(file://) 완전히 동작하게 합니다. 효과음은 Web Audio API로 만듭니다.");
  L.push("- 개인정보를 입력받거나 밖으로 보내지 않습니다.");
  L.push("- 그림·글자·음성·정답의 뜻이 서로 맞아야 합니다.");

  L.push("","## 7. 완성 확인표 (AI가 직접 점검하고 답변 끝에 그대로 옮겨 ✅/❌ 표시)");
  scr.forEach((s,i)=>{
    const fs=(s.task||"").trim()?["의도대로 동작"]:[];
    L.push(`- [ ] 화면 ${i+1}. ${sName(s)} — ${fs.length?fs.join(" · ")+" · ":""}완료 조건 · 이동`);
  });
  const commonOn=COMMON.flatMap(g=>g.items.filter(i=>state.common[i[0]]).map(i=>i[1]));
  if(commonOn.length) L.push(`- [ ] 공통 기능 ${commonOn.length}개: ${commonOn.join(" · ")}`);
  if(lr.length) L.push(`- [ ] 학생 특성 규칙 ${lr.length}개: ${lr.map(c=>c[1]).join(" · ")}`);
  L.push(`- [ ] ${dv.map(c=>c[1]).join("·")||"(기기)"} / ${rt.map(c=>c[1]).join("·")||"(화면 비율)"}에서 잘림·겹침·스크롤 없음`);
  if(art&&(art[0]==="ai"||art[0]==="provided")) L.push("- [ ] 그림 목록의 모든 파일이 연결되었거나, 빠진 그림은 빈 자리 안내 카드로 표시됨");
  L.push("- [ ] 그림·글자·음성·정답이 서로 맞음");
  L.push("- [ ] 외부 연결 없이 index.html을 바로 열어 실행됨, 영어 버튼·팝업 없음");
  L.push("","❌가 있으면 고친 뒤 다시 점검합니다. 마지막에 실행 방법(3줄 이내)과 '가정한 점', 확인하지 못한 점만 짧게 알려 주세요.");
  return L.join("\n");
}
function fileName(){ const n=(state.appName.trim()||"교육용앱").replace(/[\\/:*?"<>|]/g,"").slice(0,40); return `${n}_제작계획서.md`; }
function askLine(){ return `첨부한 「${fileName()}」 계획서를 끝까지 읽고, 계획서대로 교육용 웹앱을 완성해 주세요. 0장의 작업 규칙을 지키고, 7장 완성 확인표를 직접 점검해 답변 끝에 ✅/❌로 표시해 주세요.`; }

let mdCache="";
function update(full=true){
  state.appName=$("#appName").value;
  state.learnerEtc=$("#learnerEtc").value; state.extra=$("#extra").value;
  mdCache=buildMd();
  const pv=$("#pvBody"); pv.replaceChildren();
  mdCache.split("\n").forEach(line=>{
    const cls=line.startsWith("### ")?"h3":line.startsWith("## ")?"h2":line.startsWith("# ")?"h1":null;
    pv.append(cls?el("span",{class:cls,text:line}):document.createTextNode(line), "\n");
  });
  $("#pvFile").textContent=fileName();
  updateRevision();
  $("#askLine").textContent=askLine();
  $("#artHint").textContent=!state.picks.art.length?"→ 이미지 만드는 방법을 고르면 결과물 형태(HTML 파일 1개 / 이미지 포함 폴더)가 정해져요":isSingle()?"→ 결과물: HTML 파일 1개 (그림을 코드로 그려 파일 하나에 모두 넣어요)":state.picks.art[0]==="ai"?"→ 결과물: 이미지 포함 폴더. 계획서에 '이미지 만들기 목록'(그림마다 파일 이름·이미지 생성 프롬프트)이 들어가요. 코딩 AI가 그림을 직접 못 만들면, 이 목록으로 그림을 만들어 images 폴더에 넣어야 완성돼요":"→ 결과물: 이미지 포함 폴더. 계획서에 '준비할 그림 파일 목록'이 함께 들어가요";
  $("#styleBox").hidden=state.picks.art[0]!=="ai";
  const m=pick("mood")[0], st=pick("style")[0];
  $("#moodDesc").textContent=m?"→ "+m[2]:""; $("#moodDesc").hidden=!m;
  $("#styleDesc").textContent=st?"→ "+st[2]:""; $("#styleDesc").hidden=!st;
  save();
}

/* ================= 동작 ================= */
/* 파일 내려받기: index.html을 더블클릭(file://)으로 열어도 파일 이름이 유지되도록 data: 주소를 쓴다 */
/* Chrome·Edge는 저장 창(폴더·이름 선택)을 먼저 쓰고, 안 되면 바로 내려받는다. 성공하면 true */
async function saveFile(text,name,type){
  if(window.showSaveFilePicker){
    try{
      const ext=name.slice(name.lastIndexOf("."));
      const h=await window.showSaveFilePicker({suggestedName:name,types:[{description:ext===".md"?"마크다운 계획서":"JSON 파일",accept:{[type]:[ext]}}]});
      const w=await h.createWritable(); await w.write(text); await w.close(); return true;
    }catch(e){ if(e&&e.name==="AbortError") return false; }
  }
  const a=el("a",{href:`data:${type};charset=utf-8,`+encodeURIComponent(text),download:name});
  document.body.append(a); a.click(); setTimeout(()=>a.remove(),500); return true;
}
function toast(msg){ const t=$("#toast"); t.textContent=msg; t.classList.add("show"); clearTimeout(toast.t); toast.t=setTimeout(()=>t.classList.remove("show"),1600); }
async function copy(text,msg){ try{ await navigator.clipboard.writeText(text); }catch(e){ const ta=el("textarea"); ta.value=text; document.body.append(ta); ta.select(); document.execCommand("copy"); ta.remove(); } toast(msg); }
$("#btnAsk").addEventListener("click",()=>copy(askLine(),"요청 한 줄을 복사했어요"));
/* ===== 꼭 고르거나 적어야 하는 칸 확인 ===== */
function clearNeed(node){
  if(!node||!node.classList.contains("need")) return;
  node.classList.remove("need"); node.removeAttribute("aria-invalid");
  const m=node.nextElementSibling; if(m&&m.classList.contains("need-msg")){
    const d=(node.getAttribute("aria-describedby")||"").split(" ").filter(x=>x&&x!==m.id).join(" ");
    d?node.setAttribute("aria-describedby",d):node.removeAttribute("aria-describedby"); m.remove(); }
}
function markNeed(node,msg){
  if(!node) return; clearNeed(node);
  node.classList.add("need"); node.setAttribute("aria-invalid","true");
  const mid="need-"+(++markNeed.n); node.after(el("p",{class:"need-msg",id:mid,text:"⚠ "+msg}));
  node.setAttribute("aria-describedby",((node.getAttribute("aria-describedby")||"")+" "+mid).trim());
  if(!node.matches("input,textarea")&&!node.dataset.needBound){ node.dataset.needBound="1"; node.addEventListener("change",()=>clearNeed(node)); }
  if(node.matches("input,textarea")&&!node.dataset.needBound){
    node.dataset.needBound="1";
    ["input","pointerdown"].forEach(ev=>node.addEventListener(ev,()=>clearNeed(node)));
  }
}
markNeed.n=0;
function findMissing(){
  const miss=[];
  if(!state.appName.trim()) miss.push([$("#appName"),"앱 이름을 적어 주세요."]);
  [["device","사용할 기기를 하나 이상 골라 주세요."],["ratio","화면 비율을 하나 이상 골라 주세요."],["mood","색 분위기를 골라 주세요."],["art","이미지 만드는 방법을 골라 주세요."]]
    .forEach(([g,msg])=>{ if(!state.picks[g].length) miss.push([document.querySelector(`.chips[data-group="${g}"]`),msg]); });
  if(state.picks.art[0]==="ai"&&!state.picks.style.length) miss.push([document.querySelector('.chips[data-group="style"]'),"화풍을 골라 주세요."]);
  if(!state.screens.length) miss.push([$("#picker button"),"화면을 하나 이상 추가해 주세요."]);
  const cards=document.querySelectorAll("#screens .screen");
  state.screens.forEach((s,i)=>{
    const c=cards[i]; if(!c) return;
    if(!s.name.trim()) miss.push([c.querySelector(".screen-head input"),`화면 ${i+1}의 이름을 적어 주세요.`]);
    if(!s.content.trim()) miss.push([c.querySelector(`#f${s.id}-content`),"화면에 나올 자료를 적어 주세요."]);
    if(!s.task.trim()) miss.push([c.querySelector(`#f${s.id}-task`),"학생 행동 순서를 적어 주세요."]);
  });
  return miss.filter(m=>m[0]);
}
function checkRequired(){
  document.querySelectorAll(".need").forEach(clearNeed);
  const miss=findMissing();
  if(!miss.length) return true;
  miss.forEach(([node,msg])=>markNeed(node,msg));
  if(document.body.classList.contains("pv-open")) closeBtn.click();      // 휴대폰: 계획서 보기를 닫고 칸으로 간다
  const first=miss[0][0];
  first.scrollIntoView({behavior:"smooth",block:"center"});
  const f=first.matches("input,textarea,button")?first:first.querySelector("button");
  f&&f.focus({preventScroll:true});
  toast(`꼭 채워야 할 칸이 ${miss.length}곳 있어요`);
  return false;
}
/* ===== 충돌 미리 알림: 고른 학생 특성·기능과 적은 내용이 부딪히는 곳 ===== */
function findConflicts(){
  const out=[], L=state.picks.learner, cm=state.common, cards=document.querySelectorAll("#screens .screen");
  const optNode=id=>{ const b=$("#c-"+id); return b&&b.closest(".opt"); };
  const chips=g=>document.querySelector(`.chips[data-group="${g}"]`);
  state.screens.forEach((s,i)=>{
    const c=cards[i]; if(!c) return;
    const ct=c.querySelector(`#f${s.id}-content`), tk=c.querySelector(`#f${s.id}-task`), dn=c.querySelector(`#f${s.id}-done`);
    if(L.includes("attention")){
      let mx=0; for(const m of s.content.matchAll(/보기[^\n\d]{0,8}(\d+)|(\d+)\s*(?:장|개)\s*중/g)) mx=Math.max(mx,+(m[1]||m[2]));
      if(mx>3) out.push([ct,`화면 ${i+1}: 보기가 ${mx}개예요. '집중 시간이 짧음'을 고르면 보기는 3개 이하로 만들어져요.`]);
    }
    if(L.includes("nonverbal")&&/(말한다|말해|말하기|소리 내어|쓴다|적는다|글자를 쓴)/.test(s.task)&&!/(말하지 않아도|안 해도)/.test(s.task))
      out.push([tk,`화면 ${i+1}: 말하거나 쓰는 행동이 있어요. '말로 답하기 어려움'을 고르면 그림을 눌러 답하게 바뀌어요.`]);
    const a=(s.done.match(/(\d+)\s*(?:문제|문항)/)||[])[1], b=(s.content.match(/(?:문제|문항)\s*(\d+)\s*개/)||s.content.match(/(\d+)\s*(?:문제|문항)/)||[])[1];
    if(a&&b&&a!==b) out.push([dn,`화면 ${i+1}: '화면에 나올 자료'는 ${b}문제인데 '끝났다고 보는 조건'은 ${a}문제예요.`]);
    if(isSingle()&&/사진/.test(s.content)) out.push([chips("art"),`화면 ${i+1}: 사진이 적혀 있는데 '코드로 그리기'는 사진을 넣지 못해요.`]);
    const nm=s.name.trim(); if(nm&&state.screens.findIndex(x=>x.name.trim()===nm)<i) out.push([c.querySelector(".screen-head input"),`화면 ${i+1}: 이름 '${nm}'이(가) 앞 화면과 같아요. AI가 두 화면을 헷갈릴 수 있어요.`]);
  });
  if(L.includes("hearing")&&cm.tts&&!cm.caption) out.push([optNode("caption"),"'잘 안 들림'을 골랐어요. '자막과 시각 신호'도 켜 두면 소리 없이도 활동을 마칠 수 있어요."]);
  if(cm.relisten&&!cm.tts) out.push([optNode("tts"),"'다시 듣기 버튼'은 '지시문 읽어 주기'를 함께 켜야 들을 소리가 있어요."]);
  if(L.includes("vision")&&state.picks.device.includes("phone")) out.push([chips("device"),"'잘 안 보임'을 골랐는데 스마트폰이 있어요. 큰 글자가 작은 화면에 다 들어가지 않을 수 있어요."]);
  if(state.picks.device.includes("board")&&state.picks.ratio.length===1&&state.picks.ratio[0]==="portrait") out.push([chips("ratio"),"전자칠판은 보통 가로 화면이에요. '16:9 가로'도 함께 골라 보세요."]);
  if(L.includes("attention")&&state.screens.length>7) out.push([$("#flow"),`화면이 ${state.screens.length}개예요. 집중 시간이 짧은 학생에게는 길 수 있어요.`]);
  if(L.includes("sensory")&&state.picks.mood[0]==="game") out.push([chips("mood"),"'소리·빛에 민감함'을 골랐어요. '게임 세계' 분위기는 화면이 복잡해질 수 있어요."]);
  return out.filter(x=>x[0]);
}
function doSave(){ saveFile(mdCache,fileName(),"text/markdown").then(ok=>ok&&toast(`${fileName()} 파일을 저장했어요`)); }
let warnList=[];
$("#btnDownload").addEventListener("click",()=>{
  if(!checkRequired()) return;
  warnList=findConflicts();
  if(!warnList.length) return doSave();
  $("#warnList").replaceChildren(...warnList.map(w=>el("li",{text:w[1]})));
  openModal($("#warnModal")); $("#warnFix").focus();
});
$("#warnGo").addEventListener("click",()=>{ closeModal($("#warnModal")); doSave(); });
$("#warnFix").addEventListener("click",()=>{
  closeModal($("#warnModal"));
  document.querySelectorAll(".need").forEach(clearNeed);
  warnList.forEach(([n,m])=>markNeed(n,m.replace(/^화면 \d+: /,"")));
  if(document.body.classList.contains("pv-open")) closeBtn.click();
  const first=warnList[0][0]; first.scrollIntoView({behavior:"smooth",block:"center"});
  const f=first.matches("input,textarea,button")?first:first.querySelector("input,button,textarea"); f&&f.focus({preventScroll:true});
});
["appName","learnerEtc","extra"].forEach(k=>$("#"+k).addEventListener("input",()=>update(false)));
function reload(s){ document.querySelectorAll(".need").forEach(clearNeed); state=normalizeState(s); fixUid(); renderInputs(); renderChips(); renderCommon(); renderScreens(); update(); }
$("#btnReset").addEventListener("click",()=>askConfirm("작성 중인 계획서를 모두 지우고 처음 상태로 돌아갈까요? 나중에 다시 쓰려면 먼저 보관함에 저장해 두세요.","처음부터 다시",()=>{ reload(blankState()); toast("처음 상태로 돌아갔어요"); }));
// 모바일: 계획서 보기 열고 닫기
const pvEl=$("#preview"), closeBtn=$("#btnClose");
$("#pvToggle").addEventListener("click",()=>{ pvEl.classList.add("open"); document.body.classList.add("pv-open"); closeBtn.hidden=false; closeBtn.focus(); });
closeBtn.addEventListener("click",()=>{ pvEl.classList.remove("open"); document.body.classList.remove("pv-open"); closeBtn.hidden=true; $("#pvToggle").focus(); });
// 단계 메뉴 강조
const links=[...document.querySelectorAll("#steps a")];
const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ links.forEach(a=>{ if(a.getAttribute("href")==="#"+e.target.id) a.setAttribute("aria-current","true"); else a.removeAttribute("aria-current"); }); } }),{rootMargin:"-30% 0px -60% 0px"});
document.querySelectorAll(".sec").forEach(s=>io.observe(s));


/* ================= 확인 창·모달 ================= */
let lastFocus=null;
function openModal(m){ lastFocus=document.activeElement; m.hidden=false; const f=m.querySelector("input:not([hidden]),button"); f&&f.focus(); }
function closeModal(m){ m.hidden=true; lastFocus&&lastFocus.focus&&lastFocus.focus(); }
document.querySelectorAll(".modal").forEach(m=>{
  m.addEventListener("click",e=>{ if(e.target===m||e.target.closest("[data-close]")) closeModal(m); });
  m.addEventListener("keydown",e=>{
    if(e.key!=="Tab") return;
    const f=[...m.querySelectorAll("button,input:not([hidden]),label.btn,[href]")].filter(x=>!x.disabled&&x.offsetParent!==null);
    if(!f.length) return;
    if(e.shiftKey&&document.activeElement===f[0]){ e.preventDefault(); f[f.length-1].focus(); }
    else if(!e.shiftKey&&document.activeElement===f[f.length-1]){ e.preventDefault(); f[0].focus(); }
  });
});
document.addEventListener("keydown",e=>{ if(e.key!=="Escape") return; const open=[...document.querySelectorAll(".modal")].filter(m=>!m.hidden).pop(); if(open){ e.preventDefault(); closeModal(open); } else if(pvEl.classList.contains("open")){ e.preventDefault(); closeBtn.click(); } });
let confirmFn=null;
function askConfirm(text,title,fn){ $("#confirmTitle").textContent=title; $("#confirmText").textContent=text; confirmFn=fn; openModal($("#confirmModal")); $("#confirmNo").focus(); }
$("#confirmNo").addEventListener("click",()=>closeModal($("#confirmModal")));
$("#confirmYes").addEventListener("click",()=>{ closeModal($("#confirmModal")); const f=confirmFn; confirmFn=null; f&&f(); });

/* ================= 내 계획서 보관함 ================= */
const LIB_KEY="planBuilderLibrary.v1";
function libRead(){ try{ const v=JSON.parse(localStorage.getItem(LIB_KEY)); return Array.isArray(v)?v.filter(x=>x&&typeof x.name==="string"&&x.data):[]; }catch(e){ return []; } }
function libWrite(list){ try{ localStorage.setItem(LIB_KEY,JSON.stringify(list)); return true; }catch(e){ toast("저장 공간이 부족해 저장하지 못했어요"); return false; } }
function fmtDate(ms){ const d=new Date(ms); return isNaN(d)?"":`${d.getFullYear()}.${d.getMonth()+1}.${d.getDate()} ${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}`; }
function renderLib(){
  const ul=$("#libList"); ul.replaceChildren();
  const list=libRead();
  if(!list.length){ ul.append(el("li",{class:"empty",text:"아직 저장한 계획서가 없습니다."})); return; }
  list.forEach((item,i)=>ul.append(el("li",{},
    el("span",{}, el("b",{text:item.name}), el("small",{text:`화면 ${(item.data.screens||[]).length}개 · ${fmtDate(item.savedAt)}`})),
    el("button",{type:"button",class:"btn sm",text:"불러오기",onclick:()=>{ closeModal($("#libModal")); askConfirm(`'${item.name}'을(를) 불러오면 지금 작성 중인 내용이 바뀝니다. 불러올까요?`,"불러오기",()=>{ reload(item.data); toast(`'${item.name}'을(를) 불러왔어요`); }); }}),
    el("button",{type:"button",class:"btn sm",text:"삭제","aria-label":`${item.name} 삭제`,onclick:()=>askConfirm(`'${item.name}'을(를) 보관함에서 지울까요? 되돌릴 수 없습니다.`,"삭제",()=>{ const l=libRead(); l.splice(i,1); libWrite(l); renderLib(); toast("지웠어요"); })}))));
}
function openLib(){ $("#libName").value=state.appName.trim(); renderLib(); openModal($("#libModal")); }
$("#btnLibrary").addEventListener("click",openLib);
$("#btnLibraryM").addEventListener("click",openLib);
$("#btnLibSave").addEventListener("click",()=>{
  const name=$("#libName").value.trim()||state.appName.trim()||"이름 없는 계획서";
  const list=libRead(); const data=JSON.parse(JSON.stringify(state));
  const at=list.findIndex(x=>x.name===name);
  const item={name,savedAt:Date.now(),data};
  if(at>=0) list[at]=item; else list.unshift(item);
  if(libWrite(list)){ renderLib(); toast(at>=0?`'${name}'에 덮어 저장했어요`:`'${name}'(으)로 저장했어요`); }
});
$("#btnExport").addEventListener("click",()=>{
  const payload={app:"vibe-plan-builder",version:1,exportedAt:new Date().toISOString(),name:state.appName.trim(),data:state};
  saveFile(JSON.stringify(payload,null,2),fileName().replace(/\.md$/,".json"),"application/json").then(ok=>ok&&toast("JSON 파일로 내보냈어요"));
});
$("#importFile").addEventListener("change",e=>{
  const f=e.target.files[0]; e.target.value=""; if(!f) return;
  if(f.size>2e6){ toast("파일이 너무 커요"); return; }
  const r=new FileReader();
  r.onload=()=>{
    let obj; try{ obj=JSON.parse(r.result); }catch(err){ toast("JSON 파일을 읽지 못했어요"); return; }
    const data=obj&&obj.app==="vibe-plan-builder"?obj.data:null;
    if(!data||!Array.isArray(data.screens)){ toast("계획서 구상하기에서 내보낸 파일이 아니에요"); return; }
    closeModal($("#libModal"));
    askConfirm("불러온 계획서로 지금 작성 중인 내용을 바꿀까요?","JSON 파일 불러오기",()=>{ reload(data); toast("파일에서 계획서를 불러왔어요"); });
  };
  r.readAsText(f,"utf-8");
});

/* ================= 2차 수정 도우미 ================= */
const PG=window.PromptGuide;
function revEnv(){ return { devices:state.picks.device.filter(d=>d!=="pc"), orientations:state.picks.ratio }; }
function revFormat(){ return isSingle()?"single":"chatgpt_zip"; }
function renderRevIssues(){
  const box=$("#revIssues"); box.replaceChildren();
  if(!PG){ box.append(el("p",{text:"js/promptGuide.js 파일을 찾지 못해 수정 도우미를 쓸 수 없습니다."})); return; }
  Object.entries(PG.REVISION_ISSUES).forEach(([key,item])=>box.append(el("label",{},
    el("input",{type:"checkbox",value:key,class:"rev-issue",onchange:updateRevision}), el("span",{text:item.label}))));
}
let revCache="";
function updateRevision(){
  if(!PG) return;
  const issues=[...document.querySelectorAll(".rev-issue:checked")].map(x=>x.value);
  const note=$("#revNote").value.trim();
  const env=revEnv(); const fmt=revFormat();
  const warn=note?PG.findConstraintConflict(note,fmt,env):"";
  $("#revWarn").hidden=!warn; $("#revWarn").textContent=warn||"";
  revCache=warn?"":PG.buildRevisionPrompt({issues,customNote:note,outputFormat:fmt,environment:env.devices.length?env:undefined});
  $("#revOut").textContent=revCache||"증상을 하나 이상 고르거나 추가로 고칠 점을 적어 주세요.";
  $("#revCount").textContent=revCache?`${revCache.length.toLocaleString()}자`:"";
  $("#btnRevCopy").disabled=!revCache;
}
$("#revNote").addEventListener("input",updateRevision);
$("#btnRevCopy").addEventListener("click",()=>revCache&&copy(revCache,"수정 요청문을 복사했어요"));
$("#btnRevClear").addEventListener("click",()=>{ document.querySelectorAll(".rev-issue").forEach(x=>x.checked=false); $("#revNote").value=""; updateRevision(); });
function switchTab(which){
  const plan=which==="plan";
  $("#tabPlan").setAttribute("aria-selected",String(plan)); $("#tabRev").setAttribute("aria-selected",String(!plan)); $("#tabPlan").tabIndex=plan?0:-1; $("#tabRev").tabIndex=plan?-1:0;
  $("#panelPlan").hidden=!plan; $("#panelRev").hidden=plan;
  $("#pvToggle").textContent=plan?"계획서 보기":"수정 도우미 보기";
}
$("#tabPlan").addEventListener("click",()=>switchTab("plan"));
$("#tabRev").addEventListener("click",()=>switchTab("rev"));
document.querySelector(".pv-tabs").addEventListener("keydown",e=>{
  if(e.key!=="ArrowLeft"&&e.key!=="ArrowRight") return;
  const next=document.activeElement.id==="tabPlan"?"rev":"plan"; switchTab(next); $(next==="plan"?"#tabPlan":"#tabRev").focus();
});

renderRevIssues(); renderInputs(); renderChips(); renderCommon(); renderPicker(); renderScreens(); update();
