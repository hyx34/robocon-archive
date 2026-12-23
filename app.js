'use strict'

const $ = s => document.querySelector(s)
const $$ = s => [...document.querySelectorAll(s)]
const icons = {
  out:'M6 18 18 6M6.5 6H18v11.5',
  search:'M20.5 20.5 16 16M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0',
  moon:'M20.5 14A8.7 8.7 0 0 1 10 3.5 8.75 8.75 0 1 0 20.5 14Z',
  sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0',
  bookmark:'M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1z',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  list:'M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5',
  up:'M5 11l7-7 7 7M12 4v16', down:'M6 9l6 6 6-6', next:'m9 6 6 6-6 6', prev:'m15 6-6 6 6 6',
  board:'M4 4h16v16H4zM9 9h6v6H9zM9 2v2m6-2v2M9 20v2m6-2v2M2 9h2m-2 6h2m16-6h2m-2 6h2',
  cube:'m12 2 9 5v10l-9 5-9-5V7l9-5ZM3 7l9 5 9-5M12 22V12M7.5 4.5l9 5',
  book:'M12 6v15M3 4c3-1 7 0 9 2 2-2 6-3 9-2v15c-3-1-7 0-9 2-2-2-6-3-9-2Z',
  code:'m7 6-5 6 5 6m10-12 5 6-5 6m-4-14-2 16',
  bolt:'m13.5 2-10 12H11l-.5 8 10-12H13Z',
  layers:'m12 2 10 5-10 5L2 7ZM2 12l10 5 10-5M2 17l10 5 10-5',
  school:'m2 9 10-6 10 6H2Zm3 3v6m4.7-6v6m4.6-6v6m4.7-6v6M2 21h20',
  close:'M6 6l12 12M18 6 6 18',
  sort:'M7 20V4M3 8l4-4 4 4m6-4v16m-4-4 4 4 4-4',
  reset:'M3.5 5v6H9M4 10a8.5 8.5 0 1 1 .5 6',
  link:'M9 15l6-6M8 10l-3 3a4.2 4.2 0 0 0 6 6l3-3m-4-8 3-3a4.2 4.2 0 0 1 6 6l-3 3',
  date:'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM8 3v4m8-4v4M3 11h18',
  flag:'M5 22V4c5-5 9 5 15 0v11c-6 5-10-5-15 0',
  github:'M12 .8a11.4 11.4 0 0 0-3.6 22.2c.57.1.78-.25.78-.55v-2.14c-3.17.69-3.84-1.35-3.84-1.35-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.69.08-.69 1.15.08 1.76 1.18 1.76 1.18 1.02 1.76 2.69 1.25 3.34.96.1-.74.4-1.25.73-1.53-2.53-.29-5.2-1.27-5.2-5.64 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.45.11-3.03 0 0 .96-.31 3.14 1.17a10.8 10.8 0 0 1 5.72 0c2.18-1.48 3.13-1.17 3.13-1.17.62 1.58.23 2.74.11 3.03a4.43 4.43 0 0 1 1.18 3.07c0 4.38-2.67 5.34-5.22 5.63.41.35.78 1.05.78 2.13v3.12c0 .31.2.66.79.55A11.4 11.4 0 0 0 12 .8Z'
}
function icon(n) {
  return '<svg aria-hidden="true" class="ico" viewBox="0 0 24 24" fill="'+(n==='github'?'currentColor':'none')+'" stroke="'+(n==='github'?'none':'currentColor')+'" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[n]+'"/></svg>'
}
$$('[data-i]').forEach(i=>i.outerHTML=icon(i.dataset.i))
const esc = s => String(s??'').replace(/[&"'<>]/g,c=>({'&':'&amp;','"':'&quot;',"'":'&#39;','<':'&lt;','>':'&gt;'}[c]))
const distinct = a=>Array.from(new Set(a.filter(Boolean)))
const store = {
  get(k,f) {try{return JSON.parse(localStorage.getItem('rca.'+k))??f}catch{return f}},
  set(k,v) {try{localStorage.setItem('rca.'+k,JSON.stringify(v));return true}catch{return false}}
}
let timer
function say(message) {
  const t=$('#toast')
  t.textContent=message
  t.classList.add('show')
  clearTimeout(timer)
  timer=setTimeout(()=>t.classList.remove('show'),2200)
}
function paint(dark){
  document.documentElement.classList.toggle('dark',dark)
  const title=dark?'切换浅色模式':'切换深色模式'
  $('#theme').innerHTML=icon(dark?'sun':'moon')
  $('#theme').title=title
  $('#theme').setAttribute('aria-label',title)
  $('meta[name=theme-color]').content=dark?'#121b2c':'#ffffff'
}
paint(store.get('dark',false))
$('#theme').onclick=()=>{
  const dark=!document.documentElement.classList.contains('dark')
  store.set('dark',dark)
  paint(dark)
}

const extraTypes=['算法','硬件','综合','文档']
const formURL=$('#contribute').href
const categories = {
  '':['全部分类','grid'], '机械':['机械设计','cube'], '电控':['电控','bolt'], '算法':['算法视觉','code'],
  '硬件':['硬件','board'], '综合':['综合项目','layers'], '文档':['技术文档','book']
}
const sites={'github.com':'GitHub','gitee.com':'Gitee','rcbbs.top':'RC 资料站','bbs.robomaster.com':'RC 专题帖','oshwhub.com':'立创开源'}
const source = url=>sites[new URL(url).hostname]||new URL(url).hostname
const collate = new Intl.Collator('zh-CN',{numeric:true})
const topics={2027:'女娲补天',2026:'武林探秘',2025:'飞身上篮 篮球',2024:'颗粒归仓',2023:'吴哥之花',2022:'同创辉煌'}
const recommended=['gh-r93','bbs-1951397','rc-4319','bbs-1941530','rc-3240','rc-852','gh-i186','rc-2253','rc-615','gh-r196','gh-r125','gh-r244','gh-r92']
const normalize = s=>s.normalize('NFKC').toLowerCase().replace(/[\s·_-]/g,'')
const synonyms=[
  ['上台阶','爬台阶','上下台阶','登阶','爬阶','台阶'],['狗赛','四足','机器马术','轮足','机器狗','仿生足式'],
  ['抓手','手爪','夹爪','夹持器','气动爪'],['麦轮','麦克纳姆','麦克纳姆轮'],['码盘','里程计'],['吸盘','真空吸'],
  ['雷达','lidar'],['舵轮','steeringwheel'],['升降','抬升','举升'],['图纸','cad','机械设计','solidworks','装配体','机械图']
]
function tokens(q){
  return q.trim().split(/\s+/).filter(Boolean).map(w=>{
    const k=normalize(w)
    return synonyms.find(group=>group.includes(k))||[k]
  })
}
const matches = (text,words)=>words.every(group=>group.some(w=>text.includes(w)))
const groupNames=/大学|学院|工程学校|^DTU$|^VIIT$|^UTM$|^IIT Delhi$|^VIT Pune$|University|^Team |^Heroes-UGM$|^HEBUET$|^HITCRT-Control$|^JSUT$|^RCEClib$|^KeioRoboticsAssociation$|^DRISHTI-SVNIT$/
function enrich(x) {
  const platform=source(x.url)
  const cad=x.type==='综合'&&x.tags.some(k=>/^(图纸|CAD|机械图纸|装配体)$/.test(k))
  const topic=x.track==='主赛'?topics[x.year]:''
  const text=normalize([x.school,x.team,x.title,x.year,x.track,x.robot,x.type,categories[x.type][0],
    topic,platform,x.summary,new URL(x.url).pathname,...x.aliases,...x.tags,...x.links.map(l=>l.label)].join(' | '))
  const rank=recommended.indexOf(x.id)
  return {...x,platform,text,cad,rank:rank<0?1000:rank}
}

const blank={page:'index',type:'',track:'',q:'',year:'',school:'',robot:'',site:'',sort:'',p:1}
const initial={...blank,type:'机械',track:'主赛'}
const pageSize=12, modal=$('#details'), qbox=$('#query')
const originalHead=$('#heading').innerHTML
const savedValue=store.get('saved',[])
let records=[], favs=new Set(Array.isArray(savedValue)?savedValue:[]), current='', state={...initial}
let layout=store.get('layout','grid')==='list'?'list':'grid'
let opts={}
function withParams(item=''){
  const p=new URLSearchParams()
  for (const k of Object.keys(blank)) if(state[k]!==blank[k])p.set(k,state[k])
  if(!p.size)p.set('page','index')
  if(item)p.set('id',item)
  return location.pathname+'?'+p
}
function updateURL(push=false){
  history[push?'pushState':'replaceState'](current?{sheet:true}:null,'',withParams(current))
}
function restore(){
  const params=new URLSearchParams(location.search)
  const next={...blank}
  for (const k of Object.keys(next)) if(params.has(k))next[k]=params.get(k)
  if(!['index','saved','teams'].includes(next.page))next.page='index'
  if(!Object.hasOwn(categories,next.type))next.type=''
  for(const [key,list] of Object.entries(opts))if(!list.includes(next[key]))next[key]=''
  if(!records.some(x=>x.school===next.school))next.school=''
  next.p=Math.max(1,parseInt(next.p)||1)
  next.q=next.q.slice(0,120)
  state=Object.keys(blank).some(k=>params.has(k))?next:{...initial}
  clearModal()
  render()
  if(params.has('id'))show(params.get('id'),false)
}
function go(changes,{jump=false,top=false,push=false}={}){
  if(modal.open&&current&&history.state?.sheet)push=false
  state={...state,p:1,...changes}
  clearModal()
  render()
  updateURL(push)
  if(top)window.scrollTo(0,0)
  else if(jump)$('#library').scrollIntoView({block:'start'})
}
function matchesType(r,t){
  return !t||r.type===t||(t==='机械'&&r.cad)
}
function rows(){
  const words=tokens(state.q)
  const data=records.filter(x=>(state.page!=='saved'||favs.has(x.id))
    &&(state.page!=='teams'||groupNames.test(x.school))
    &&(!state.school||state.school===x.school)
    &&(matches(x.text,words)||x.url===state.q.trim())
    &&(!state.track||state.track===x.track)
    &&(!state.year||String(x.year)===state.year)
    &&(!state.robot||x.robot.split(' + ').includes(state.robot))
    &&(!state.site||state.site===x.platform))
  const selected=data.filter(x=>matchesType(x,state.type))
  if(state.page==='teams'){
    const visible=new Map()
    for(const x of selected){
      if(!visible.has(x.school))visible.set(x.school,[])
      visible.get(x.school).push(x)
    }
    const items=[...visible.values()].sort((a,b)=>
      (state.sort==='学校名称'?0:b.length-a.length)||collate.compare(a[0].school,b[0].school))
    return items
  }
  const recent=state.page==='saved'?[...favs]:[]
  selected.sort((a,b)=>{
    if(state.sort==='学校名称')return collate.compare(a.school,b.school)
    if(state.sort==='赛季最早')return (a.year||9999)-(b.year||9999)
    if(state.sort==='赛季最新')return b.year-a.year
    if(state.page==='saved')return recent.indexOf(b.id)-recent.indexOf(a.id)
    return a.rank-b.rank||b.year-a.year||b.links.length-a.links.length
  })
  return selected
}


// These original schematics represent subjects, not a team's CAD.
function imageFor(x){
  const special={'gh-r93':'chassis','rc-4319':'grip','bbs-1941530':'lift','rc-3240':'arm','rc-852':'arm','gh-r196':'board'}
  if(special[x.id])return special[x.id]
  const s=x.title+' '+x.tags.join(' ')
  for(const [re,k] of [
    [/舵轮|轮毂|全向轮|麦轮/,'wheel'],[/夹爪|夹持|吸盘|末端|抓取/,'grip'],
    [/机械臂|双臂|关节/,'arm'],[/台阶|升降|龙门|抬升|建塔/,'lift'],
    [/激光|定位|视觉|雷达|相机|感知|导航/,'sensor'],[/主控|驱动|CAN|电源|电路|单片|电容|开发板|遥控/,'board'],
    [/整车|底盘/,'chassis'],[/传动|机械|减速/,'gear']
  ]) if(re.test(s))return k
  return {硬件:'board',电控:'board',算法:'sensor',机械:'gear',综合:'chassis',文档:'gear'}[x.type]
}
function art(x){return '<img class="part" width="100" height="100" alt="" src="./assets/parts/'+imageFor(x)+'.svg">'}
function saveBtn(x,wide=false){
  const yes=favs.has(x.id),label=yes?'移出收藏':'加入收藏'
  return '<button class="save '+(wide?'wide':'')+'" data-save="'+x.id+'" aria-label="'+label+'" title="'+label+'" aria-pressed="'+yes+'">'+icon('bookmark')+(wide?(yes?'已收藏':'收藏'):'')+'</button>'
}
function external(url,label,css=''){
  return '<a class="'+css+'" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+label+icon('out')+'</a>'
}
function tagList(x,num=3,interactive=false){
  return '<div class="tags">'+x.tags.slice(0,num).map(t=>interactive?'<button data-search="'+esc(t)+'">'+esc(t)+'</button>':'<span>'+esc(t)+'</span>').join('')+'</div>'
}
function info(x){
  return '<div class="record-info">'+(x.year?'<b>'+x.year+'</b>':'')+'<span>'+x.track+'</span>'+(x.robot?'<span>'+esc(x.robot)+'</span>':'')+'</div>'
}
function card(x){
  const school=esc(x.school),title=esc(x.title)
  return '<article class="card">'+
    '<div class="record-head">'+info(x)+saveBtn(x)+'</div>'+
    '<div class="record-core"><div class="text">'+
    '<h2><button data-id="'+x.id+'" aria-label="'+school+' '+title+'，查看详情">'+title+'</button></h2>'+
    '<div class="school">'+icon('school')+'<span>'+school+'</span></div></div>'+art(x)+'</div>'+
    '<div class="record-base">'+tagList(x,2)+
    external(x.url,(x.platform==='GitHub'?icon('github'):'')+esc(x.platform),'source')+'</div></article>'
}
function teamCard(arr){
  const x=arr[0],names=distinct(arr.map(a=>a.team)).filter(s=>s!==x.school)
  const years=distinct(arr.map(x=>x.year)).sort()
  const subtitles=distinct([...names,...arr.flatMap(x=>x.aliases)]).filter(n=>n!==x.school)
  return '<article class="card team"><div class="record-head"><div class="record-info">'+icon('school')+
    '<span>'+(years.length>1?years[0]+' – '+years.at(-1):years[0]||'跨季资料')+'</span></div><b>'+arr.length+' 份</b></div>'+
    '<div class="record-core"><div class="text"><h2><button data-team="'+esc(x.school)+'">'+esc(x.school)+'</button></h2>'+
    '<p>'+esc(subtitles.slice(0,3).join(' · ')||'ROBOCON')+'</p></div></div>'+
    '<div class="record-base"><div class="tags">'+distinct(arr.map(x=>x.type)).slice(0,4).map(t=>'<span>'+t+'</span>').join('')+
    '</div>'+icon('next')+'</div></article>'
}
function filter(key,name,values,ico){
  const label=state[key]||name
  const short=name.replace(/^全部/,'')
  return '<label class="select '+(state[key]?'active':'')+'">'+(ico?icon(ico):'')+'<span>'+esc(label)+'</span>'+(short!==name&&!state[key]?'<b>'+short+'</b>':'')+icon('down')+
    '<select aria-label="'+name+'" data-filter="'+key+'">'+['',...values].map(v=>'<option value="'+esc(v)+'" '+(v===state[key]?'selected':'')+'>'+esc(v||name)+'</option>').join('')+'</select></label>'
}
function controls(total){
  const isTeam=state.page==='teams',isSaved=state.page==='saved'
  const head=isTeam?'高校战队':isSaved?'我的收藏':'开源索引'
  document.title=head+' · RC Archive | ROBOCON 主赛机械开源图鉴'
  for(const b of $$('#nav button')){
    if(b.dataset.page===state.page)b.setAttribute('aria-current','page')
    else b.removeAttribute('aria-current')
  }
  $('#savedCount').textContent=favs.size||''
  $('#hero').classList.toggle('slim',isTeam||isSaved)
  if(isTeam||isSaved){
    $('#heading').textContent=head
    $('#desc').textContent=isTeam?'按学校或队名查资料，选中学校后可继续按赛季和车型筛选。':'收藏保存在当前浏览器。打开资料详情可复制分享链接。'
  }else if(!$('#heading em')) $('#heading').innerHTML=originalHead
  $('#desc').hidden=!isTeam&&!isSaved
  if(qbox.value!==state.q)qbox.value=state.q
  qbox.placeholder=isTeam?'搜索学校、简称、队名或资料内容':isSaved?'搜索已收藏的资料':'搜索 '+records.length+' 份资料 · 学校、机构、车型'
  $('#shortcut').hidden=!!state.q
  $('#clear').hidden=!state.q
  for(const btn of $$('#categories button'))btn.setAttribute('aria-pressed',btn.dataset.type===state.type)
  const extra=$('#extraType')
  extra.value=extraTypes.includes(state.type)?state.type:''
  extra.parentElement.querySelector('span').textContent=extra.value?categories[state.type][0]:'更多'
  extra.parentElement.classList.toggle('picked',!!extra.value)
  for(const b of $$('#switch button'))b.setAttribute('aria-pressed',b.dataset.view===layout)
  $('#filters').innerHTML=filter('track','全部赛项',opts.track,'flag')+filter('year','全部赛季',opts.year,'date')+
    filter('robot','全部车型',opts.robot)+filter('site','全部平台',opts.site)+
    (state.track||state.year||state.robot||state.site||state.type||state.school||state.q?
    '<button class="reset" data-reset title="清除搜索和筛选" aria-label="清除搜索和筛选">'+icon('reset')+'清除筛选</button>':'')
  $('#sort').innerHTML=filter('sort',isTeam?'资料数量':isSaved?'最近收藏':'推荐排序',isTeam?['学校名称']:opts.sort,'sort')
  $('#count').textContent=total+(isTeam?' 个学校或团队':' 份资料')
  $('#context').innerHTML=(state.school?'<button data-unset="school">'+icon('school')+esc(state.school)+icon('close')+'</button>':'')+
    (state.q?'<button data-unset="q">'+icon('search')+esc(state.q)+icon('close')+'</button>':'')
  $('#context').hidden=!state.q&&!state.school
}
function render(){
  const items=rows()
  const total=items.length,pages=Math.ceil(total/pageSize)
  state.p=Math.max(1,Math.min(state.p,pages))
  const key=document.activeElement?.dataset.filter
  controls(total)
  const el=$('#results')
  el.className=layout
  el.setAttribute('aria-busy','false')
  if(total){
    el.innerHTML=items.slice((state.p-1)*pageSize,state.p*pageSize).map(state.page==='teams'?teamCard:card).join('')
  }else {
    const noFav=state.page==='saved'&&!favs.size
    el.innerHTML='<div class="empty">'+icon(noFav?'bookmark':'search')+'<h2>'+(noFav?'还没有收藏':'没有符合条件的资料')+'</h2><p>'+
      (noFav?'点击资料右上角的书签，之后就能在这里找到。':'可以减少关键词，或切换赛项、赛季和资料分类。')+
      '</p><button class="primary" '+(noFav?'data-page="index"':'data-reset')+'>'+(noFav?'浏览开源索引':'清除所有条件')+'</button></div>'
  }
  const btn=(n,t,enabled=true)=>'<button data-p="'+n+'" '+(n===state.p?'aria-current="page"':'')+(enabled?'':' disabled')+' aria-label="第 '+n+' 页">'+t+'</button>'
  let html=''
  if(pages>1){
    html=btn(state.p-1,icon('prev'),state.p>1)
    for(let n=1;n<=pages;n++){
      if(n===1||n===pages||Math.abs(n-state.p)<2||pages<6)html+=btn(n,n)
      else if(n===2||n===pages-1)html+='<span>…</span>'
    }
    html+=btn(state.p+1,icon('next'),state.p<pages)
  }
  $('#pages').innerHTML=html
  if(key&&matchMedia('(pointer:fine)').matches)$('[data-filter="'+key+'"]')?.focus({preventScroll:true})
}

function clearModal(){
  current=''
  if(modal.open)modal.close()
  document.body.classList.remove('locked')
}
function hide(){
  if(current&&history.state?.sheet){history.back();return}
  clearModal()
  updateURL()
}
function openSheet(html){
  modal.innerHTML='<div class="sheet-head"><span>RC ARCHIVE</span><button class="iconbtn" data-close title="关闭" aria-label="关闭">'+icon('close')+'</button></div>'+html
  if(!modal.open)modal.showModal()
  document.body.classList.add('locked')
  modal.scrollTop=0
}
function show(id,write=true){
  const x=records.find(r=>r.id===id)
  if(!x){say('这份资料的编号暂未收录');return}
  const adding=!modal.open
  current=x.id
  const related=records.filter(r=>r.id!==id&&r.school===x.school&&x.year&&r.year===x.year&&r.track===x.track&&groupNames.test(x.school)&&!x.links.some(l=>l.url===r.url)).slice(0,4)
  const relatedHtml=related.length?'<h3>同校同赛季</h3>'+related.map(r=>'<button class="dir" data-id="'+r.id+'"><span>'+esc(r.title)+'</span>'+icon('next')+'</button>').join(''):''
  const url=new URL(x.url)
  const feedback=new URL(formURL)
  feedback.searchParams.set('title','[补充或纠错] '+[x.school,x.year,x.title].filter(Boolean).join(' · '))
  feedback.searchParams.set('source',x.url)
  openSheet('<div class="sheet-body">'+
    '<div class="display">'+art(x)+'<small>机构示意</small></div>'+info(x)+
    '<h2 id="detail-title">'+esc(x.title)+'</h2><button class="school school-btn" data-team="'+esc(x.school)+'">'+icon('school')+
    esc(distinct([x.school,x.team]).join(' · '))+icon('next')+'</button><p>'+esc(x.summary)+'</p>'+tagList(x,8,true)+
    '<div class="actions">'+external(x.url,'前往'+(x.platform==='GitHub'?' GitHub':'原始资料'),'primary')+saveBtn(x,true)+
    '<button id="copy" class="iconbtn" title="复制分享链接" aria-label="复制分享链接">'+icon('link')+'</button></div>'+
    '<div class="address">'+esc(url.hostname+decodeSafe(url.pathname))+'</div>'+
    (x.links.length?'<h3>文件与关联入口</h3>'+x.links.map(l=>external(l.url,'<span>'+esc(l.label)+'</span>','dir')).join(''):'')+
    relatedHtml+'<p class="footnote">插图仅示意资料主题。同一队的图纸和程序可能来自不同版本，使用前请对照原作者说明和授权范围。</p>'+
    external(feedback.href,'补充或纠正这份资料','dir feedback')+'</div>')
  if(write)updateURL(adding)
}
function decodeSafe(path){try{return decodeURI(path)}catch{return path}}
function about(){
  openSheet('<div class="sheet-body"><h2 id="detail-title">关于 RC Archive</h2>'+
    '<p>面向 ROBOCON 参赛者的非官方开源资料索引。首页默认显示主赛机械资料，点搜索框输入关键词可跨赛项和分类查找。</p>'+
    '<h3>收录范围</h3><p>当前收录 '+records.length+' 个独立地址。主链接按地址计数，分支、文件与关联链接不重复统计。部分 RC 资料由作者发布在其他赛事社区。</p>'+
    '<p>“机械设计”也包括明确附带 CAD 或图纸的综合项目。资料涵盖设计分享、技术文档和公开工程，网站不托管第三方工程文件。插图为原创示意，实车以原帖为准。</p>'+
    '<h3>使用与维护</h3><p>按 / 聚焦搜索，多个词用空格分隔。可以通过详情分享按钮复制链接。收藏只保存在当前浏览器。若发现标注有误或链接失效，欢迎提交修正。</p>'+
    external(formURL,'投稿与纠错','dir')+
    external('https://github.com/hyx34/robocon-archive','查看项目仓库','dir')+'</div>')
}


// Global searches start across all categories. Further choices narrow these results.
function search(q,jump=false,global=false){
  const defaults=state.page==='index'&&state.type===initial.type&&state.track===initial.track&&
     !state.year&&!state.robot&&!state.site&&!state.school
  const clear=global||(defaults&&q&&!state.q)
  const patch=clear?{...blank,q}:{q}
  go(patch,{jump,push:global})
}
function saveItem(id){
  if(favs.has(id))favs.delete(id)
  else favs.add(id)
  const saved=store.set('saved',[...favs])
  const focused=document.activeElement?.dataset.save===id
  if(state.page==='saved'){
    render()
  }else{
    $('#savedCount').textContent=favs.size||''
  }
  const x=records.find(r=>r.id===id)
  for(const b of $$('[data-save="'+id+'"]'))b.outerHTML=saveBtn(x,b.classList.contains('wide'))
  if(focused)$(modal.open?'#details [data-save]':'[data-save="'+id+'"]')?.focus({preventScroll:true})
  if(modal.open){
    if(!saved)$('#details .wide').textContent='仅本页'
  }else say(saved?(favs.has(id)?'已加入我的收藏':'已移出收藏'):'浏览器无法保存，收藏仅本页有效')
}
async function copyLink(){
  const url=new URL(location.pathname,location.origin)
  url.searchParams.set('id',current)
  const button=$('#copy')
  try{
    await navigator.clipboard.writeText(url.href)
    button.textContent='已复制'
    setTimeout(()=>button.innerHTML=icon('link'),1600)
  }catch{
    const addr=$('#details .address')
    addr.textContent=url.href
    const range=document.createRange()
    range.selectNodeContents(addr)
    const sel=window.getSelection()
    sel.removeAllRanges()
    sel.addRange(range)
    button.textContent='请复制'
  }
}
$('#top').onclick=()=>window.scrollTo(0,0)
$('#about').onclick=about
modal.addEventListener('cancel',e=>{e.preventDefault();hide()})
modal.addEventListener('click',e=>{
  if(e.target===modal&&e.clientX<modal.getBoundingClientRect().left)hide()
})
document.addEventListener('keydown',e=>{
  if(modal.open||e.metaKey||e.ctrlKey||e.altKey||e.isComposing)return
  if(e.key==='/'&&!e.target.matches('input,select,textarea')){
    e.preventDefault()
    qbox.focus()
    qbox.select()
  }else if(e.key==='Escape'&&e.target===qbox){
    e.preventDefault()
    if(qbox.value)search('')
    else qbox.blur()
  }
})
$('#search').addEventListener('submit',e=>{
  e.preventDefault()
  if(!records.length)return
  qbox.blur()
  search(qbox.value.trim(),true)
})
qbox.addEventListener('input',e=>{if(!e.isComposing&&records.length)search(qbox.value)})
qbox.addEventListener('compositionend',()=>{if(records.length)search(qbox.value)})
$('#clear').onclick=()=>{search('');qbox.focus()}
document.addEventListener('change',e=>{
  const key=e.target.dataset.filter
  if(key)go({[key]:e.target.value})
  if(e.target.id==='extraType'&&e.target.value)go({type:e.target.value})
})
document.addEventListener('click',e=>{
  const b=e.target.closest('button')
  if(!b)return
  const d=b.dataset
  if('close' in d)return hide()
  if(!records.length)return
  if('search' in d)return search(d.search,true,true)
  if('page' in d){
    go(d.page==='index'?initial:{...blank,page:d.page},{top:true,push:true})
    $('#categories').scrollLeft=0
    return
  }
  if('type' in d)return go({type:d.type})
  if('save' in d)return saveItem(d.save)
  if('reset' in d)return go({...blank,page:state.page})
  if('unset' in d)return go({[d.unset]:''})
  if('view' in d){
    layout=d.view
    store.set('layout',layout)
    render()
    return
  }
  if('p' in d){
    go({p:Number(d.p)},{jump:true,push:true})
    if(e.detail===0)$('#library').focus({preventScroll:true})
    return
  }
  if('team' in d){
    const keep=state.page==='teams'&&!modal.open
    const filters=keep?{...state,sort:''}:blank
    go({...filters,p:1,page:'index',school:d.team},{push:true,jump:true})
    return
  }
  if('id' in d)return show(d.id)
  if(b.id==='copy')copyLink()
})
window.addEventListener('popstate',()=>{if(records.length)restore()})
window.addEventListener('storage',e=>{
  if(e.key==='rca.saved'&&records.length){
    const ids=store.get('saved',[])
    if(Array.isArray(ids))favs=new Set(ids)
    render()
    if(current)show(current,false)
  }
})
async function boot(){
  try{
    const res=await fetch('./catalog.json',{cache:'no-cache'})
    if(!res.ok)throw Error('HTTP '+res.status)
    records=(await res.json()).map(enrich)
    opts={
      track:['主赛','专项','国际','通用'],
      year:distinct(records.map(r=>r.year)).sort((a,b)=>b-a).map(String),
      robot:distinct(records.flatMap(r=>r.robot.split(' + '))).sort(collate.compare),
      site:distinct(records.map(r=>r.platform)).sort(collate.compare),
      sort:['赛季最新','赛季最早','学校名称']
    }
    favs=new Set([...favs].filter(id=>records.some(x=>x.id===id)))
    $('#categories').innerHTML=Object.entries(categories).map(([key,[label,n]])=>
      '<button data-type="'+key+'">'+icon(n)+label+'</button>').join('')
    $('#categories').insertAdjacentHTML('beforeend',
      '<label class="extra"><span>更多</span>'+icon('down')+'<select aria-label="更多资料分类" id="extraType"><option disabled value="">更多</option>'+
      extraTypes.map(t=>'<option value="'+t+'">'+categories[t][0]+'</option>').join('')+'</select></label>')
    if(qbox.value&&!location.search)history.replaceState(null,'','?q='+encodeURIComponent(qbox.value))
    restore()
  }catch(err){
    console.error('索引加载失败',err)
    $('#results').setAttribute('aria-busy','false')
    $('#results').innerHTML='<div class="empty"><h2>资料未能加载</h2><p>请检查网络后重试，或从 GitHub 直接查看资料。</p><button class="primary" id="retry">重新加载</button></div>'
    $('#retry').onclick=boot
  }
}
boot()
