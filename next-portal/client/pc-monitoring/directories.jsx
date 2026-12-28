import {useState} from 'react';
import css from './page.module.css';
import {CURRENCIES,DAY_KINDS,DEVICE_STATUS,DIRECTIONS,KINDS,OBJECTS,day,isoDay,number,request,useAction,useLoad,when} from './api';
import {Amount,Button,Check,Confirm,LinkButton,Loaded,Notice,Panel,Segments,Select,Sheet,Table,Tag,Text} from './ui';

const deviceTone={active:'good',repair:'soft',review:'warn',foreign:''};
const origins={spec:'из требований',portal:'из портала',manual:'изменён вручную'};
const matches=(words,...values)=>!words||values.join(' ').toLowerCase().includes(words);

// One dialog for all short forms: it saves, reloads the lists and closes.
function EditSheet({title,note,path,method='PUT',value,ready=()=>true,prepare=x=>x,onClose,onSaved,children}){
  const [form,setForm]=useState(value);
  const action=useAction();
  const save=async event=>{event?.preventDefault();if(await action.run(()=>request(path,{method,body:prepare(form)}))){await onSaved();onClose();}};
  return <Sheet title={title} note={note} onClose={onClose} footer={<><Button kind="primary" busy={action.busy} disabled={!ready(form)} onClick={save}>Сохранить</Button><Button onClick={onClose}>Отменить</Button></>}>
    <Notice>{action.error}</Notice>
    <form className={css.form} onSubmit={save}>{children(form,(key,next)=>setForm(old=>({...old,[key]:next})))}<button hidden/></form>
  </Sheet>;
}

export default function Directories({me,openObject}){
  const source=useLoad('/directories');
  const action=useAction();
  const [part,setPart]=useState('types');
  const [search,setSearch]=useState('');
  const [editing,setEditing]=useState(null);
  const may=me.roles.some(role=>role===62||role===64),admin=me.roles.includes(64);
  const words=search.trim().toLowerCase();
  const close=()=>setEditing(null);
  const act=(path,body={})=>action.run(async()=>{await request(path,{method:'POST',body});await source.reload();});
  return <Loaded source={source}>{data=>{
    const classes=Object.fromEntries(data.classes.map(item=>[item.id,item.name]));
    const review=data.devices.filter(item=>item.status==='review').length;
    const parts=[['types','Типы операций'],['responses','Коды ответа'],['devices','Устройства'+(review?' '+review:'')],['calendar','Календарь'],['exclusions','Исключения'],['rates','Курсы'],['clients','Клиенты'+(data.clients.length?' '+data.clients.length:'')]];
    const edit=(kind,row)=>may&&<Button kind="ghost" onClick={()=>setEditing({kind,row})}>Изменить</Button>;
    const add=(kind,row,label)=>may&&<Button kind="primary" onClick={()=>setEditing({kind,row,fresh:true})}>{label}</Button>;
    const props={onClose:close,onSaved:source.reload};
    return <>
      <Panel title="Справочники" note="По ним операции получают смысл: что за операция, успешна ли она, чьё это устройство. После изменения показатели за прошлые дни пересчитываются в фоне.">
        <div className={css.filters}><Segments label="Справочник" value={part} onChange={value=>{setPart(value);setSearch('');}} options={parts}/>{['types','responses','devices'].includes(part)&&<Text label="Поиск" type="search" value={search} onChange={setSearch}/>}</div>
        <Notice>{action.error}</Notice>
        {data.unknown.length>0&&(part==='types'||part==='responses')&&<Notice kind="warn">Процессинг прислал коды, которых нет в справочнике: {data.unknown.slice(0,12).map(item=>(item.kind==='response'?'ответ ':'операция ')+item.code+(item.description?' ('+item.description+')':'')).join(', ')}{data.unknown.length>12&&' и ещё '+(data.unknown.length-12)}. Укажите, что они значат.</Notice>}
        {part==='types'&&<><div className={css.actions}>{add('type',{code:'',name:'',class:'service',direction:'none'},'Добавить код')}</div><Table sticky rows={data.types.filter(row=>matches(words,row.code,row.name,classes[row.class]))} rowKey={row=>row.code} empty="Ничего не найдено" columns={[
          {title:'Код',show:row=><b>{row.code}</b>},{title:'Название',wrap:true,show:row=>row.name||'нет названия'},{title:'Класс',show:row=>classes[row.class]},{title:'Деньги',show:row=>DIRECTIONS[row.direction]},{title:'Источник',show:row=>origins[row.origin]||row.origin},{title:'',end:true,show:row=>edit('type',row)}]}/></>}
        {part==='responses'&&<><div className={css.actions}>{add('response',{code:'',name:'',group:'card'},'Добавить код')}</div><Table sticky rows={data.responses.filter(row=>matches(words,row.code,row.name,data.groups[row.group]))} rowKey={row=>row.code} empty="Ничего не найдено" columns={[
          {title:'Код',show:row=><b>{row.code}</b>},{title:'Название',wrap:true,show:row=>row.name},{title:'Как считать',show:row=>data.groups[row.group]},{title:'Источник',show:row=>origins[row.origin]||row.origin},{title:'',end:true,show:row=>edit('response',row)}]}/></>}
        {part==='devices'&&<>{review>0&&<Notice kind="warn">Ждут проверки: {review}. Номер похож на наш, но в начальном списке его нет. До проверки такие устройства в показатели банка не входят.</Notice>}
          <Table sticky rows={data.devices.filter(row=>matches(words,row.atm_id,row.title,row.city,row.address,row.partner,KINDS[row.kind],DEVICE_STATUS[row.status])).sort((a,b)=>(b.status==='review')-(a.status==='review'))} rowKey={row=>row.atm_id} empty="Ничего не найдено" columns={[
            {title:'Номер',show:row=><LinkButton onClick={()=>openObject('device',row.atm_id)}>{row.atm_id}</LinkButton>},{title:'Вид',show:row=>KINDS[row.kind]},{title:'Адрес',wrap:true,show:row=>[row.city,row.address].filter(Boolean).join(', ')||row.title||'не указан'},{title:'Состояние',show:row=><Tag tone={deviceTone[row.status]}>{DEVICE_STATUS[row.status]}</Tag>},{title:'Ответственный',show:row=>row.responsible||'—'},{title:'Последняя операция',show:row=>when(row.last_op_at)},{title:'',end:true,show:row=>edit('device',row)}]}/></>}
        {part==='calendar'&&<><div className={css.actions}>{add('calendar',{day:isoDay(),kind:'holiday',title:''},'Добавить день')}</div><p>Праздники и дни зарплаты сравниваются только между собой. Остальные дни делятся на рабочие и выходные сами.</p>
          <Table rows={data.calendar} rowKey={row=>row.day} empty="Особых дней нет. Добавьте праздники и дни зарплаты, иначе в эти дни будут ложные уведомления." columns={[{title:'Дата',show:row=>day(row.day)},{title:'Вид',show:row=>DAY_KINDS[row.kind]},{title:'Название',wrap:true,show:row=>row.title||'—'},{title:'',end:true,show:row=><>{edit('calendar',row)}{may&&<Confirm kind="ghost" busy={action.busy} question="Убрать день?" onConfirm={()=>action.run(async()=>{await request('/directories/calendar',{method:'PUT',body:{day:row.day,kind:'',title:''}});await source.reload();})}>Убрать</Confirm>}</>}]}/></>}
        {part==='exclusions'&&<><div className={css.actions}>{add('exclusion',{type:'device',id:'',rule_code:'',reason:'',until:isoDay(7)},'Добавить исключение')}</div><p>По объекту в исключениях правила не срабатывают до указанного срока. Операции продолжают сохраняться.</p>
          <Table rows={data.exclusions} rowKey={row=>row.id} empty="Исключений нет" columns={[{title:'Объект',show:row=><>{OBJECTS[row.object.type]} {row.object.id}</>},{title:'Правило',show:row=>row.rule_code||'все'},{title:'Причина',wrap:true,show:row=>row.reason},{title:'До',show:row=>when(row.until,'full')},{title:'Кто добавил',show:row=>row.created_by},{title:'',end:true,show:row=>may&&<Confirm kind="ghost" busy={action.busy} question="Снова проверять?" onConfirm={()=>act('/exclusions/'+row.id+'/end')}>Закончить</Confirm>}]}/></>}
        {part==='rates'&&<><div className={css.actions}>{add('rate',{currency:'840',day:isoDay(),rate:undefined},'Добавить курс')}</div><p>Доллар, евро и рубль обновляются каждый день из АБС. Для других валют курс вводится вручную, иначе такие операции не попадают в суммы.</p>
          <Table sticky rows={data.rates} rowKey={row=>row.currency+row.day} empty="Курсов ещё нет" columns={[{title:'Дата',show:row=>day(row.day)},{title:'Валюта',show:row=>(CURRENCIES[row.currency]||'')+' '+row.currency},{title:'Сомони за единицу',end:true,show:row=>row.rate},{title:'Источник',show:row=>row.source}]}/></>}
        {part==='clients'&&<><p>Карты одного клиента объединяются по имени держателя. Здесь те, у кого больше 10 карт: возможно, это разные люди с одинаковым именем. До проверки клиентские правила по ним не работают.</p>
          <Table rows={data.clients} rowKey={row=>row.id} empty="Проверять некого" columns={[{title:'Клиент',show:row=>'№ '+row.id},{title:'Карт',end:true,show:row=>number(row.cards.length)},{title:'Номера карт',wrap:true,show:row=>row.cards.slice(0,6).map(card=>card.mask).join(', ')+(row.cards.length>6?'…':'')},{title:'',end:true,show:row=>admin?<Button onClick={()=>setEditing({kind:'client',row})}>Проверить</Button>:'проверяет администратор'}]}/></>}
      </Panel>
      {editing?.kind==='type'&&<EditSheet {...props} title={editing.fresh?'Новый код операции':'Код операции '+editing.row.code} path="/directories/type" value={editing.row} ready={x=>x.code&&x.name?.trim()} prepare={x=>({code:Number(x.code),name:x.name,class:x.class,direction:x.direction,origin:''})}>{(x,set)=><>
        {editing.fresh&&<Amount label="Код" value={x.code} onChange={value=>set('code',value)}/>}<Text label="Название" wide value={x.name} onChange={value=>set('name',value)}/><Select label="Класс" value={x.class} onChange={value=>set('class',value)} options={classes}/><Select label="Движение денег" value={x.direction} onChange={value=>set('direction',value)} options={DIRECTIONS}/></>}</EditSheet>}
      {editing?.kind==='response'&&<EditSheet {...props} title={editing.fresh?'Новый код ответа':'Код ответа '+editing.row.code} path="/directories/response" value={editing.row} ready={x=>x.code&&x.name?.trim()} prepare={x=>({code:x.code,name:x.name,group:x.group,origin:''})}>{(x,set)=><>
        {editing.fresh&&<Text label="Код" value={x.code} onChange={value=>set('code',value.trim())}/>}<Text label="Название" wide value={x.name} onChange={value=>set('name',value)}/><Select label="Как считать" value={x.group} onChange={value=>set('group',value)} options={data.groups} hint="От этого зависит доля отказов"/></>}</EditSheet>}
      {editing?.kind==='device'&&<EditSheet {...props} title={'Устройство '+editing.row.atm_id} path="/directories/device" value={editing.row}>{(x,set)=><>
        <Select label="Состояние" value={x.status} onChange={value=>set('status',value)} options={DEVICE_STATUS} hint="На ремонте: тишина не считается отклонением"/><Select label="Вид" value={x.kind} onChange={value=>set('kind',value)} options={KINDS}/>
        <Text label="Название" value={x.title} onChange={value=>set('title',value)}/><Text label="Город" value={x.city} onChange={value=>set('city',value)}/><Text label="Адрес" wide value={x.address} onChange={value=>set('address',value)}/>
        <Text label="Партнёр" value={x.partner} onChange={value=>set('partner',value)}/><Text label="Ответственный" value={x.responsible} onChange={value=>set('responsible',value)}/>
        <Text label="Работает с" type="time" value={x.open_from} onChange={value=>set('open_from',value)} hint="Пусто: круглосуточно"/><Text label="до" type="time" value={x.open_to} onChange={value=>set('open_to',value)}/></>}</EditSheet>}
      {editing?.kind==='calendar'&&<EditSheet {...props} title="Особый день" path="/directories/calendar" value={editing.row}>{(x,set)=><><Text label="Дата" type="date" value={x.day} readOnly={!editing.fresh} onChange={value=>set('day',value)}/><Select label="Вид" value={x.kind} onChange={value=>set('kind',value)} options={DAY_KINDS}/><Text label="Название" wide value={x.title} onChange={value=>set('title',value)}/></>}</EditSheet>}
      {editing?.kind==='exclusion'&&<EditSheet {...props} title="Новое исключение" path="/exclusions" method="POST" value={editing.row} ready={x=>x.id.trim()&&x.reason.trim()&&x.until} prepare={x=>({object:{type:x.type,id:x.id.trim()},rule_code:x.rule_code.trim(),reason:x.reason,until:x.until+'T23:59:59+05:00'})}>{(x,set)=><>
        <Select label="Объект" value={x.type} onChange={value=>set('type',value)} options={['device','card','client','partner','channel','type'].map(key=>[key,OBJECTS[key]])}/><Text label="Номер объекта" value={x.id} onChange={value=>set('id',value)}/><Text label="Код правила" value={x.rule_code} onChange={value=>set('rule_code',value)} hint="Пусто: все правила"/><Text label="До какого дня включительно" type="date" value={x.until} min={isoDay()} onChange={value=>set('until',value)}/><Text label="Причина" wide value={x.reason} onChange={value=>set('reason',value)}/></>}</EditSheet>}
      {editing?.kind==='rate'&&<EditSheet {...props} title="Курс валюты" path="/directories/rate" value={editing.row} ready={x=>x.rate>0} prepare={x=>({...x,source:''})}>{(x,set)=><><Text label="Валюта, цифровой код" value={x.currency} onChange={value=>set('currency',value.replace(/\D/g,'').slice(0,3))} hint={CURRENCIES[x.currency]}/><Text label="Дата" type="date" value={x.day} onChange={value=>set('day',value)}/><Amount label="Сомони за единицу" value={x.rate} onChange={value=>set('rate',value)}/></>}</EditSheet>}
      {editing?.kind==='client'&&<EditSheet {...props} title={'Клиент № '+editing.row.id} note="Отметьте карты, которые принадлежат другому человеку. Остальные останутся вместе." path={'/clients/'+editing.row.id+'/confirm'} method="POST" value={{apart:[]}}>{(x,set)=>editing.row.cards.map(card=><Check key={card.id} label={card.mask+', последняя операция '+when(card.last)} checked={x.apart.includes(card.id)} onChange={on=>set('apart',on?[...x.apart,card.id]:x.apart.filter(id=>id!==card.id))}/>)}</EditSheet>}
    </>;
  }}</Loaded>;
}
