import React, {useCallback,useEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import './atm-reports.css';
import CardPortfolio from './CardPortfolio.jsx';

const BASE='http://10.65.10.20:7575/operator/reports';
const networks={
 atms:{label:'Банкоматы',title:'Статистика банкоматов',description:'Ежедневная картина операций по сети Актив Банка',terminal:'Банкомат',first:10000001,count:85,activity:'Сумма операций и активность банкоматов по дням',table:'Операции по банкоматам',row:'Одна строка — один банкомат за один день',tableLabel:'Таблица статистики банкоматов'},
 pvn:{label:'ПВН',title:'Статистика ПВН',description:'Ежедневная картина операций по пунктам выдачи наличных Актив Банка',terminal:'ПВН',first:20000001,count:35,activity:'Сумма операций и активность ПВН по дням',table:'Операции по ПВН',row:'Одна строка — один ПВН за один день',tableLabel:'Таблица статистики ПВН'}
};
const int=new Intl.NumberFormat('ru-RU');
const currencyNames={'972':'TJS','840':'USD','978':'EUR'};
const currencyName=value=>currencyNames[value]||value;
export function money(value){
 let n=BigInt(value||'0'),sign=n<0n?'−':'';if(n<0n)n=-n;
 return sign+int.format(n/100n)+','+String(n%100n).padStart(2,'0');
}
function bankToday(){return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Dushanbe',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());}
function shift(day,n){const date=new Date(day+'T12:00:00Z');date.setUTCDate(date.getUTCDate()+n);return date.toISOString().slice(0,10);}
const pretty=day=>day?.split('-').reverse().join('.')||'—';
const shortDay=day=>day.slice(8)+'.'+day.slice(5,7);
async function api(network,path,options={}){
 const response=await fetch(BASE+'/'+network+path,{...options,cache:'no-store',headers:{Authorization:`Bearer ${localStorage.getItem('access_token')}`,'Content-Type':'application/json',...options.headers}});
 const data=await response.json().catch(()=>({}));if(!response.ok)throw new Error(data.error||`Не удалось получить данные (${response.status})`);return data;
}

function Chart({report,from,to,currency,network}){
 const [hover,setHover]=useState(null);
 const plot=useRef(null),[width,setWidth]=useState(1120);
 useEffect(()=>{const observer=new ResizeObserver(([entry])=>setWidth(Math.max(280,Math.min(1120,Math.floor(entry.contentRect.width)))));observer.observe(plot.current);return()=>observer.disconnect()},[]);
 const dates=[];for(let d=from;d<=to;d=shift(d,1))dates.push(d);
 const records=new Map(report.chart.map(v=>[v.day,v]));const loaded=new Set(report.coverage.map(v=>v.day));
 const height=width<600?270:310,left=width<600?58:75,right=width<600?42:60,top=30,bottom=55,plotW=width-left-right,plotH=height-top-bottom;
 const days=dates.map(day=>({day,loaded:loaded.has(day),...(records.get(day)||{amount:'0',own_amount:'0',foreign_amount:'0',count:0})}));
 const maxAmount=Math.max(1,...days.map(d=>Number(d.amount)/100)),maxCount=Math.max(1,...days.map(d=>d.count));
 const step=plotW/Math.max(1,days.length),barW=Math.min(38,step*.62),x=i=>left+step*(i+.5),y=n=>top+plotH-(n/maxAmount)*plotH;
 const labelEvery=Math.max(1,Math.ceil(days.length/(width<600?5:12)));
 const axis=new Intl.NumberFormat('ru-RU',{notation:width<600?'compact':'standard',maximumFractionDigits:0});
 // Keep missing dates as gaps; an absent snapshot is never drawn as a real zero.
 let path='';let connected=false;days.forEach((d,i)=>{if(!d.loaded){connected=false;return}path+=(connected?' L':' M')+x(i)+' '+(top+plotH-(d.count/maxCount)*plotH);connected=true});
 const current=hover===null?null:days[hover];
 return <section className="atm-chart" aria-label="Суммы и количество операций по дням">
  <div className="atm-chart-heading"><div><h2>Динамика операций</h2><p>{networks[network].activity}</p></div><div className="atm-legend"><span><i className="own"/>Наши карты</span><span><i className="other"/>Чужие карты</span><span><i className="line"/>Количество операций</span></div></div>
  <div className="atm-chart-readout" aria-live="polite">{current?<><b>{pretty(current.day)}</b>{current.loaded?<><span>{money(current.amount)} {currencyName(currency)}</span><span>{int.format(current.count)} операций</span></>:<span>Данные не собраны</span>}</>:<span>Наведите на день, чтобы посмотреть значения</span>}</div>
  <div ref={plot} className="atm-chart-plot"><svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`Статистика с ${pretty(from)} по ${pretty(to)}, ${currencyName(currency)}`} onMouseLeave={()=>setHover(null)}>
   <defs><linearGradient id="atm-own-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#36e6dc"/><stop offset="100%" stopColor="#0b918b"/></linearGradient><linearGradient id="atm-foreign-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7bcbef"/><stop offset="100%" stopColor="#26769d"/></linearGradient></defs>
   {[0,.25,.5,.75,1].map(v=><g key={v}><line x1={left} x2={width-right} y1={top+plotH-v*plotH} y2={top+plotH-v*plotH} stroke="#1a4b50" strokeDasharray="3 5"/><text x={left-10} y={top+plotH-v*plotH+4} textAnchor="end">{axis.format(Math.round(maxAmount*v))}</text><text x={width-right+10} y={top+plotH-v*plotH+4}>{axis.format(Math.round(maxCount*v))}</text></g>)}
   <text x={left} y={15}>{currencyName(currency)}</text><text x={width-right} y={15} textAnchor="end">операции</text>
   {days.map((d,i)=>{const own=Number(d.own_amount)/100,foreign=Number(d.foreign_amount)/100;return <g key={d.day} onMouseEnter={()=>setHover(i)} onFocus={()=>setHover(i)} tabIndex={0} role="img" aria-label={`${pretty(d.day)}: ${d.loaded?money(d.amount)+' '+currencyName(currency)+', '+d.count+' операций':'нет данных'}`}>
    <rect x={x(i)-step/2} y={top} width={step} height={plotH} fill={hover===i?'#ffffff09':'transparent'}/>
    {d.loaded?<><rect x={x(i)-barW/2} y={y(own)} width={barW} height={plotH*own/maxAmount} rx="2" fill="url(#atm-own-fill)"/><rect x={x(i)-barW/2} y={y(own+foreign)} width={barW} height={plotH*foreign/maxAmount} rx="2" fill="url(#atm-foreign-fill)"/></>:<circle cx={x(i)} cy={top+plotH-4} r="2" fill="#53767a"/>}
    {(i%labelEvery===0||i===days.length-1)&&<text x={x(i)} y={height-25} textAnchor="middle">{shortDay(d.day)}</text>}
   </g>})}
   <path d={path} fill="none" stroke="#f0fdfa" strokeWidth="2" strokeDasharray="5 5" pointerEvents="none"/>
  </svg></div>
 </section>;
}

export function ATMReport({network='atms'}){
 const config=networks[network];
 const today=bankToday();const[from,setFrom]=useState(shift(today,-7)),[to,setTo]=useState(shift(today,-1));
 const[currency,setCurrency]=useState('972'),[atm,setATM]=useState(''),[page,setPage]=useState(1);
 const[report,setReport]=useState(null),[loading,setLoading]=useState(false),[collecting,setCollecting]=useState(false),[error,setError]=useState(''),[notice,setNotice]=useState('');
 const seq=useRef(0),alive=useRef(true);const valid=from&&to&&from<=to&&to<=today;
 const load=useCallback(async(silent=false)=>{
  if(!valid)return;const request=++seq.current;if(!silent)setLoading(true);
  try{const q=new URLSearchParams({from,to,currency,atmId:atm,page:String(page),limit:'100'});const data=await api(network,'/report?'+q);if(alive.current&&request===seq.current){setReport(data);setError('')}}
  catch(e){if(alive.current&&request===seq.current)setError(e.message)}finally{if(alive.current&&request===seq.current)setLoading(false)}
 },[from,to,currency,atm,page,valid,network]);
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;seq.current++}},[]);
 useEffect(()=>{seq.current++;setPage(1);setNotice('');setReport(null);setLoading(false)},[from,to,currency,atm]);
 useEffect(()=>{const id=setTimeout(()=>load(),180);return()=>clearTimeout(id)},[load]);
 const active=report?.jobs.filter(j=>j.state==='pending'||j.state==='running')||[];
 useEffect(()=>{if(!active.length)return;const timer=setInterval(()=>load(true),3500);return()=>clearInterval(timer)},[active.length,load]);
 async function collect(force){if(!valid||collecting)return;setCollecting(true);setError('');setNotice('');try{const result=await api(network,'/collect',{method:'POST',body:JSON.stringify({from,to,force})});setNotice(result.queued?`В очереди: ${int.format(result.queued)} дней. Данные будут появляться по мере сбора.`:active.length?'Сбор уже выполняется.':force?'Обновление уже запущено.':'Все дни выбранного периода уже загружены.');await load(true)}catch(e){setError(e.message)}finally{if(alive.current)setCollecting(false)}}
 const failures=report?.jobs.filter(j=>j.state==='error')||[],summary=report?.summary,covered=report?.coverage.length||0;
 const dayCount=valid?Math.round((new Date(to+'T12:00Z')-new Date(from+'T12:00Z'))/86400000)+1:0;
 const cards=summary?[['Сумма операций',summary.amount,`${int.format(summary.count)} операций`],['Наши карты',summary.own_amount,`${int.format(summary.own_count)} операций`],['Чужие карты',summary.foreign_amount,`${int.format(summary.foreign_count)} операций`],['Комиссия',summary.commission,'По рассчитанным операциям']]:[];
 return <div className="atm-report">
  <div className="atm-intro"><div><h2>{config.title}</h2><p>{config.description}</p></div><span className="atm-schedule"><i/>Автосбор · ежедневно в 03:00</span></div>
  <div className="atm-filters">
   <label>Дата с<input aria-label="Дата с" type="date" value={from} max={to||today} onChange={e=>setFrom(e.target.value)}/></label>
   <label>Дата по<input aria-label="Дата по" type="date" value={to} min={from} max={today} onChange={e=>setTo(e.target.value)}/></label>
   <label>Валюта<select aria-label="Валюта" value={currency} onChange={e=>setCurrency(e.target.value)}>{[...new Set(['972',...(report?.currencies||[]),currency])].map(v=><option key={v} value={v}>{currencyName(v)}</option>)}</select></label>
   <label>{config.terminal}<select aria-label={config.terminal} value={atm} onChange={e=>setATM(e.target.value)}><option value="">Вся сеть</option>{Array.from({length:config.count},(_,i)=>String(config.first+i)).map(id=><option key={id}>{id}</option>)}</select></label>
   <div className="atm-filter-actions"><button className="atm-primary" disabled={!valid||collecting} onClick={()=>collect(false)}>{collecting?'Постановка в очередь…':'Получить данные'}</button><button disabled={!valid||collecting} onClick={()=>collect(true)}>↻ Обновить вручную</button></div>
  </div>
  {!valid&&<div className="atm-alert error">Укажите корректный период без будущих дат.</div>}
  {error&&<div className="atm-alert error" role="alert">{error}<button onClick={()=>load()}>Повторить</button></div>}
  {notice&&<div className="atm-alert" role="status">{notice}</div>}
  {report&&<>
   <div className="atm-status"><span>{loading?'Обновление…':`Собрано ${covered} из ${dayCount} дней`}{report.updated_at&&` · обновлено ${new Date(report.updated_at).toLocaleString('ru-RU',{timeZone:'Asia/Dushanbe'})}`}</span><span>{currencyName(currency)} · суммы в основной единице валюты</span></div>
   {active.length>0&&<div className="atm-progress" role="status"><div><b>Собираем статистику</b><span>{active.find(j=>j.state==='running')?pretty(active.find(j=>j.state==='running').day):'Подготовка следующего дня'} · осталось {active.length} дней</span></div><progress max={dayCount} value={Math.max(0,dayCount-active.length-failures.length)}/><p>Сбор идет по дням с паузой 9 секунд. Можно оставить страницу — очередь продолжит работу.</p></div>}
   {!!report.missing.length&&<div className="atm-alert">{active.length?'Итоги дополняются по мере загрузки.':`Нет данных за ${report.missing.length} дней. Нажмите «Получить данные».`} Общие суммы рассчитаны только по загруженным дням.</div>}
   {failures.length>0&&<div className="atm-alert error" role="alert">Не удалось собрать {failures.length} дней. {failures.slice(0,3).map(j=>pretty(j.day)).join(', ')}. Сохраненные итоги не изменены. Нажмите «Обновить вручную», чтобы повторить сбор.</div>}
   {!!report.coverage.filter(d=>!d.final).length&&<div className="atm-provisional">Предварительные дни будут повторно собраны после 03:00 следующего дня.</div>}
   <div className="atm-metrics">{cards.map(([title,value,detail])=><article key={title}><span>{title}</span><strong>{money(value)}<small>{currencyName(currency)}</small></strong><p>{detail}</p></article>)}</div>
   <Chart report={report} from={from} to={to} currency={currency} network={network}/>
   <section className="atm-table-section"><div className="atm-table-heading"><div><h2>{config.table}</h2><p>{config.row}</p></div><span>{int.format(report.total)} строк</span></div>
   <div className="atm-table-scroll" tabIndex={0} aria-label={config.tableLabel}><table><colgroup>{[8,8,18,11,8,8,8,9,11,11].map((width,i)=><col key={i} style={{width:width+'%'}}/>)}</colgroup><thead><tr>{['Дата','ATMID','Местонахождение','Сумма операций','Количество операций','Наши карты, операций','Чужие карты, операций','Комиссия','Сумма по нашим картам','Сумма по чужим картам'].map(v=><th key={v}>{v}</th>)}</tr></thead><tbody>{report.items.map(row=><tr key={row.day+row.atm_id+row.currency}><td>{pretty(row.day)}</td><td className="atm-id">{row.atm_id}</td><td className="atm-location">{row.location||'—'}</td><td>{money(row.amount)}</td><td>{int.format(row.count)}</td><td>{int.format(row.own_count)}</td><td>{int.format(row.foreign_count)}</td><td>{money(row.commission)}</td><td>{money(row.own_amount)}</td><td>{money(row.foreign_amount)}</td></tr>)}</tbody></table></div>
   {!report.items.length&&<div className="atm-empty">{report.missing.length?'За выбранный период данные еще не собраны.':'Операций в выбранной валюте нет.'}</div>}
   <div className="atm-pagination"><span>Суммы указаны в {currencyName(currency)}; валюты не смешиваются.</span><div><button disabled={page<=1||loading} onClick={()=>setPage(v=>v-1)}>Назад</button><span>{page} / {Math.max(1,Math.ceil(report.total/100))}</span><button disabled={page*100>=report.total||loading} onClick={()=>setPage(v=>v+1)}>Далее</button></div></div>
   </section>
   <p className="atm-footnote">Комиссия по операциям, где валюты сумм различаются, не рассчитывается.{summary.excluded_fees>0&&` В выбранных итогах: ${int.format(summary.excluded_fees)} таких операций.`}</p>
  </>}
  {!report&&!error&&<div className="atm-empty" role="status">{loading?'Загрузка сохраненной статистики…':'Выберите период'}</div>}
 </div>;
}
function ReportsShell(){
 const[section,setSection]=useState(()=>['atms','pvn'].includes(location.hash.slice(1))?location.hash.slice(1):'cards');
 useEffect(()=>{document.title=section==='cards'?'Отчеты · Activ Daily':networks[section].label+' · Отчеты · Activ Daily'},[section]);
 function select(value){setSection(value);history.replaceState(null,'',location.pathname+location.search+(value==='cards'?'':'#'+value))}
 return <section className="daily-report-shell"><h1>Отчеты</h1><nav className="atm-report-tabs" aria-label="Разделы отчетов"><button aria-current={section==='cards'?'page':undefined} onClick={()=>select('cards')}>Карты</button><button aria-current={section==='atms'?'page':undefined} onClick={()=>select('atms')}>Банкоматы</button><button aria-current={section==='pvn'?'page':undefined} onClick={()=>select('pvn')}>ПВН</button></nav>{section==='cards'?<><CardPortfolio/><daily-card-turnover-report/></>:<ATMReport key={section} network={section}/>}</section>;
}
if(!customElements.get('daily-operator-report-shell'))customElements.define('daily-operator-report-shell',class extends HTMLElement{
 connectedCallback(){if(!this._root){this._root=createRoot(this);this._root.render(<ReportsShell/>)}}
 disconnectedCallback(){queueMicrotask(()=>{if(!this.isConnected&&this._root){this._root.unmount();this._root=null}})}
});
