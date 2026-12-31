import {useCallback,useEffect,useRef,useState} from 'react';

const money=minor=>(minor/100).toLocaleString('ru-RU',{minimumFractionDigits:2,maximumFractionDigits:2})+' TJS';
const PARTS=[['proxy','Proxy Pay, не оплачено'],['qr','QR-кешбэк, не выплачен'],['atm','Комиссии банкоматов, не проведены'],['retry','Proxy Pay, отказ АБС: отправить ещё раз']];
const STATUS={loading:['processing','Загрузка'],ready:['blue','Посчитано'],paying:['processing','Оплата'],done:['green','Готово'],partial:['orange','Оплачено не всё'],failed:['red','Не выполнено'],stopped:['default','Остановлено']};
const days=run=>run.from===run.to?run.from.split('-').reverse().join('.'):run.from.split('-').reverse().join('.')+' – '+run.to.split('-').reverse().join('.');
const reason=error=>error?.response?.data?.error||'Сервер не ответил. Обновите страницу и проверьте состояние перед повтором.';
const label={display:'block',fontWeight:600,marginBottom:6};

// Loads a period of Proxy Pay, QR cashback and ATM commissions again and pays what is still unpaid.
// The components of the page come in "ui", so the card looks like its neighbours.
export default function DayRepair({ui,api,dayjs,formatDate}){
  const {Alert,Button,Card,Checkbox,DatePicker,Modal,Space,Tag,Text}=ui;
  const [data,setData]=useState(null);
  const [hidden,setHidden]=useState(false);
  const [error,setError]=useState('');
  const [busy,setBusy]=useState(false);
  const [from,setFrom]=useState(()=>dayjs().format('YYYY-MM-DD'));
  const [to,setTo]=useState(()=>dayjs().format('YYYY-MM-DD'));
  const [chosen,setChosen]=useState({proxy:true});
  const [asking,setAsking]=useState(false);
  const plan=useRef('');
  const run=data?.run;
  const working=run?.status==='loading'||run?.status==='paying';

  const refresh=useCallback(async()=>{
    try{
      const answer=(await api.get('/daily-tasks/repair')).data;
      if(answer?.run&&answer.run.id!==plan.current){plan.current=answer.run.id;setChosen({proxy:true});}
      setData(answer);setError('');
    }catch(e){
      // A server without this feature: the card has nothing to offer there.
      if(e?.response?.status===404)setHidden(true);else setError(reason(e));
    }
  },[api]);
  useEffect(()=>{refresh();},[refresh]);
  useEffect(()=>{
    if(!working)return;
    const timer=setInterval(refresh,3000);
    return ()=>clearInterval(timer);
  },[working,refresh]);

  const act=async request=>{
    setBusy(true);setError('');
    let failure='';
    try{await request();}catch(e){failure=reason(e);}
    await refresh();
    setError(failure);setBusy(false);
  };
  if(hidden)return null;

  const parts=PARTS.filter(([key])=>data?.plan?.[key]?.count>0&&(key!=='retry'||data.can_retry));
  const picked=parts.filter(([key])=>chosen[key]);
  const total=picked.reduce((sum,[key])=>sum+data.plan[key].minor,0);
  const count=picked.reduce((sum,[key])=>sum+data.plan[key].count,0);
  const lastDay=dayjs(from).add((data?.max_days||7)-1,'day');
  const future=d=>d&&d.isAfter(dayjs(),'day');
  const state=run&&(STATUS[run.status]||['default',run.status]);

  return <Card title="Proxy Pay, QR-кешбэк и комиссии банкоматов: загрузить и оплатить период" style={{marginBottom:24,borderRadius:16}}>
    <Space direction="vertical" size={16} style={{width:'100%'}}>
      <Text type="secondary">Загружает операции выбранных дней заново и показывает, что ещё не оплачено. Деньги уходят только после вашего подтверждения. Оплаченное второй раз не отправляется.</Text>
      <Space wrap size={16} align="end">
        <div><span style={label}>С какого дня</span>
          <DatePicker aria-label="С какого дня" allowClear={false} format="DD.MM.YYYY" value={dayjs(from)} disabled={working} disabledDate={future} style={{width:160}}
            onChange={d=>{const day=d.format('YYYY-MM-DD');setFrom(day);if(to<day||dayjs(to).diff(d,'day')>=(data?.max_days||7))setTo(day);}}/></div>
        <div><span style={label}>По какой день</span>
          <DatePicker aria-label="По какой день" allowClear={false} format="DD.MM.YYYY" value={dayjs(to)} disabled={working} disabledDate={d=>future(d)||d.isBefore(dayjs(from),'day')||d.isAfter(lastDay,'day')} style={{width:160}}
            onChange={d=>setTo(d.format('YYYY-MM-DD'))}/></div>
        <Button size="large" type={run?.status==='ready'?'default':'primary'} loading={busy&&!working&&!asking} disabled={working||busy||!data}
          onClick={()=>act(()=>api.post('/daily-tasks/repair',{from,to}))}>Загрузить и посчитать</Button>
        {working&&<Button size="large" danger disabled={busy} onClick={()=>act(()=>api.delete('/daily-tasks/repair/'+run.id))}>Остановить</Button>}
      </Space>
      {error&&<Alert type="error" showIcon message={error}/>}
      {run&&<div aria-live="polite">
        <Space wrap size={8}><Tag color={state[0]}>{state[1]}</Tag><Text strong>{days(run)}</Text><Text>{run.message}</Text></Space>
        <div><Text type="secondary">Посчитал: {run.created_login||'—'}, {formatDate(run.created_at)}{run.confirmed_at?`. Подтвердил: ${run.confirmed_login||'—'}, ${formatDate(run.confirmed_at)}, ${money(run.total_minor)}`:''}</Text></div>
      </div>}
      {run?.status==='ready'&&(parts.length?<div>
        <span style={label}>Что оплатить</span>
        <Space direction="vertical" size={8}>
          {parts.map(([key,name])=><Checkbox key={key} checked={!!chosen[key]} disabled={busy} onChange={e=>setChosen({...chosen,[key]:e.target.checked})}>
            {name}: {data.plan[key].count} на {money(data.plan[key].minor)}</Checkbox>)}
          {data.plan.deposits.count>0&&<Text type="secondary">Вместе с Proxy Pay завершится списание с депозита по {data.plan.deposits.count} уже оплаченным операциям.</Text>}
          <Button type="primary" size="large" disabled={!picked.length||busy} onClick={()=>setAsking(true)}>{picked.length?`Оплатить ${count} на ${money(total)}`:'Выберите, что оплатить'}</Button>
        </Space>
      </div>:<Alert type="success" showIcon message="За этот период всё оплачено"/>)}
      {data?.notes?.length>0&&<Alert type="warning" showIcon message={run.status==='ready'?'Останется без оплаты':'Примечания'}
        description={<ul style={{margin:0,paddingLeft:18}}>{data.notes.map((note,i)=><li key={i}>{note}</li>)}</ul>}/>}
      {data?.history?.length>0&&<details><summary style={{cursor:'pointer'}}>Предыдущие запуски</summary>
        <ul style={{margin:'8px 0 0',paddingLeft:18}}>{data.history.map(old=><li key={old.id}>{formatDate(old.created_at)}, {old.created_login||'—'}: {days(old)}, {(STATUS[old.status]?.[1]||old.status).toLowerCase()}{old.total_minor?', '+money(old.total_minor):''}. {old.message}</li>)}</ul></details>}
    </Space>
    <Modal title="Подтвердите оплату" open={asking} okText={`Оплатить ${money(total)}`} cancelText="Отмена" confirmLoading={busy}
      onCancel={()=>setAsking(false)}
      onOk={async()=>{await act(()=>api.post(`/daily-tasks/repair/${run.id}/pay`,{parts:picked.map(([key])=>key),total_minor:total,confirmed:true}));setAsking(false);}}>
      {asking&&run&&<><p>Будут отправлены настоящие платежи за {days(run)}:</p>
        <ul>{picked.map(([key,name])=><li key={key}>{name}: {data.plan[key].count} на {money(data.plan[key].minor)}</li>)}</ul>
        <p><strong>Всего {money(total)}</strong></p></>}
    </Modal>
  </Card>;
}
