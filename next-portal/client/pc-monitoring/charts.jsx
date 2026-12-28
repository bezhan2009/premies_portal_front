import {useEffect,useId,useRef,useState} from 'react';
import css from './page.module.css';
import {compact,day,metricValue,number,when} from './api';
import {Button,Empty,Table} from './ui';

const H=200,top=10,bottom=24,left=48,right=12;

// The real width of the container, so that text and lines are never stretched.
function useWidth(){
  const box=useRef();
  const [width,setWidth]=useState(720);
  useEffect(()=>{
    const watch=new ResizeObserver(([entry])=>setWidth(Math.max(280,Math.round(entry.contentRect.width))));
    watch.observe(box.current);
    return()=>watch.disconnect();
  },[]);
  return [box,width];
}
function ticks(max,share){
  if(share)max=Math.max(max,.05);
  if(!(max>0))return [0,1];
  const rough=max/4,power=10**Math.floor(Math.log10(rough));
  let step=[1,2,2.5,5,10].map(n=>n*power).find(n=>n>=rough);
  if(!share)step=Math.max(1,step);
  const out=[];
  for(let value=0;value<max+step*.999;value+=step)out.push(+value.toFixed(6));
  return out;
}

function Frame({legend,label,columns,rows,children,note}){
  const [table,setTable]=useState(false);
  return <figure className={css.chart} aria-label={label}>
    <figcaption>
      <span className={css.legend}>{legend?.map(([kind,name])=><span key={name}><i className={css['key_'+kind]}/>{name}</span>)}</span>
      <Button kind="ghost" onClick={()=>setTable(!table)} aria-pressed={table}>{table?'Графиком':'Таблицей'}</Button>
    </figcaption>
    {table?<Table columns={columns} rows={rows} sticky/>:children}
    {note&&<p className={css.chartNote}>{note}</p>}
  </figure>;
}

// Shared axes, crosshair and tooltip. The nearest position is found by the pointer or by arrows.
function Plot({count,max,share,axis,position,marks,tip,label}){
  const [box,width]=useWidth();
  const [active,setActive]=useState(null);
  const scale=ticks(max,share),limit=scale.at(-1);
  const inner=width-left-right;
  const x=index=>left+(position==='band'?(index+.5)*inner/count:count<2?inner/2:index*inner/(count-1));
  const y=value=>top+(H-top-bottom)*(1-value/limit);
  const find=event=>{
    const place=(event.clientX-event.currentTarget.getBoundingClientRect().left-left)/inner;
    setActive(Math.min(count-1,Math.max(0,position==='band'?Math.floor(place*count):Math.round(place*(count-1)))));
  };
  const keys=event=>{
    const step={ArrowLeft:-1,ArrowRight:1}[event.key];
    if(event.key==='Escape')setActive(null);
    if(!step)return;
    event.preventDefault();
    setActive(old=>Math.min(count-1,Math.max(0,(old??(step>0?-1:count))+step)));
  };
  const gap=Math.max(1,Math.ceil(count/Math.max(2,Math.floor(inner/64))));
  return <div ref={box} className={css.plot}>
    <svg width={width} height={H} role="img" aria-label={label} tabIndex={0} onPointerMove={find} onPointerLeave={()=>setActive(null)} onKeyDown={keys} onBlur={()=>setActive(null)}>
      {scale.map(value=><g key={value}><line x1={left} x2={width-right} y1={y(value)} y2={y(value)} className={css.grid}/><text x={left-8} y={y(value)+4} textAnchor="end">{share?Math.round(value*1000)/10+'%':compact(value)}</text></g>)}
      {Array.from({length:count},(_,index)=>index%gap===0&&<text key={index} x={x(index)} y={H-6} textAnchor={index===0&&position!=='band'?'start':'middle'}>{axis(index)}</text>)}
      {active!=null&&(position==='band'
        ?<rect x={x(active)-inner/count/2} y={top} width={inner/count} height={H-top-bottom} className={css.hoverBand}/>
        :<line x1={x(active)} x2={x(active)} y1={top} y2={H-bottom} className={css.crosshair}/>)}
      {marks({x,y,zero:y(0),band:inner/count,active})}
    </svg>
    {active!=null&&<div className={css.tooltip} style={x(active)>width/2?{right:width-x(active)+12}:{left:x(active)+12}}>{tip(active)}</div>}
  </div>;
}
function Tip({title,rows}){
  return <><strong className={css.tipTitle}>{title}</strong>{rows.filter(Boolean).map(([kind,name,value])=><span key={name}><i className={css['key_'+kind]}/><b>{value}</b> {name}</span>)}</>;
}
const rounded=(x,y,width,height,radius)=>height<=0?'':`M${x} ${y+height}V${y+Math.min(radius,height)}q0 ${-Math.min(radius,height)} ${Math.min(radius,width/2)} ${-Math.min(radius,height)}h${Math.max(0,width-2*Math.min(radius,width/2))}q${Math.min(radius,width/2)} 0 ${Math.min(radius,width/2)} ${Math.min(radius,height)}V${y+height}Z`;

export function MinuteChart({points}){
  const max=Math.max(1,...points.map(point=>point.approved+point.declined));
  return <Frame label="Операции по минутам за последний час" legend={[['main','Успешные'],['second','Отказы']]} rows={[...points].reverse()} columns={[
    {title:'Время',show:row=>when(row.at,'time')},{title:'Успешные',end:true,show:row=>number(row.approved)},{title:'Отказы',end:true,show:row=>number(row.declined)}]}>
    <Plot label="Операции по минутам" count={points.length} max={max} position="band" axis={index=>when(points[index].at,'time')}
      tip={index=><Tip title={when(points[index].at,'time')} rows={[['main','успешных',number(points[index].approved)],['second','отказов',number(points[index].declined)]]}/>}
      marks={({x,y,zero,band})=>points.map((point,index)=>{
        const width=Math.max(1.5,Math.min(24,band-2)),start=x(index)-width/2,high=y(point.approved);
        const gap=point.approved&&point.declined?2:0;
        return <g key={point.at}><path d={rounded(start,high,width,zero-high,point.declined?0:3)} className={css.fillMain}/><path d={rounded(start,y(point.approved+point.declined)-gap,width,y(point.approved)-y(point.approved+point.declined),3)} className={css.fillSecond}/></g>;
      })}/>
  </Frame>;
}

// Today by hour over the usual corridor for this kind of day.
export function NormChart({hours,metric,dayType,now}){
  const share=/share/.test(metric);
  if(!hours.length)return <Empty>Нет данных по часам</Empty>;
  const normed=hours.some(hour=>hour.median!=null);
  const max=Math.max(share?.05:1,...hours.flatMap(hour=>[hour.value||0,hour.p99||0]));
  const current=now==null?-1:now;
  const known=hours.filter(hour=>hour.value!=null&&hour.hour!==current);
  const line=(list,key,{x,y})=>list.map((hour,index)=>(index?'L':'M')+x(hour.hour)+' '+y(hour[key])).join('');
  const withNorm=hours.filter(hour=>hour.median!=null);
  const span=hour=>String(hour).padStart(2,'0')+':00–'+String(hour+1).padStart(2,'0')+':00';
  return <Frame label="Сегодня по часам в сравнении с нормой" legend={[['main','Сегодня'],normed&&['norm','Обычно (медиана)'],normed&&['band','Привычный коридор, от P1 до P99']].filter(Boolean)}
    note={(normed?'Норма для дня: '+dayType+'. ':'Нормы ещё нет: для неё нужно не меньше 10 таких часов в истории. ')+(current>=0?'Текущий час неполный и показан точкой.':'')}
    rows={hours} columns={[{title:'Час',show:row=>span(row.hour)},{title:'Сегодня',end:true,show:row=>metricValue(metric,row.value)},{title:'Обычно',end:true,show:row=>metricValue(metric,row.median)},{title:'P1',end:true,show:row=>metricValue(metric,row.p1)},{title:'P99',end:true,show:row=>metricValue(metric,row.p99)}]}>
    <Plot label="Сегодня по часам" count={24} max={max} share={share} axis={index=>String(index).padStart(2,'0')}
      tip={index=>{const hour=hours[index];return <Tip title={span(index)+(index===current?', идёт':'')} rows={[['main','сегодня',metricValue(metric,hour.value)],hour.median!=null&&['norm','обычно',metricValue(metric,hour.median)],hour.median!=null&&['band','коридор',metricValue(metric,hour.p1)+' – '+metricValue(metric,hour.p99)]]}/>;}}
      marks={scale=><>
        {withNorm.length>1&&<><path className={css.band} d={line(withNorm,'p99',scale)+[...withNorm].reverse().map(hour=>'L'+scale.x(hour.hour)+' '+scale.y(hour.p1)).join('')+'Z'}/><path className={css.norm} d={line(withNorm,'median',scale)}/></>}
        {known.length>1&&<path className={css.line} d={line(known,'value',scale)}/>}
        {(scale.active!=null?[hours[scale.active]]:[known.at(-1),hours[current]]).filter(hour=>hour?.value!=null).map(hour=><circle key={hour.hour} cx={scale.x(hour.hour)} cy={scale.y(hour.value)} r={hour.hour===current?5:4} className={hour.hour===current?css.dotOpen:css.dot}/>)}
      </>}/>
  </Frame>;
}

export function DaysChart({days,field='approved',label}){
  if(!days.length)return <Empty>За этот период операций нет</Empty>;
  const max=Math.max(1,...days.map(item=>item[field]));
  const area=useId();
  return <Frame label={label} rows={[...days].reverse()} columns={[{title:'День',show:row=>day(row.day)},{title:'Успешные',end:true,show:row=>number(row.approved)},{title:'Отказы',end:true,show:row=>number(row.declined)},{title:'Сумма, сомони',end:true,show:row=>number(row.amount)}]}>
    <Plot key={area} label={label} count={days.length} max={max} axis={index=>day(days[index].day).slice(0,5)}
      tip={index=><Tip title={day(days[index].day)} rows={[['main','успешных',number(days[index].approved)],['second','отказов',number(days[index].declined)],['none','сомони',number(days[index].amount)]]}/>}
      marks={({x,y,zero,active})=>{
        const line=days.map((item,index)=>(index?'L':'M')+x(index)+' '+y(item[field])).join('');
        return <><path d={line+'L'+x(days.length-1)+' '+zero+'L'+x(0)+' '+zero+'Z'} className={css.wash}/><path d={line} className={css.line}/>{active!=null&&<circle cx={x(active)} cy={y(days[active][field])} r={4} className={css.dot}/>}</>;
      }}/>
  </Frame>;
}

export function BacktestChart({days}){
  if(!days?.length)return null;
  const max=Math.max(1,...days.map(item=>item.count));
  return <Frame label="Уведомлений в день на истории" rows={[...days].reverse()} columns={[{title:'День',show:row=>day(row.day)},{title:'Уведомлений',end:true,show:row=>number(row.count)}]}>
    <Plot label="Уведомлений в день" count={days.length} max={max} position="band" axis={index=>day(days[index].day).slice(0,5)}
      tip={index=><Tip title={day(days[index].day)} rows={[['main','уведомлений',number(days[index].count)]]}/>}
      marks={({x,y,zero,band})=>days.map((item,index)=>{const width=Math.max(1.5,Math.min(24,band-2));return <path key={item.day} d={rounded(x(index)-width/2,y(item.count),width,zero-y(item.count),3)} className={css.fillMain}/>;})}/>
  </Frame>;
}
