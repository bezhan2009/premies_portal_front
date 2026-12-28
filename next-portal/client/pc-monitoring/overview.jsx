import {useState} from 'react';
import css from './page.module.css';
import {DEVICE_STATES,DIRECTIONS,KINDS,LEVELS,ago,compact,number,percent,plural,useLoad,when} from './api';
import {Button,Empty,LinkButton,Loaded,Notice,Panel,Segments,Table,Tag,Text,cx} from './ui';
import {MinuteChart} from './charts';

const COMPARE={norm:['good','В норме'],high:['bad','Выше обычного'],low:['warn','Ниже обычного']};

// A figure of the last hour next to what is usual for this hour.
export function Compared({value,share}){
  const show=share?percent:compact;
  const mark=COMPARE[value.status];
  return <span title={value.p1!=null?'Привычный коридор: '+show(value.p1)+' – '+show(value.p99):undefined}>
    <b>{show(value.value)}</b><small>{value.median!=null?'обычно '+show(value.median):'нормы ещё нет'}</small>
    {mark&&value.status!=='norm'&&<Tag tone={mark[0]}>{mark[1]}</Tag>}
  </span>;
}

export function sourceState(source,now){
  const fresh=source.last_ok_at&&new Date(now)-new Date(source.last_ok_at)<5*60000;
  if(!source.last_poll_at)return {bad:true,text:'Опрос процессинга ещё не начался'};
  if(!fresh)return {bad:true,text:'Процессинг не отвечает, последний ответ '+ago(source.last_ok_at,new Date(now))};
  return {bad:false,text:'Данные на '+when(source.covered_to||source.last_ok_at,'time')};
}

const size=bytes=>bytes>=1e9?number(bytes/1e9)+' ГБ':number(bytes/1e6)+' МБ';
const tones={norm:'good',deviation:'bad',silence:'warn',repair:'soft',idle:''};
const order=['deviation','silence','norm','repair','idle'];

export default function Overview({source,openObject,go}){
  const [state,setState]=useState('all');
  const [search,setSearch]=useState('');
  return <Loaded source={source}>{data=>{
    const hourOps=data.minutes.reduce((sum,point)=>sum+point.approved+point.declined,0);
    const open=Object.values(data.open).reduce((sum,n)=>sum+n,0);
    const history=data.history;
    const words=search.trim().toLowerCase();
    const devices=data.devices.filter(item=>(state==='all'?item.state!=='idle'||words:item.state===state)&&(!words||[item.atm_id,item.title,item.city,item.address,item.partner].join(' ').toLowerCase().includes(words)))
      .sort((a,b)=>order.indexOf(a.state)-order.indexOf(b.state)||b.today-a.today);
    return <div className={css.stack}>
      {history.done<history.wanted&&<Notice kind="info">Загружается история за год: готово {plural(history.done,'день','дня','дней')} из {number(history.wanted)}{history.oldest?', самый ранний день '+history.oldest.split('-').reverse().join('.'):''}. {history.done<10?'Пока дней мало, нормы не рассчитаны и правила отклонений молчат.':'Нормы уточняются с каждым загруженным днём.'}{history.failed>0?' Не загрузились с первого раза: '+number(history.failed)+', попробуем снова.':''}</Notice>}
      {data.source.last_error&&sourceState(data.source,data.now).bad&&<Notice>{data.source.last_error}</Notice>}
      <div className={css.tiles}>
        <div className={css.tile}><span>Операций за час</span><strong>{number(hourOps)}</strong><small>{number(hourOps/60)} в минуту</small></div>
        <button type="button" className={css.tile} onClick={()=>go('alerts')}><span>Открытые уведомления</span><strong>{number(open)}</strong><small>{open?Object.keys(LEVELS).filter(level=>data.open[level]).map(level=>LEVELS[level].toLowerCase()+': '+data.open[level]).join(', '):'всё разобрано'}</small></button>
        <button type="button" className={css.tile} onClick={()=>go('alerts',{trial:'yes'})}><span>Сработало в пробном режиме</span><strong>{number(data.trial)}</strong><small>сотрудникам не отправлено</small></button>
        <div className={css.tile}><span>Устройства с отклонением</span><strong>{number((data.states.deviation||0)+(data.states.silence||0))}</strong><small>молчат: {number(data.states.silence||0)}, в норме: {number(data.states.norm||0)}</small></div>
        <div className={css.tile}><span>История операций</span><strong>{plural(history.done,'день','дня','дней')}</strong><small>{compact(history.records)} записей, {size(history.bytes)}</small></div>
      </div>
      <Panel title="Последний час по минутам" note="Все операции, которые вернул процессинг"><MinuteChart points={data.minutes}/></Panel>
      <Panel title="Каналы" note="Последние 60 минут в сравнении с таким же часом обычного дня">
        <Table rows={data.channels} rowKey={row=>row.id} onRow={row=>openObject('channel',row.id)} empty="Операций за последний час не было" columns={[
          {title:'Канал',show:row=><LinkButton onClick={()=>openObject('channel',row.id)}>{row.name}</LinkButton>},
          {title:'Успешных операций',end:true,show:row=><Compared value={row.count}/>},
          {title:'Сумма, сомони',end:true,show:row=><Compared value={row.amount}/>},
          {title:'Доля отказов',end:true,show:row=>row.attempts?<Compared value={row.declines} share/>:'—'},
        ]}/>
      </Panel>
      <Panel title="Устройства" note="Банкоматы, ПВН, терминалы банка и партнёров">
        <div className={css.filters}>
          <Segments label="Состояние" value={state} onChange={setState} options={[['all','Работающие'],...order.filter(key=>data.states[key]).map(key=>[key,DEVICE_STATES[key]+' '+data.states[key]])]}/>
          <Text label="Поиск" type="search" placeholder="Номер, город или адрес" value={search} onChange={setSearch}/>
        </div>
        {devices.length?<div className={css.devices}>{devices.slice(0,240).map(item=><button type="button" key={item.atm_id} className={css.device} onClick={()=>openObject('device',item.atm_id)} title={[item.title,item.city,item.address].filter(Boolean).join(', ')}>
          <header>{item.atm_id}<Tag tone={tones[item.state]}>{DEVICE_STATES[item.state]}</Tag></header>
          <span>{KINDS[item.kind]||item.kind}: {number(item.hour)} за час, {number(item.today)} сегодня</span>
          <span>{[item.city,item.address].filter(Boolean).join(', ')||item.title||'адрес не указан'}</span>
        </button>)}</div>:<Empty>Таких устройств нет</Empty>}
      </Panel>
    </div>;
  }}</Loaded>;
}

export function Types({poll,openObject}){
  const source=useLoad('/types',poll);
  const [search,setSearch]=useState('');
  const [sort,setSort]=useState('hour');
  return <Loaded source={source}>{rows=>{
    const words=search.trim().toLowerCase();
    const values={hour:row=>row.hour.value,today:row=>row.today,year:row=>row.year,amount:row=>row.year_amount,odd:row=>row.hour.status==='high'||row.hour.status==='low'?1e12+row.hour.value:row.hour.value};
    const list=rows.filter(row=>!words||(row.code+' '+row.name+' '+row.class).toLowerCase().includes(words)).sort((a,b)=>values[sort](b)-values[sort](a)||a.code-b.code);
    return <Panel title="Типы операций" note="Каждую минуту количество за последний час сравнивается со средним и привычным значением для этого часа. Статистика хранится за год по каждому типу.">
      <div className={css.filters}>
        <Text label="Поиск" type="search" placeholder="Код или название" value={search} onChange={setSearch}/>
        <Segments label="Порядок" value={sort} onChange={setSort} options={{hour:'За час',odd:'Сначала отклонения',today:'Сегодня',year:'За год',amount:'По сумме'}}/>
      </div>
      <Table rows={list} rowKey={row=>row.code} onRow={row=>openObject('type',String(row.code))} empty={rows.length?'Ничего не найдено':'Операций ещё нет: загрузка только началась'} columns={[
        {title:'Тип операции',wrap:true,show:row=><><LinkButton onClick={()=>openObject('type',String(row.code))}>{row.code} {row.name||'без названия'}</LinkButton><small>{row.class}{row.direction!=='none'&&', '+DIRECTIONS[row.direction]?.toLowerCase()}</small></>},
        {title:'За час',end:true,show:row=><Compared value={row.hour}/>},
        {title:'В среднем за такой час',end:true,hint:'Среднее арифметическое за год для этого часа и вида дня',show:row=>number(row.mean)},
        {title:'Сумма за час, сомони',end:true,show:row=><Compared value={row.hour_amount}/>},
        {title:'Сегодня',end:true,show:row=><>{number(row.today)}<small>за 30 дней {compact(row.month)}</small></>},
        {title:'За год',end:true,show:row=><>{compact(row.year)}{row.year_declined>0&&<small>отказов {compact(row.year_declined)}</small>}</>},
        {title:'Сумма за год, сомони',end:true,show:row=><>{compact(row.year_amount)}{row.no_rate>0&&<small title="Для валюты этих операций нет курса, поэтому в сумму они не вошли">без курса {compact(row.no_rate)}</small>}</>},
      ]}/>
    </Panel>;
  }}</Loaded>;
}
