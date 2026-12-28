import {useEffect,useState} from 'react';
import css from './page.module.css';
import {DAY_KINDS,DEVICE_STATUS,DIRECTIONS,DUTY,KINDS,OBJECTS,OUTCOMES,compact,download,isoDay,number,percent,request,useAction,useLoad,when} from './api';
import {Amount,Button,Check,Confirm,Empty,Level,Loaded,Notice,Panel,Segments,Select,Sheet,Table,Tag,Text} from './ui';

export function Reports({openObject}){
  const [range,setRange]=useState({from:isoDay(-30),to:isoDay()});
  const valid=range.from&&range.to&&range.from<=range.to;
  const query='from='+range.from+'&to='+range.to;
  const source=useLoad(valid?'/report?'+query:null);
  const action=useAction();
  const preset=[['7','7 дней'],['30','30 дней'],['90','90 дней'],['365','Год']];
  const chosen=preset.find(([days])=>range.to===isoDay()&&range.from===isoDay(-days))?.[0];
  const minutes=value=>value==null?'—':value<1?'меньше минуты':number(value)+' мин';
  return <div className={css.stack}>
    <Panel title="Отчёты" note="Как работают правила, сколько простаивали устройства и сколько операций прошло по типам">
      <div className={css.filters}><Segments label="Период" value={chosen} onChange={days=>setRange({from:isoDay(-days),to:isoDay()})} options={preset}/><Text label="С даты" type="date" value={range.from} max={range.to} onChange={from=>setRange({...range,from})}/><Text label="По дату" type="date" value={range.to} min={range.from} onChange={to=>setRange({...range,to})}/>
        <Button kind="primary" disabled={!valid} busy={action.busy} onClick={()=>action.run(()=>download('/report.xlsx?'+query,'Мониторинг ПЦ '+range.from+' — '+range.to+'.xlsx'))}>Скачать Excel</Button></div>
      <Notice>{action.error}</Notice>{!valid&&<Notice kind="warn">Начало периода должно быть не позже конца</Notice>}
    </Panel>
    {valid&&<Loaded source={source}>{data=><>
      <Panel title="Правила" note="Доля ложных считается от закрытых уведомлений. Правила, где она велика, стоит настроить точнее.">
        <Table rows={data.rules.filter(row=>row.total||row.trial)} rowKey={row=>row.code} empty="За период ничего не сработало" columns={[
          {title:'Правило',wrap:true,show:row=>row.code+' '+row.name},{title:'Уровень',show:row=><Level level={row.level}/>},{title:'Рабочих',end:true,show:row=>number(row.total)},{title:'Пробных',end:true,show:row=>number(row.trial)},
          ...Object.entries({fraud:'Мошенничество',failure:'Сбой',expected:'Ожидаемое',false:'Ложное'}).map(([key,title])=>({title,end:true,show:row=>number(row[key])})),
          {title:'Доля ложных',end:true,show:row=>percent(row.false_share)},{title:'До принятия',end:true,show:row=>minutes(row.accept_minutes)},{title:'До закрытия',end:true,show:row=>minutes(row.close_minutes)}]}/>
      </Panel>
      <Panel title="Простои устройств" note="По уведомлениям о тишине: от последней операции до последней проверки, когда операций всё ещё не было">
        <Table sticky rows={data.downtime} rowKey={row=>row.device} onRow={row=>openObject('device',row.device)} empty="Простоев не было" columns={[{title:'Устройство',wrap:true,show:row=>row.title||row.device},{title:'Раз',end:true,show:row=>number(row.times)},{title:'Всего часов',end:true,show:row=>number(row.minutes/60)}]}/>
      </Panel>
      <Panel title="Типы операций">
        <Table sticky rows={data.types} rowKey={row=>row.code} onRow={row=>openObject('type',String(row.code))} empty="Операций за период нет" columns={[{title:'Тип',wrap:true,show:row=>row.code+' '+row.name},{title:'Успешных',end:true,show:row=>number(row.approved)},{title:'Отказов',end:true,show:row=>number(row.declined)},{title:'В среднем за день',end:true,show:row=>number(row.average_per_day)},{title:'Сумма, сомони',end:true,show:row=>number(row.amount)}]}/>
      </Panel>
    </>}</Loaded>}
  </div>;
}

export function Settings({me}){
  const source=useLoad('/settings');
  const admin=me.roles.includes(64);
  return <Loaded source={source}>{data=><div className={css.stack}>
    <Recipients rows={data.recipients} admin={admin} reload={source.reload} settings={data.settings}/>
    <Work key={JSON.stringify(data.settings)} value={data.settings} admin={admin} reload={source.reload}/>
  </div>}</Loaded>;
}

function Recipients({rows,admin,reload,settings}){
  const [form,setForm]=useState(null);
  const [answer,setAnswer]=useState(null);
  const action=useAction(),saving=useAction();
  const on=rows.filter(row=>row.enabled);
  const save=()=>saving.run(async()=>{await request('/recipients',{method:'POST',body:{id:form.id,name:form.name,phone:form.phone,kind:form.kind,enabled:form.enabled}});await reload();setForm(null);});
  const test=row=>action.run(async()=>{const result=await request('/recipients/'+row.id+'/test',{method:'POST'});setAnswer({good:result.status==='accepted',text:row.name+': '+(result.status==='accepted'?'пуш принят сервисом отправки, проверьте телефон':'пуш не ушёл. '+(result.message||''))});});
  return <Panel title="Кому приходят пуши" note="Дежурные получают уведомления сразу. Руководителю смены уходит то, что не приняли: критическое через 10 минут, высокое через 30." actions={admin&&<Button kind="primary" onClick={()=>setForm({id:0,name:'',phone:'',kind:'duty',enabled:true})}>Добавить сотрудника</Button>}>
    {!settings.push_enabled&&<Notice kind="warn">Отправка выключена в настройках ниже</Notice>}
    {!on.some(row=>row.kind==='duty')&&<Notice kind="warn">Нет ни одного дежурного, поэтому пуши никому не придут</Notice>}
    {!on.some(row=>row.kind==='lead')&&<Notice kind="info">Руководитель смены не указан: непринятые уведомления передать некому</Notice>}
    <Notice>{action.error}</Notice>{answer&&<Notice kind={answer.good?'good':'error'}>{answer.text}</Notice>}
    <Table rows={rows} rowKey={row=>row.id} empty="Список пуст" columns={[{title:'Имя',show:row=>row.name},{title:'Телефон',show:row=>row.phone},{title:'Кто это',show:row=>DUTY[row.kind]},{title:'Отправка',show:row=><Tag tone={row.enabled?'good':''}>{row.enabled?'Включена':'Выключена'}</Tag>},
      {title:'',end:true,show:row=>admin&&<><Confirm kind="ghost" busy={action.busy} question="Отправить проверочный пуш?" onConfirm={()=>test(row)}>Проверить</Confirm><Button kind="ghost" onClick={()=>setForm(row)}>Изменить</Button></>}]}/>
    {form&&<Sheet title={form.id?'Сотрудник':'Новый сотрудник'} onClose={()=>setForm(null)} footer={<><Button kind="primary" busy={saving.busy} disabled={!form.name.trim()||!form.phone.trim()} onClick={save}>Сохранить</Button><Button onClick={()=>setForm(null)}>Отменить</Button></>}>
      <Notice>{saving.error}</Notice><div className={css.form}><Text label="Имя" value={form.name} onChange={name=>setForm({...form,name})}/><Text label="Телефон" type="tel" value={form.phone} onChange={phone=>setForm({...form,phone})} hint="Тот, на котором установлено приложение банка"/><Select label="Кто это" value={form.kind} onChange={kind=>setForm({...form,kind})} options={DUTY}/><Check label="Отправлять пуши" checked={form.enabled} onChange={enabled=>setForm({...form,enabled})}/></div>
    </Sheet>}
  </Panel>;
}

function Work({value,admin,reload}){
  const [form,setForm]=useState(value);
  const action=useAction();
  const set=key=>next=>setForm(old=>({...old,[key]:next}));
  const changed=JSON.stringify(form)!==JSON.stringify(value);
  const numbers=['poll_seconds','shift_limit','history_months','night_from','night_to'];
  return <Panel title="Работа мониторинга" note={admin?undefined:'Менять настройки может администратор мониторинга'}>
    <Notice>{action.error}</Notice>
    <fieldset disabled={!admin} style={{border:0,margin:0,padding:0}}><div className={css.form}>
      <Amount label="Опрашивать процессинг каждые, секунд" value={form.poll_seconds} onChange={set('poll_seconds')} hint="60: раз в минуту"/>
      <Amount label="Предел уведомлений за смену" value={form.shift_limit} onChange={set('shift_limit')} hint="Критические приходят всегда"/>
      <Amount label="Хранить историю, месяцев" value={form.history_months} onChange={set('history_months')}/>
      <Amount label="Загружать историю с, час" value={form.night_from} onChange={set('night_from')} hint="Ночью, чтобы не мешать процессингу"/>
      <Amount label="до, час" value={form.night_to} onChange={set('night_to')}/>
      <div className={css.wide}><Check label="Отправлять пуши" checked={form.push_enabled} onChange={set('push_enabled')}/></div>
      <div className={css.wide}><Check label="Дублировать критические по СМС" checked={form.sms_enabled} onChange={set('sms_enabled')}/></div>
      <div className={css.wide}><Check label="Загружать историю за прошлые месяцы" checked={form.history_enabled} onChange={set('history_enabled')}/></div>
    </div></fieldset>
    {form.sms_enabled&&!value.sms_enabled&&<Notice kind="warn">Перед включением уточните у ИБ, как шлюз доставляет СМС: его метод называется SendSmsToTelegramNum, а Telegram для таких сообщений запрещён.</Notice>}
    {admin&&<div className={css.actions} style={{marginTop:14}}><Button kind="primary" disabled={!changed||numbers.some(key=>form[key]==null)} busy={action.busy} onClick={()=>action.run(async()=>{await request('/settings',{method:'PUT',body:form});await reload();})}>Сохранить настройки</Button>{changed&&<Button onClick={()=>setForm(value)}>Вернуть как было</Button>}</div>}
  </Panel>;
}

const actions={'rule.draft':'Создал версию правила','rule.approve':'Утвердил правило','rule.reject':'Отклонил правило','rule.state':'Изменил состояние правила','directory.type':'Изменил тип операции','directory.response':'Изменил код ответа','directory.device':'Изменил устройство','calendar.save':'Изменил календарь','calendar.delete':'Убрал день из календаря','exclusion.add':'Добавил исключение','exclusion.end':'Закончил исключение','recipient.save':'Изменил получателя','recipient.test':'Отправил проверочный пуш','settings.save':'Изменил настройки','rate.save':'Добавил курс','client.check':'Проверил клиента','view.card':'Открыл карточку карты','view.client':'Открыл карточку клиента','view.alert':'Открыл уведомление с операциями','report.export':'Скачал отчёт'};
const states={active:'работает',trial:'пробный режим',off:'выключено'};
const words={name:'название',class:'класс',direction:'движение денег',group:'группа',kind:'вид',title:'название',city:'город',address:'адрес',partner:'партнёр',responsible:'ответственный',open_from:'работает с',open_to:'работает до',status:'состояние',until:'до',reason:'причина',rule_code:'правило',enabled:'отправка включена',day:'день',rate:'курс',apart:'отделено карт',
  poll_seconds:'секунд между опросами',shift_limit:'предел за смену',history_months:'месяцев хранения',night_from:'час начала загрузки',night_to:'час конца загрузки',push_enabled:'пуши',sms_enabled:'СМС',history_enabled:'загрузка истории'};
const meanings={...KINDS,...DAY_KINDS,...DUTY,...DIRECTIONS,...DEVICE_STATUS};
function details(row){
  const d=row.details||{};
  if(d.state)return states[d.state]||d.state;
  if(row.action==='rule.draft')return 'версия '+d.version+': '+d.name;
  if(d.version)return 'версия '+d.version;
  return Object.entries(d).filter(([key,value])=>words[key]&&value!==''&&value!=null).map(([key,value])=>words[key]+': '+(value===true?'да':value===false?'нет':key==='until'?when(value,'full'):['kind','direction','status'].includes(key)?meanings[value]||value:value)).join(', ');
}
// The server writes "device:10000008"; people read "Устройство 10000008".
const things={...OBJECTS,alert:'Уведомление',rule:'Правило №'};
const objectName=text=>{const [kind,...rest]=(text||'').split(':');return rest.length&&things[kind]?things[kind]+' '+rest.join(':'):text||'—';};

export function Audit(){
  const [filters,setFilters]=useState({user:'',action:''});
  const [older,setOlder]=useState([]);
  const query=new URLSearchParams(Object.entries(filters).filter(([,value])=>value)).toString();
  const source=useLoad('/audit?'+query);
  const action=useAction();
  useEffect(()=>setOlder([]),[query]);
  return <Panel title="Журнал действий" note="Кто и когда менял правила, справочники и настройки, открывал данные клиентов. Записи нельзя изменить или удалить.">
    <div className={css.filters}><Text label="Сотрудник" value={filters.user} onChange={user=>setFilters({...filters,user})}/><Select label="Действие" value={filters.action} onChange={value=>setFilters({...filters,action:value})} options={actions} empty="Любое"/></div>
    <Loaded source={source}>{first=>{
      const rows=[...first,...older];
      return <><Table rows={rows} rowKey={row=>row.id} empty="Записей нет" columns={[{title:'Время',show:row=>when(row.at,'full')},{title:'Сотрудник',show:row=>row.user},{title:'Действие',show:row=>actions[row.action]||row.action},{title:'Объект',wrap:true,show:row=>objectName(row.object)},{title:'Подробности',wrap:true,show:details}]}/>
        <Notice>{action.error}</Notice>{rows.length>0&&rows.length%100===0&&<div className={css.pager}><Button busy={action.busy} onClick={()=>action.run(async()=>{const next=await request('/audit?'+query+(query?'&':'')+'before='+rows.at(-1).id);setOlder([...older,...next]);})}>Показать ещё</Button></div>}</>;
    }}</Loaded>
  </Panel>;
}
