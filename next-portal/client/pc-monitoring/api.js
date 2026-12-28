import {useCallback,useEffect,useRef,useState} from 'react';
import config from '../../generated.json';

const base=config.authOrigin+'/pc-monitoring';
const authorization=()=>({Authorization:'Bearer '+(localStorage.getItem('access_token')||'')});

export async function request(path,{method='GET',body,signal}={}){
  let response;
  try{
    response=await fetch(base+path,{method,signal,headers:{...authorization(),...(body===undefined?{}:{'Content-Type':'application/json'})},body:body===undefined?undefined:JSON.stringify(body)});
  }catch(error){
    if(error.name==='AbortError')throw error;
    throw Error('Нет связи с сервером. Проверьте сеть и повторите');
  }
  const data=await response.json().catch(()=>null);
  if(!response.ok)throw Error(data?.error||'Сервер вернул ошибку '+response.status);
  return data;
}

export async function download(path,name){
  const response=await fetch(base+path,{headers:authorization()});
  if(!response.ok)throw Error((await response.json().catch(()=>null))?.error||'Не удалось скачать файл');
  const url=URL.createObjectURL(await response.blob());
  const link=Object.assign(document.createElement('a'),{href:url,download:name});
  link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}

// Loads now and again every few seconds while the page is visible. The previous
// data stays on screen while new data is on its way, and also after a failure.
export function useLoad(path,seconds=0){
  const [state,setState]=useState({path:null,data:null,error:'',loading:true});
  const current=useRef();
  const load=useCallback(async()=>{
    if(!path)return;
    current.current?.abort();
    const controller=current.current=new AbortController();
    setState(old=>({...old,data:old.path===path?old.data:null,path,loading:true}));
    try{
      const data=await request(path,{signal:controller.signal});
      setState({path,data,error:'',loading:false});
    }catch(error){
      if(error.name!=='AbortError')setState(old=>({...old,error:error.message,loading:false}));
    }
  },[path]);
  useEffect(()=>{
    load();
    const timer=seconds&&setInterval(()=>{if(!document.hidden)load();},seconds*1000);
    const visible=()=>{if(seconds&&!document.hidden)load();};
    document.addEventListener('visibilitychange',visible);
    return()=>{clearInterval(timer);document.removeEventListener('visibilitychange',visible);current.current?.abort();};
  },[load,seconds]);
  return {...state,reload:load};
}

// Runs an action once at a time and keeps its error next to the button.
export function useAction(){
  const [state,setState]=useState({busy:false,error:''});
  const run=useCallback(async work=>{
    setState({busy:true,error:''});
    try{const result=await work();setState({busy:false,error:''});return result??true;}
    catch(error){setState({busy:false,error:error.message});return false;}
  },[]);
  return {...state,run,clear:()=>setState({busy:false,error:''})};
}

const ZONE='Asia/Dushanbe';
const formats={
  time:new Intl.DateTimeFormat('ru-RU',{timeZone:ZONE,hour:'2-digit',minute:'2-digit'}),
  moment:new Intl.DateTimeFormat('ru-RU',{timeZone:ZONE,day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}),
  full:new Intl.DateTimeFormat('ru-RU',{timeZone:ZONE,day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit'}),
};
export const when=(value,format='moment')=>value?formats[format].format(new Date(value)).replace(',',''):'—';
export const day=value=>value?value.slice(8,10)+'.'+value.slice(5,7)+'.'+value.slice(0,4):'—';
// Today in Dushanbe, shifted by whole days, as 2026-12-28.
export const isoDay=(shift=0)=>new Date(Date.now()+5*3600e3+shift*86400e3).toISOString().slice(0,10);

const whole=new Intl.NumberFormat('ru-RU',{maximumFractionDigits:0});
const tenth=new Intl.NumberFormat('ru-RU',{maximumFractionDigits:1});
const short=new Intl.NumberFormat('ru-RU',{notation:'compact',maximumFractionDigits:1});
export const number=value=>value==null?'—':Math.abs(value)<100?tenth.format(value):whole.format(value);
export const compact=value=>value==null?'—':Math.abs(value)<10000?number(value):short.format(value);
export const percent=value=>value==null?'—':tenth.format(value*100)+' %';
export const metricValue=(metric,value)=>/share/.test(metric)?percent(value):number(value);
export function ago(value,now=Date.now()){
  if(!value)return 'никогда';
  const minutes=Math.max(0,Math.round((now-new Date(value))/60000));
  if(minutes<1)return 'только что';
  if(minutes<60)return minutes+' мин назад';
  if(minutes<1440)return Math.floor(minutes/60)+' ч '+minutes%60+' мин назад';
  return Math.floor(minutes/1440)+' дн назад';
}
export function plural(n,one,few,many){
  const tens=n%100,last=n%10;
  return n+' '+(tens>10&&tens<20?many:last===1?one:last>1&&last<5?few:many);
}

export const LEVELS={critical:'Критический',high:'Высокий',medium:'Средний',info:'Информация'};
export const STATUSES={new:'Новое',accepted:'В работе',closed:'Закрыто'};
export const OUTCOMES={fraud:'Мошенничество',failure:'Сбой',expected:'Ожидаемое событие',false:'Ложное срабатывание'};
export const RULE_STATES={draft:'Черновик',trial:'Пробный режим',active:'Работает',off:'Выключено'};
export const OBJECTS={card:'Карта',client:'Клиент',device:'Устройство',partner:'Партнёр',channel:'Канал',type:'Тип операции',operation:'Операция',code:'Новый код',source:'Процессинг',group:'Несколько устройств'};
export const KINDS={atm:'Банкомат',pvn:'ПВН',pos:'POS-терминал',ecom:'Интернет-терминал',partner:'Терминал партнёра',app:'Приложение',abs:'АБС',foreign:'Чужое устройство'};
export const DEVICE_STATES={norm:'Норма',deviation:'Отклонение',silence:'Тишина',repair:'Ремонт',idle:'Нет операций неделю'};
export const DEVICE_STATUS={active:'Работает',repair:'На ремонте',review:'Ждёт проверки',foreign:'Чужое'};
export const DAY_KINDS={holiday:'Праздник',payday:'День зарплаты',workday:'Рабочий день'};
export const DUTY={duty:'Дежурный',lead:'Руководитель смены'};
export const DIRECTIONS={in:'Приход',out:'Расход',none:'Без движения денег'};
export const METRICS={count:'Количество операций',amount:'Сумма операций, сомони',decline_share:'Доля отказов'};
export const CURRENCIES={972:'TJS',840:'USD',978:'EUR',643:'RUB',156:'CNY',398:'KZT',860:'UZS',417:'KGS',949:'TRY',784:'AED'};
export const currency=code=>CURRENCIES[code]||code||'';
export const ROLES={61:'Дежурный',62:'Аналитик',63:'Утверждающий',64:'Администратор',65:'Аудитор'};
