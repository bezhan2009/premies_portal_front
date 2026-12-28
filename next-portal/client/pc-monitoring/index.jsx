import {useCallback,useEffect,useMemo,useRef,useState} from 'react';
import {useLocation,useNavigate} from '../Navigation';
import css from './page.module.css';
import {ROLES,number,useLoad} from './api';
import {Button,Loaded,cx} from './ui';
import Overview,{Types,sourceState} from './overview';
import Alerts,{AlertSheet,ObjectSheet} from './alerts';
import Rules from './rules';
import Directories from './directories';
import {Audit,Reports,Settings} from './settings';

const TABS=[['overview','Обзор'],['types','Типы операций'],['alerts','Уведомления'],['rules','Правила'],['directories','Справочники'],['reports','Отчёты'],['settings','Настройки',[62,63,64,65]],['audit','Журнал',[64,65]]];
const noFilters={status:'open',level:'',trial:'',rule:'',object:'',from:'',to:''};

export default function PCMonitoring(){
  const me=useLoad('/me');
  return <main className={css.page}><Loaded source={me}>{value=><Monitoring me={value}/>}</Loaded></main>;
}

function Monitoring({me}){
  const {search}=useLocation();
  const navigate=useNavigate();
  const params=useMemo(()=>new URLSearchParams(search),[search]);
  const tabs=TABS.filter(([, ,roles])=>!roles||roles.some(role=>me.roles.includes(role)));
  const tab=tabs.find(([key])=>key===params.get('tab'))?.[0]||'overview';
  const alert=/^\d+$/.test(params.get('alert')||'')?params.get('alert'):null;
  const [filters,setFilters]=useState(noFilters);
  // The number of a card or a client never goes into the address: addresses end up in logs.
  const [object,setObject]=useState(null);
  const [version,setVersion]=useState(0);
  const poll=Math.max(30,Math.min(me.poll_seconds||60,300));
  const overview=useLoad('/overview',poll);
  const go=useCallback((key,change)=>{if(change)setFilters({...noFilters,...change});navigate('?tab='+key);},[navigate]);
  const openAlert=useCallback(id=>{setObject(null);navigate('?tab='+tab+(id?'&alert='+id:''));},[navigate,tab]);
  const openObject=useCallback((type,id)=>setObject({type,id}),[]);
  const strip=useRef();
  useEffect(()=>{strip.current?.querySelector('[aria-selected=true]')?.scrollIntoView({block:'nearest',inline:'nearest'});},[tab]);
  const keys=event=>{
    const step={ArrowLeft:-1,ArrowRight:1}[event.key];
    if(!step)return;
    event.preventDefault();
    const next=tabs[(tabs.findIndex(([key])=>key===tab)+step+tabs.length)%tabs.length][0];
    go(next);strip.current.querySelector('[data-tab='+next+']').focus();
  };
  const data=overview.data;
  const pulse=data?sourceState(data.source,data.now):overview.error?{bad:true,text:'Сервер не отвечает'}:{text:'Загрузка…'};
  const open=data?Object.values(data.open).reduce((sum,n)=>sum+n,0):0;
  return <>
    <header className={css.head}><h1>Мониторинг ПЦ</h1><div className={cx('pulse',pulse.bad&&'bad')} role="status"><i aria-hidden="true"/>{pulse.text}</div></header>
    <div ref={strip} className={css.tabs} role="tablist" aria-label="Разделы мониторинга" onKeyDown={keys}>{tabs.map(([key,name])=>
      <button type="button" key={key} role="tab" id={'pc-tab-'+key} data-tab={key} aria-selected={key===tab} aria-controls="pc-panel" tabIndex={key===tab?0:-1} onClick={()=>go(key)}>{name}{key==='alerts'&&open>0&&<span className={css.count}>{number(open)}</span>}</button>)}</div>
    <div role="tabpanel" id="pc-panel" aria-labelledby={'pc-tab-'+tab}>
      {tab==='overview'&&<Overview source={overview} openObject={openObject} go={go}/>}
      {tab==='types'&&<Types poll={poll} openObject={openObject}/>}
      {tab==='alerts'&&<Alerts version={version} poll={poll} filters={filters} setFilters={setFilters} open={openAlert}/>}
      {tab==='rules'&&<Rules me={me}/>}
      {tab==='directories'&&<Directories me={me} openObject={openObject}/>}
      {tab==='reports'&&<Reports openObject={openObject}/>}
      {tab==='settings'&&<Settings me={me}/>}
      {tab==='audit'&&<Audit/>}
    </div>
    {alert&&!object&&<AlertSheet key={alert} id={alert} me={me} onClose={()=>openAlert(null)} openObject={openObject} open={openAlert} changed={()=>{setVersion(version+1);overview.reload();}}/>}
    {object&&<ObjectSheet key={object.type+object.id} object={object} onClose={()=>setObject(null)} openAlert={openAlert} openObject={openObject}/>}
  </>;
}
