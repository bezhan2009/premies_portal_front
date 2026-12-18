import React, {useEffect,useRef,useState} from 'react';
import './card-portfolio.css';

const URL_PORTFOLIO='http://10.65.10.20:7575/premies/cards/portfolio';
const int=new Intl.NumberFormat('ru-RU');
const monthName=new Intl.DateTimeFormat('ru-RU',{month:'long',year:'numeric',timeZone:'UTC'});
const full=month=>monthName.format(new Date(month+'-15T00:00:00Z'));
const short=month=>month.slice(5)+'.'+month.slice(2,4);
const pretty=day=>day.split('-').reverse().join('.');
function next(month){const[y,m]=month.split('-').map(Number);return m===12?`${y+1}-01`:`${y}-${String(m+1).padStart(2,'0')}`}
// The load lists every card, so a month without rows is a real zero.
export function fillMonths(rows,last){
 if(!rows.length)return[];const counts=new Map(rows.map(r=>[r.month,r.count])),out=[],end=rows.at(-1).month>last?rows.at(-1).month:last;
 for(let m=rows[0].month;m<=end;m=next(m))out.push({month:m,count:counts.get(m)||0});return out;
}
export function ceiling(max){if(max<=4)return 4;const power=10**Math.floor(Math.log10(max));return[1,2,4,5,10].map(n=>n*power).find(n=>n>=max)}

function Line({rows}){
 const plot=useRef(null),[width,setWidth]=useState(1120),[hover,setHover]=useState(null);
 useEffect(()=>{const o=new ResizeObserver(([e])=>setWidth(Math.max(280,Math.floor(e.contentRect.width))));o.observe(plot.current);return()=>o.disconnect()},[]);
 const narrow=width<600,height=narrow?250:290,left=narrow?46:62,right=18,top=18,bottom=38,w=width-left-right,h=height-top-bottom;
 const max=ceiling(Math.max(...rows.map(r=>r.count)));
 const x=i=>rows.length===1?left+w/2:left+w*i/(rows.length-1),y=n=>top+h-h*n/max;
 const every=Math.max(1,Math.ceil(rows.length/(narrow?5:12)));
 const current=hover===null?null:rows[hover];
 const pick=e=>{const box=e.currentTarget.getBoundingClientRect(),px=(e.clientX-box.left)*width/box.width;setHover(Math.max(0,Math.min(rows.length-1,Math.round((px-left)/w*(rows.length-1)))))};
 const keys=e=>{const i=hover??rows.length-1;const to={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:rows.length-1}[e.key];if(to===undefined)return;e.preventDefault();setHover(Math.max(0,Math.min(rows.length-1,to)))};
 return <>
  <div className="atm-chart-readout" aria-live="polite">{current?<><b>{full(current.month)}</b><span>Открыто карт: {int.format(current.count)}</span></>:<span>Наведите на месяц, чтобы посмотреть количество</span>}</div>
  <div ref={plot} className="atm-chart-plot"><svg viewBox={`0 0 ${width} ${height}`} role="img" tabIndex={0} aria-label={`Открытые карты по месяцам: ${full(rows[0].month)} — ${full(rows.at(-1).month)}`}
   onPointerMove={pick} onPointerLeave={()=>setHover(null)} onKeyDown={keys} onBlur={()=>setHover(null)}>
   <rect x={left} y={top} width={w} height={h} fill="transparent"/>
   {[0,.25,.5,.75,1].map(v=><g key={v}><line x1={left} x2={width-right} y1={y(max*v)} y2={y(max*v)} stroke="#1a4b50"/><text x={left-10} y={y(max*v)+4} textAnchor="end">{int.format(max*v)}</text></g>)}
   {rows.map((r,i)=>(rows.length-1-i)%every===0&&<text key={r.month} x={x(i)} y={height-12} textAnchor={i===rows.length-1&&i?'end':'middle'}>{short(r.month)}</text>)}
   <path className="card-portfolio-line" d={rows.map((r,i)=>(i?'L':'M')+x(i)+' '+y(r.count)).join(' ')} fill="none" stroke="#33cfc4" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round"/>
   {rows.length===1&&<circle cx={x(0)} cy={y(rows[0].count)} r="4" fill="#33cfc4"/>}
   {current&&<g pointerEvents="none"><line x1={x(hover)} x2={x(hover)} y1={top} y2={top+h} stroke="#8fb9bd"/><circle cx={x(hover)} cy={y(current.count)} r="5" fill="#33cfc4" stroke="#0a3037" strokeWidth="2"/></g>}
  </svg></div>
 </>;
}

export default function CardPortfolio(){
 const[data,setData]=useState(null),[error,setError]=useState(''),[attempt,setAttempt]=useState(0);
 useEffect(()=>{
  const c=new AbortController();setError('');
  fetch(URL_PORTFOLIO,{cache:'no-store',signal:c.signal,headers:{Authorization:`Bearer ${localStorage.getItem('access_token')}`}})
   .then(async r=>{const body=await r.json().catch(()=>({}));if(!r.ok)throw new Error(body.error||`Не удалось загрузить статистику по всем картам (${r.status})`);return body})
   .then(body=>{if(!c.signal.aborted)setData(body)}).catch(e=>{if(!c.signal.aborted)setError(e.message)});
  return()=>c.abort();
 },[attempt]);
 const rows=data?fillMonths(data.months,data.month):[];
 return <section className="card-portfolio" aria-label="Статистика по всем картам">
  <div className="card-portfolio-heading"><div><h2>Все карты</h2><p>{data?.as_of?`Последняя загрузка за ${full(data.month)}: ${data.oldest_as_of===data.as_of?pretty(data.as_of):`${pretty(data.oldest_as_of)} — ${pretty(data.as_of)}`}. Фильтры ниже на этот блок не влияют.`:'По последней загрузке текущего месяца. Фильтры ниже на этот блок не влияют.'}</p></div></div>
  {error&&<div className="atm-alert error" role="alert">{error}<button type="button" onClick={()=>setAttempt(n=>n+1)}>Повторить</button></div>}
  {!data&&!error&&<div className="atm-empty" role="status">Загружаем статистику по всем картам…</div>}
  {data&&!data.loaded_branches&&<div className="atm-alert" role="status">Данные за {full(data.month)} ещё не загружены из АБС.</div>}
  {data&&data.loaded_branches>0&&<>
   {data.loaded_branches<data.branches&&<div className="atm-alert" role="status">Загружено филиалов: {data.loaded_branches} из {data.branches}. Итоги неполные.</div>}
   <div className="atm-metrics card-portfolio-metrics">
    <article><span>Всего карт</span><strong>{int.format(data.total)}</strong></article>
    <article><span>Открыто за {full(data.month)}</span><strong>{int.format(data.opened_this_month)}</strong></article>
   </div>
   {rows.length>0&&<section className="atm-chart"><div className="atm-chart-heading"><div><h2>Открытие карт по месяцам</h2><p>Количество карт по дате открытия, все филиалы и виды карт. {full(data.month)} — неполный месяц</p></div></div><Line rows={rows}/></section>}
   {data.undated>0&&<p className="atm-footnote">Без корректной даты открытия: {int.format(data.undated)}. Эти карты входят в общее количество, но не в график.</p>}
   {data.card_types.length>0&&<div className="card-portfolio-types"><h3>По видам карт</h3><ul>{data.card_types.map(t=><li key={t.card_type}><span>{t.card_type||'Без вида'}</span><b>{int.format(t.count)}</b></li>)}</ul></div>}
  </>}
 </section>;
}
