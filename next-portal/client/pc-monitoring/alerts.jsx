import {useEffect,useState} from 'react';
import css from './page.module.css';
import {DEVICE_STATUS,DIRECTIONS,KINDS,LEVELS,METRICS,OBJECTS,OUTCOMES,STATUSES,currency,day,metricValue,number,plural,request,useAction,useLoad,when} from './api';
import {Button,Empty,Field,Level,LinkButton,Loaded,Notice,Panel,Segments,Select,Sheet,Table,Tag,Text,cx} from './ui';
import {DaysChart,NormChart} from './charts';

const statusTone={new:'bad',accepted:'warn',closed:''};
const money=op=>number(op.amount)+' '+currency(op.currency);

export function AlertTable({rows,open,empty}){
  return <Table rows={rows} rowKey={row=>row.id} onRow={row=>open(row.id)} empty={empty} columns={[
    {title:'Время',show:row=><>{when(row.created_at)}{row.hits>1&&<small>повторов: {row.hits}</small>}</>},
    {title:'Уровень',show:row=><Level level={row.level}/>},
    {title:'Что случилось',wrap:true,show:row=><><LinkButton onClick={()=>open(row.id)}>{row.title}</LinkButton><small>{row.rule_code} {row.rule_name}</small><span>{row.text}</span></>},
    {title:'Состояние',show:row=><><Tag tone={statusTone[row.status]}>{STATUSES[row.status]}</Tag>{row.trial&&<> <Tag>Пробное</Tag></>}<small>{row.status==='closed'?OUTCOMES[row.outcome]:row.assignee||pushText(row)}</small></>},
  ]}/>;
}
function pushText(row){
  if(row.trial)return 'сотрудникам не отправлялось';
  return {sent:'пуш отправлен',limited:'не отправлен: предел за смену',disabled:'отправка выключена',nobody:'нет получателей'}[row.push_state]||'';
}

export default function Alerts({poll,filters,setFilters,open,version}){
  const [page,setPage]=useState(1);
  const set=(key,value)=>{setPage(1);setFilters({...filters,[key]:value});};
  const query=new URLSearchParams(Object.entries({...filters,page}).filter(([,value])=>value));
  const source=useLoad('/alerts?'+query,poll);
  useEffect(()=>{if(version)source.reload();},[version]);
  return <Panel title="Уведомления" note="Сначала открытые и самые важные. Нажмите на уведомление, чтобы принять его и записать итог.">
    <div className={css.filters}>
      <Segments label="Состояние" value={filters.status} onChange={value=>set('status',value)} options={[['open','Открытые'],['new','Новые'],['accepted','В работе'],['closed','Закрытые'],['','Все']]}/>
      <Select label="Уровень" value={filters.level} onChange={value=>set('level',value)} options={LEVELS} empty="Любой"/>
      <Select label="Режим" value={filters.trial} onChange={value=>set('trial',value)} options={{no:'Рабочие правила',yes:'Пробные правила'}} empty="Все"/>
      <Text label="Код правила" value={filters.rule} onChange={value=>set('rule',value.trim())} placeholder="Например, У4"/>
      <Text label="Объект" value={filters.object} onChange={value=>set('object',value)} placeholder="Номер устройства"/>
      <Text label="С даты" type="date" value={filters.from} onChange={value=>set('from',value)}/>
      <Text label="По дату" type="date" value={filters.to} onChange={value=>set('to',value)}/>
    </div>
    <Loaded source={source}>{data=><>
      <AlertTable rows={data.items} open={open} empty={filters.status==='open'?'Открытых уведомлений нет':'По этим условиям ничего не найдено'}/>
      {data.total>50&&<nav className={css.pager} aria-label="Страницы"><span>{(page-1)*50+1}–{Math.min(page*50,data.total)} из {number(data.total)}</span><Button disabled={page===1} onClick={()=>setPage(page-1)}>Назад</Button><Button disabled={page*50>=data.total} onClick={()=>setPage(page+1)}>Дальше</Button></nav>}
    </>}</Loaded>
  </Panel>;
}

export function Operations({rows,empty='Операций нет'}){
  return <Table rows={rows} rowKey={row=>row.id} empty={empty} sticky columns={[
    {title:'Время',show:row=>when(row.at,'full')},
    {title:'Операция',wrap:true,show:row=><>{row.type_code} {row.type_name}<small>{row.card_mask||'без карты'}{row.our_card?'':', карта другого банка'}</small></>},
    {title:'Сумма',end:true,show:row=><>{money(row)}{row.currency!=='972'&&<small>{row.somoni==null?'нет курса':number(row.somoni)+' TJS'}</small>}</>},
    {title:'Ответ',wrap:true,show:row=><><Tag tone={row.cancelled?'soft':row.group==='approved'?'good':row.group==='pending'?'':'bad'}>{row.cancelled?'Отменена':row.reversal?'Отмена':row.response==='-1'?'Успешно':row.response}</Tag><small>{row.response_name}</small></>},
    {title:'Где',wrap:true,show:row=><>{row.atm_id||'—'} {KINDS[row.kind]&&'· '+KINDS[row.kind]}<small>{row.address||[row.country,row.city].filter(Boolean).join(', ')}</small></>},
  ]}/>;
}

function Facts({items}){return <dl className={css.facts}>{items.filter(Boolean).map(([name,value])=><div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>;}

const eventNames={created:'Создано',restored:'Восстановилось',pushed:'Отправлено дежурным',reminded:'Отправлено напоминание',push_skipped:'Не отправлено',escalated:'Передано руководителю смены',accepted:'Принято в работу',comment:'Комментарий',closed:'Закрыто'};
const deliveryStates={sending:'отправляется',accepted:'принято сервисом',rejected:'отклонено сервисом',failed:'ошибка',unknown:'ответ не получен'};
const reasons={new:'новое',remind:'напоминание',escalation:'передача руководителю',test:'проверка связи'};

export function AlertSheet({id,me,onClose,openObject,open,changed}){
  const source=useLoad('/alerts/'+id,30);
  const action=useAction();
  const [comment,setComment]=useState('');
  const [outcome,setOutcome]=useState('');
  const may=me.roles.some(role=>role===61||role===62);
  const alert=source.data?.alert;
  const post=(name,body={})=>action.run(async()=>{await request('/alerts/'+id+'/'+name,{method:'POST',body});setComment('');await source.reload();changed();});
  const mine=alert?.assignee_id===me.id;
  return <Sheet wide title={alert?.title||'Уведомление № '+id} note={alert&&alert.rule_code+' '+alert.rule_name+', версия '+alert.rule_version} onClose={onClose}
    footer={alert&&may&&alert.status!=='closed'&&<>
      {alert.status==='new'&&<Button kind="primary" busy={action.busy} onClick={()=>post('accept')}>Принять в работу</Button>}
      {alert.status==='accepted'&&mine&&<Button kind="primary" busy={action.busy} disabled={!outcome} onClick={()=>post('close',{outcome,comment})}>Закрыть с итогом</Button>}
      {alert.status==='accepted'&&!mine&&<span>В работе: {alert.assignee}. Закрыть может только этот сотрудник.</span>}
      <Button busy={action.busy} disabled={!comment.trim()} onClick={()=>post('comment',{text:comment})}>Оставить комментарий</Button>
    </>}>
    <Loaded source={source}>{data=><>
      <Notice>{action.error}</Notice>
      <div className={css.actions}><Level level={alert.level}/><Tag tone={statusTone[alert.status]}>{STATUSES[alert.status]}{alert.outcome&&': '+OUTCOMES[alert.outcome].toLowerCase()}</Tag>{alert.trial&&<Tag>Пробное: сотрудникам не отправлялось</Tag>}{data.link&&<Button onClick={()=>openObject(data.link.type,data.link.id)}>Карточка: {OBJECTS[data.link.type].toLowerCase()}</Button>}</div>
      <p className={css.message}>{alert.text}</p>
      <Facts items={[
        alert.value!=null&&['Сейчас',number(alert.value)],
        alert.median!=null&&['Обычно (медиана)',number(alert.median)],
        alert.p99!=null&&['Верхняя граница (P99)',number(alert.p99)],
        alert.k!=null&&['Отклонение K',number(alert.k)],
        alert.period&&['Период',alert.period],
        ['Началось',when(alert.window_from)],['Последний раз',when(alert.last_at)],['Повторов',number(alert.hits)],
      ]}/>
      {may&&alert.status!=='closed'&&<div className={css.form}>
        {alert.status==='accepted'&&mine&&<Select label="Итог" value={outcome} onChange={setOutcome} options={OUTCOMES} empty="Выберите итог" hint="Без итога уведомление не закрыть"/>}
        <Field label="Комментарий" wide>{fieldID=><textarea id={fieldID} className={css.input} maxLength={2000} value={comment} onChange={event=>setComment(event.target.value)} placeholder="Что проверили и что выяснили"/>}</Field>
      </div>}
      {data.children.length>0&&<section><h3>Объединено устройств: {data.children.length}</h3><AlertTable rows={data.children} open={open}/></section>}
      <section><h3>Операции</h3><Operations rows={data.operations} empty="Это уведомление о показателе, а не об отдельных операциях"/></section>
      <section><h3>Ход работы</h3><ul className={css.events}>{data.events.map((event,index)=><li key={index}><time dateTime={event.at}>{when(event.at)}</time><span><b>{eventNames[event.kind]||event.kind}</b>{event.user&&' · '+event.user}{event.text&&<><br/>{event.text}</>}</span></li>)}</ul></section>
      {data.deliveries.length>0&&<section><h3>Отправка сотрудникам</h3><Table rows={data.deliveries} columns={[{title:'Время',show:row=>when(row.at,'full')},{title:'Кому',show:row=>row.recipient},{title:'Способ',show:row=>row.channel==='sms'?'СМС':'Пуш'},{title:'Причина',show:row=>reasons[row.reason]||row.reason},{title:'Результат',wrap:true,show:row=><>{deliveryStates[row.status]||row.status}{row.message&&<small>{row.message}</small>}</>}]}/></section>}
    </>}</Loaded>
  </Sheet>;
}


export function ObjectSheet({object,onClose,openAlert,openObject}){
  const [metric,setMetric]=useState('count');
  const [days,setDays]=useState('90');
  const source=useLoad('/objects/'+object.type+'/'+encodeURIComponent(object.id)+'?metric='+metric+'&days='+days,60);
  const data=source.data;
  const personal=object.type==='card'||object.type==='client';
  return <Sheet wide title={data?.title||OBJECTS[object.type]} note={personal?'Открытие карточки клиента записано в журнал':undefined} onClose={onClose}>
    <div className={css.filters}>
      {!personal&&<Segments label="Показатель" value={metric} onChange={setMetric} options={{count:'Количество',amount:'Сумма',decline_share:'Доля отказов'}}/>}
      <Segments label="Период" value={days} onChange={setDays} options={[['30','30 дней'],['90','90 дней'],['365','Год']]}/>
    </div>
    <Loaded source={source}>{data=><>
      {data.device&&<Facts items={[['Вид',KINDS[data.device.kind]],['Состояние',DEVICE_STATUS[data.device.status]],['Адрес',[data.device.city,data.device.address].filter(Boolean).join(', ')||'не указан'],data.device.partner&&['Партнёр',data.device.partner],['Ответственный',data.device.responsible||'не назначен'],data.device.open_from&&['График',data.device.open_from+'–'+data.device.open_to],['Последняя операция',when(data.device.last_op_at)]]}/>}
      {!personal&&<section><h3>Сегодня по часам: {METRICS[metric].toLowerCase()}</h3><NormChart hours={data.hours} metric={metric} dayType={data.day_type} now={data.hours.findLast(hour=>hour.value!=null)?.hour}/></section>}
      <section><h3>Успешные операции по дням</h3><DaysChart days={data.days} label="Успешные операции по дням"/></section>
      {data.cards.length>0&&<section><h3>{object.type==='client'?'Карты клиента':'Карта'}</h3><Table rows={data.cards} rowKey={row=>row.id} columns={[{title:'Номер',show:row=>object.type==='client'?<LinkButton onClick={()=>openObject('card',row.id)}>{row.mask}</LinkButton>:row.mask},{title:'Последняя операция',show:row=>when(row.last)}]}/></section>}
      <section><h3>Последние уведомления</h3><AlertTable rows={data.alerts} open={openAlert} empty="Уведомлений не было"/></section>
      {(personal||object.type==='device')&&<section><h3>Последние операции за 30 дней</h3><Operations rows={data.operations}/></section>}
    </>}</Loaded>
  </Sheet>;
}
