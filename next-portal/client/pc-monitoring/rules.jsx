import {useState} from 'react';
import css from './page.module.css';
import {KINDS,LEVELS,OBJECTS,RULE_STATES,number,percent,request,useAction,useLoad,when} from './api';
import {Amount,Button,Check,Confirm,Empty,Field,Level,LinkButton,Loaded,Many,Notice,Panel,Segments,Select,Sheet,Table,Tag,Text,cx} from './ui';
import {BacktestChart} from './charts';
import {ALLOWED,ATTRS,CONDITIONS,MEASURES,RESULTS,blank,clean,describe,figures,isShare,personal} from './conditions';

const GROUPS={card:'Карты',client:'Клиенты',device:'Устройства',partner:'Партнёры',abs:'АБС',source:'Процессинг',type:'Типы операций',own:'Свои правила'};
const stateTone={draft:'',trial:'soft',active:'good',off:''};
const WEEK=[[1,'Пн'],[2,'Вт'],[3,'Ср'],[4,'Чт'],[5,'Пт'],[6,'Сб'],[7,'Вс']];

export default function Rules({me}){
  const source=useLoad('/rules',60);
  const directories=useLoad('/directories');
  const [group,setGroup]=useState('');
  const [opened,setOpened]=useState(null);
  const [draft,setDraft]=useState(null);
  const analyst=me.roles.includes(62);
  const names=directories.data&&{classes:Object.fromEntries(directories.data.classes.map(item=>[item.id,item.name])),kinds:KINDS};
  return <>
    <Panel title="Правила" note="Новое правило или новая версия работает только после проверки на истории и утверждения вторым сотрудником. Пробное правило видно в ленте, но сотрудникам ничего не отправляет."
      actions={analyst&&<Button kind="primary" disabled={!names} onClick={()=>setDraft({id:0,rule:{group:'own',name:'',level:'high',comment:'',definition:{object:'device',join:'any',conditions:[blank('deviation','device')],repeat:30}}})}>Новое правило</Button>}>
      <Loaded source={source}>{rows=>{
        const present=Object.entries(GROUPS).filter(([key])=>rows.some(row=>row.group===key));
        return <><div className={css.filters}><Segments label="Группа" value={group} onChange={setGroup} options={[['','Все '+rows.length],...present]}/></div>
          <Table rows={rows.filter(row=>!group||row.group===group)} rowKey={row=>row.id} onRow={row=>setOpened(row.id)} columns={[
            {title:'Код',show:row=>row.code},
            {title:'Правило',wrap:true,show:row=><><LinkButton onClick={()=>setOpened(row.id)}>{row.name}</LinkButton>{names&&<small>{row.definition.conditions.map(condition=>describe(condition,names)).join(row.definition.join==='all'?' И ':' ИЛИ ')}</small>}</>},
            {title:'Следит за',show:row=>OBJECTS[row.definition.object]},
            {title:'Уровень',show:row=><Level level={row.level}/>},
            {title:'Состояние',show:row=><><Tag tone={stateTone[row.state]}>{RULE_STATES[row.state]}</Tag>{row.waits_for&&<small>ждёт: {row.waits_for}</small>}{row.waiting&&<small>есть версия на утверждение</small>}</>},
            {title:'За 30 дней',end:true,hint:'Сколько раз сработало и какая доля закрыта как ложное срабатывание',show:row=><>{number(row.alerts)}<small>{row.closed?'ложных '+percent(row.false/row.closed):'итогов нет'}</small></>},
          ]}/></>;
      }}</Loaded>
    </Panel>
    {opened&&source.data&&<RuleSheet key={opened} rule={source.data.find(row=>row.id===opened)} me={me} names={names} onClose={()=>setOpened(null)} changed={source.reload}
      edit={version=>{setOpened(null);setDraft({id:opened,rule:{group:source.data.find(row=>row.id===opened).group,name:version.name,level:version.level,comment:'',definition:version.definition}});}}/>}
    {draft&&<Editor {...draft} directories={directories.data} names={names} rules={source.data||[]} onClose={()=>setDraft(null)} onSaved={async id=>{await source.reload();setDraft(null);setOpened(id);}}/>}
  </>;
}

const decisions={draft:['warn','Ждёт решения'],approved:['good','Утверждена'],rejected:['','Отклонена']};

function RuleSheet({rule,me,names,onClose,changed,edit}){
  const [running,setRunning]=useState(false);
  const source=useLoad('/rules/'+rule.id+'/versions',running?3:0);
  const action=useAction();
  const analyst=me.roles.includes(62),approver=me.roles.includes(63);
  const testing=source.data?.some(version=>version.backtest?.status==='running');
  if(running&&source.data&&!source.loading&&!testing&&running!=='starting')setRunning(false);
  if(testing&&!running)setRunning(true);
  const act=(path,body)=>action.run(async()=>{await request('/rules/'+rule.id+path,{method:'POST',body});await source.reload();await changed();});
  return <Sheet wide title={rule.code+' '+rule.name} note={'Следит за: '+OBJECTS[rule.definition.object].toLowerCase()+(rule.version?', работает версия '+rule.version:', ещё не утверждено')} onClose={onClose}
    footer={<>
      {approver&&rule.state!=='draft'&&!rule.waits_for&&<>
        {rule.state!=='active'&&<Confirm kind="primary" busy={action.busy} question="Правило начнёт отправлять пуши дежурным. Включить?" onConfirm={()=>act('/state',{state:'active'})}>Включить отправку</Confirm>}
        {rule.state!=='trial'&&<Button busy={action.busy} onClick={()=>act('/state',{state:'trial'})}>Перевести в пробный режим</Button>}
        {rule.state!=='off'&&<Confirm busy={action.busy} question="Правило перестанет проверяться. Выключить?" onConfirm={()=>act('/state',{state:'off'})}>Выключить</Confirm>}
      </>}
      {!approver&&<span>Включает и выключает правила сотрудник с ролью «Утверждающий».</span>}
    </>}>
    <Notice>{action.error}</Notice>
    {rule.waits_for&&<Notice kind="warn">Правило пока нельзя включить. Нужно: {rule.waits_for}</Notice>}
    <div className={css.actions}><Tag tone={stateTone[rule.state]}>{RULE_STATES[rule.state]}</Tag><Level level={rule.level}/></div>
    <Loaded source={source}>{versions=>versions.map(version=>{
      const [tone,label]=decisions[version.status];
      const test=version.backtest;
      const own=version.author_id===me.id;
      return <section key={version.version} className={css.condition}>
        <header><span>Версия {version.version}</span><Tag tone={tone}>{label}</Tag></header>
        <Definition definition={version.definition} names={names}/>
        <small>{version.author||'Начальный набор'}, {when(version.created_at,'full')}{version.decided_by&&'. Решение: '+version.decided_by+', '+when(version.decided_at,'full')}{version.comment&&<><br/>{version.comment}</>}</small>
        {test&&<BacktestResult test={test}/>}
        <div className={css.actions}>
          {(analyst||approver)&&<Button busy={action.busy||test?.status==='running'} onClick={async()=>{setRunning('starting');const done=await act('/versions/'+version.version+'/backtest');setRunning(!!done);}}>{test?'Проверить на истории ещё раз':'Проверить на истории'}</Button>}
          {approver&&version.status==='draft'&&<Button kind="primary" busy={action.busy} disabled={own||test?.status!=='done'} title={own?'Своё правило утверждает другой сотрудник':test?.status!=='done'?'Сначала проверьте на истории':undefined} onClick={()=>act('/versions/'+version.version+'/approve')}>Утвердить</Button>}
          {(approver||analyst)&&version.status==='draft'&&<Confirm busy={action.busy} question="Отклонить эту версию?" onConfirm={()=>act('/versions/'+version.version+'/reject')}>Отклонить</Confirm>}
          {analyst&&<Button onClick={()=>edit(version)}>{version.version===Math.max(...versions.map(item=>item.version))?'Изменить':'Вернуть эту версию'}</Button>}
        </div>
      </section>;
    })}</Loaded>
  </Sheet>;
}

function Definition({definition,names}){
  const limits=[definition.objects?.length&&'только '+definition.objects.join(', '),definition.kinds?.length&&definition.kinds.map(kind=>KINDS[kind]||'весь процессинг').join(', '),definition.cities?.length&&'города: '+definition.cities.join(', '),definition.overrides&&'вместо правила '+definition.overrides,
    definition.days?.length&&WEEK.filter(([key])=>definition.days.includes(key)).map(([,name])=>name).join(', '),definition.from&&'с '+definition.from+' до '+definition.to,definition.repeat?'напоминать каждые '+definition.repeat+' мин':'без напоминаний'].filter(Boolean);
  return <div><ul style={{margin:0,paddingLeft:18}}>{definition.conditions.map((condition,index)=><li key={index}>{index>0&&<b>{definition.join==='all'?'И ':'ИЛИ '}</b>}{describe(condition,names||{})}</li>)}</ul><small>{limits.join('; ')}</small></div>;
}

function BacktestResult({test}){
  if(test.status==='running')return <Notice kind="info">Проверяем на истории{test.days>0&&<>: пройдено {number(test.checked)} из {number(test.days)} дней, найдено {number(test.total)}</>}. Окно можно закрыть.</Notice>;
  if(test.status==='failed')return <Notice>Проверка не завершилась: {test.error||'попробуйте ещё раз'}</Notice>;
  return <div className={css.stack}>
    <p><b>На истории: в среднем {number(test.per_day)} в день</b>, всего уведомлений {number(test.total)} за {number(test.checked)} дней{test.checked<test.days&&' (из '+number(test.days)+': на остальные не хватило времени)'}. {test.days<90&&'История загружена не за все 90 дней. '}Прошлые дни сравнивались с сегодняшней нормой.</p>
    <BacktestChart days={test.by_day}/>
    {test.examples?.length>0&&<Table rows={test.examples} columns={[{title:'Пример',show:row=>when(row.at)},{title:'Объект',show:row=>row.title},{title:'Почему сработало',wrap:true,show:row=>row.text}]}/>}
  </div>;
}

const splitList=text=>text.split(/[\s,;]+/).filter(Boolean);
function ListText({label,hint,value,onChange,numbers,placeholder}){
  const [text,setText]=useState((value||[]).join(', '));
  return <Text label={label} hint={hint} placeholder={placeholder} value={text} onChange={next=>{setText(next);const items=splitList(next);onChange(numbers?items.map(Number).filter(Number.isInteger):items);}}/>;
}

function FilterForm({filter,onChange,directories,simple}){
  const set=(key,value)=>onChange({...filter,[key]:value});
  const classes=directories.classes.map(item=>[item.id,item.name]);
  if(simple)return <Select label="Класс операций" value={filter.classes?.[0]} onChange={value=>onChange(value?{classes:[value]}:{})} options={classes} empty="Все операции"/>;
  const extra=['not_classes','not_codes','responses','kinds','not_kinds','devices','countries','not_countries','currencies','mcc','card','any'].some(key=>filter[key]?.length);
  return <>
    <Select label="Результат" value={filter.result} onChange={value=>set('result',value)} options={RESULTS} empty="Любой"/>
    <Select label="Движение денег" value={filter.direction} onChange={value=>set('direction',value)} options={{in:'Приход',out:'Расход'}} empty="Любое"/>
    <Amount label="Сумма от, сомони" value={filter.min_amount} onChange={value=>set('min_amount',value)}/>
    <Amount label="Сумма до, сомони" value={filter.max_amount} onChange={value=>set('max_amount',value)}/>
    <Many label="Классы операций" value={filter.classes} onChange={value=>set('classes',value)} options={classes} hint="Ничего не выбрано: подходят все"/>
    <ListText label="Коды операций" value={filter.codes} numbers onChange={value=>set('codes',value)} placeholder="700, 777"/>
    <details className={css.wide} open={extra||undefined}><summary>Ещё условия отбора</summary><div className={css.form}>
      <ListText label="Коды ответа" value={filter.responses} onChange={value=>set('responses',value)} placeholder="862, 820"/>
      <ListText label="Устройства" value={filter.devices} onChange={value=>set('devices',value)} placeholder="10000001"/>
      <ListText label="Страны" value={filter.countries} onChange={value=>set('countries',value)} placeholder="RU, TR"/>
      <ListText label="Кроме стран" value={filter.not_countries} onChange={value=>set('not_countries',value)} placeholder="TJ"/>
      <ListText label="Кроме кодов операций" value={filter.not_codes} numbers onChange={value=>set('not_codes',value)}/>
      <ListText label="Валюты, цифровой код" value={filter.currencies} onChange={value=>set('currencies',value)} placeholder="840"/>
      <ListText label="Категории торговцев (MCC)" value={filter.mcc} onChange={value=>set('mcc',value)} placeholder="6011"/>
      <Select label="Карта" value={filter.card} onChange={value=>set('card',value)} options={{own:'Карта банка',foreign:'Карта другого банка'}} empty="Любая"/>
      <Many label="Где прошла операция" value={filter.kinds} onChange={value=>set('kinds',value)} options={KINDS}/>
      <Many label="Кроме мест" value={filter.not_kinds} onChange={value=>set('not_kinds',value)} options={KINDS}/>
      <Many label="Кроме классов операций" value={filter.not_classes} onChange={value=>set('not_classes',value)} options={classes}/>
      {filter.any?.length>0&&<div className={css.wide}><small>В правиле есть отбор «одно из»: {filter.any.length} варианта. Он сохранится без изменений.</small></div>}
    </div></details>
  </>;
}

function ConditionForm({condition,index,object,join,onChange,onRemove,directories}){
  const c=condition,set=(key,value)=>onChange({...c,[key]:value});
  const kind=c.kind,simple=figures(kind,object);
  const minutes=(key,label,hint)=><Amount label={label} hint={hint} value={c[key]} onChange={value=>set(key,value)}/>;
  const share=isShare(c.metric);
  const windows=personal(object)?[[1440,'Сутки']]:share?[[5,'5 минут'],[10,'10 минут'],[15,'15 минут'],[30,'30 минут'],[60,'1 час']]:[[60,'1 час'],[1440,'Сутки']];
  return <section className={css.condition}>
    <header><span>Условие {index+1}</span>{onRemove&&<Button kind="ghost" onClick={onRemove}>Убрать</Button>}</header>
    <div className={css.form}>
      <Select label="Что ищем" value={kind} onChange={value=>onChange(blank(value,object))} options={ALLOWED[object].map(key=>[key,CONDITIONS[key]])}/>
      {['threshold','deviation'].includes(kind)&&<Select label="Показатель" value={c.metric} onChange={value=>onChange({...c,metric:value,window:kind==='deviation'&&isShare(value)?30:personal(object)&&kind==='deviation'?1440:60,min_diff:undefined,share:undefined})}
        options={Object.entries(MEASURES).filter(([key])=>kind==='threshold'||(personal(object)?['count','amount','amount_in','amount_out']:['count','amount','amount_in','amount_out','decline_share','tech_share','refunds']).includes(key))}/>}
      {kind==='deviation'&&<>
        <Select label="За период" value={c.window} onChange={value=>set('window',Number(value))} options={windows}/>
        <Amount label="Порог K" hint="Во сколько раз отклонение больше обычного разброса" value={c.k} onChange={value=>set('k',value)}/>
        <Amount label={share?'Минимальная разница, %':'Минимальная разница'} hint="Чтобы мелкие колебания не считались отклонением" percent={share} value={c.min_diff} onChange={value=>set('min_diff',value)}/>
        <Select label="В какую сторону" value={c.down?'down':'up'} onChange={value=>set('down',value==='down')} options={{up:'Больше обычного',down:'Меньше обычного'}}/>
        {share&&<><Amount label="Либо доля от, %" percent value={c.share} onChange={value=>set('share',value)}/><Amount label="Попыток не меньше" value={c.attempts} onChange={value=>set('attempts',value)}/></>}
      </>}
      {kind==='threshold'&&<>{minutes('window','За период, минут')}<Amount label={share?'Порог, %':'Порог'} percent={share} value={c.value} onChange={value=>set('value',value)}/>{share&&<Amount label="Попыток не меньше" value={c.attempts} onChange={value=>set('attempts',value)}/>}</>}
      {kind==='series'&&<>{minutes('window','За период, минут')}{minutes('count','Операций не меньше')}{minutes('distinct','Разных карт не меньше','Можно не указывать')}</>}
      {kind==='streak'&&minutes('count','Операций подряд')}
      {kind==='silence'&&minutes('count','Сколько операций ожидалось','Чем меньше число, тем раньше сработает')}
      {kind==='new_value'&&<Select label="Что новое" value={c.attr} onChange={value=>set('attr',value)} options={ATTRS}/>}
      {kind==='dormant'&&minutes('days','Дней без операций')}
      {['drain','transit'].includes(kind)&&<>{minutes('window','За период, минут')}{minutes('count','Операций не меньше')}<Amount label={kind==='drain'?'Доля остатка, %':'Доля прихода, %'} percent value={c.share} onChange={value=>set('share',value)}/>{kind==='drain'&&<Amount label="Сумма не меньше, сомони" value={c.value} onChange={value=>set('value',value)}/>}</>}
      {kind==='two_countries'&&minutes('window','Между операциями, минут')}
      {kind==='source_silent'&&<>{minutes('window','Молчит днём, минут')}{minutes('night','Молчит ночью, минут')}</>}
      {kind==='sequence'&&<>{minutes('count','Первых событий')}{c.count>1&&minutes('window','За период, минут')}</>}
      {!['unknown_code','source_silent','orphan_refund'].includes(kind)&&<FilterForm key={kind} filter={c.filter||{}} onChange={filter=>set('filter',filter)} directories={directories} simple={simple}/>}
      {join==='all'&&<Check label="Условие НЕ выполняется" checked={c.not} onChange={value=>set('not',value)}/>}
    </div>
    {kind==='sequence'&&<section className={css.condition}><header>Затем</header><div className={css.form}>
      <Amount label="В течение, минут" value={c.then.within} onChange={value=>set('then',{...c.then,within:value})}/>
      <Amount label="Общая сумма от, сомони" value={c.then.min_sum} onChange={value=>set('then',{...c.then,min_sum:value})}/>
      <FilterForm filter={c.then.filter} onChange={filter=>set('then',{...c.then,filter})} directories={directories}/>
    </div></section>}
  </section>;
}

function Editor({id,rule:initial,directories,names,rules,onClose,onSaved}){
  // Every condition keeps a key of its own, so removing one does not mix up what was typed in others.
  const [rule,setRule]=useState(()=>({...initial,definition:{...initial.definition,conditions:initial.definition.conditions.map((condition,key)=>({...condition,key}))}}));
  const [next,setNext]=useState(100);
  const action=useAction();
  const recipients=useLoad('/settings');
  const d=rule.definition;
  const set=(key,value)=>setRule({...rule,[key]:value});
  const define=change=>set('definition',{...d,...change});
  const condition=(kind,object=d.object)=>{setNext(next+1);return {...blank(kind,object),key:next};};
  const save=()=>action.run(async()=>{
    const definition=clean({...d,conditions:d.conditions.map(({key,...rest})=>rest)});
    const result=await request(id?'/rules/'+id:'/rules',{method:id?'PUT':'POST',body:{code:'',group:rule.group,name:rule.name.trim(),level:rule.level,comment:rule.comment.trim(),definition:{repeat:0,...definition}}});
    await onSaved(result.id);
  });
  const narrow=['device','channel'].includes(d.object);
  return <Sheet wide title={id?'Новая версия правила':'Новое правило'} note="Сохранится как черновик. Работающая версия не изменится до утверждения." onClose={onClose}
    footer={<><Button kind="primary" busy={action.busy} disabled={!rule.name.trim()} onClick={save}>Сохранить черновик</Button><Button onClick={onClose}>Отменить</Button>{!rule.name.trim()&&<span>Укажите название</span>}</>}>
    <Notice>{action.error}</Notice>
    <div className={css.form}>
      <Text label="Название" wide value={rule.name} onChange={value=>set('name',value)} maxLength={120} autoFocus/>
      <Select label="Уровень" value={rule.level} onChange={value=>set('level',value)} options={LEVELS} hint={{critical:'Приходит всегда, без предела за смену',info:'Только в ленте, без отправки'}[rule.level]}/>
      <Select label="Следит за" value={d.object} onChange={value=>define({object:value,conditions:[condition(ALLOWED[value].includes('deviation')?'deviation':ALLOWED[value][0],value)],objects:[],kinds:[],cities:[],overrides:''})} options={Object.keys(ALLOWED).map(key=>[key,OBJECTS[key]])}/>
    </div>
    <section className={css.stack}>
      {d.conditions.map((item,index)=><ConditionForm key={item.key+item.kind} condition={item} index={index} object={d.object} join={d.join} directories={directories}
        onChange={value=>define({conditions:d.conditions.map((old,place)=>place===index?{...value,key:item.key}:old)})} onRemove={d.conditions.length>1&&(()=>define({conditions:d.conditions.filter((_,place)=>place!==index)}))}/>)}
      <div className={css.actions}>
        {d.conditions.length<6&&<Button onClick={()=>define({conditions:[...d.conditions,condition(ALLOWED[d.object][0])]})}>Добавить условие</Button>}
        {d.conditions.length>1&&<Segments label="Как соединить условия" value={d.join} onChange={value=>define({join:value,conditions:value==='any'?d.conditions.map(({not,...rest})=>rest):d.conditions})} options={{any:'Достаточно одного (ИЛИ)',all:'Все сразу (И)'}}/>}
      </div>
      <div className={css.message}><b>Правило сработает, если:</b>{'\n'}{d.conditions.map(item=>describe(clean({...item,then:item.then}),names)).join(d.join==='all'?'\nИ ':'\nИЛИ ')}</div>
    </section>
    <section><h3>Где и когда</h3><div className={css.form}>
      {!['code','source','operation'].includes(d.object)&&<ListText label="Только эти объекты" hint="Номера через запятую. Пусто: все" value={d.objects} onChange={value=>define({objects:value})}/>}
      {d.objects?.length>0&&<Select label="Вместо общего правила" value={d.overrides} onChange={value=>define({overrides:value})} options={rules.filter(item=>item.id!==id&&item.definition.object===d.object).map(item=>[item.code,item.code+' '+item.name])} empty="Работать вместе с ним" hint="Для этих объектов общее правило не проверяется"/>}
      {d.object==='device'&&<ListText label="Города" value={d.cities} onChange={value=>define({cities:value})}/>}
      <Amount label="Напоминать каждые, минут" hint="0: не напоминать" value={d.repeat} onChange={value=>define({repeat:value||0})}/>
      <Text label="Действует с" type="time" value={d.from} onChange={value=>define({from:value})}/>
      <Text label="до" type="time" value={d.to} onChange={value=>define({to:value})} hint="Пусто: круглосуточно"/>
      {narrow&&<Many label={d.object==='channel'?'Каналы':'Виды устройств'} value={d.kinds} onChange={value=>define({kinds:value})} options={d.object==='channel'?{all:'Весь процессинг',...KINDS}:Object.fromEntries(Object.entries(KINDS).filter(([key])=>!['app','abs','foreign'].includes(key)))}/>}
      <Many label="Дни недели" value={d.days} onChange={value=>define({days:value.sort()})} options={WEEK} hint="Ничего не выбрано: каждый день"/>
      {recipients.data?.recipients.length>0&&<Many label="Кому отправлять" value={d.recipients} onChange={value=>define({recipients:value})} options={recipients.data.recipients.map(item=>[item.id,item.name])} hint="Никто не выбран: вся дежурная смена"/>}
      <Text label="Что и почему изменили" wide value={rule.comment} onChange={value=>set('comment',value)} maxLength={500} hint="Увидит тот, кто утверждает"/>
    </div></section>
  </Sheet>;
}
