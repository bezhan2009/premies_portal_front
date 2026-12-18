import React,{useState,useEffect} from 'react';

// Activates all cards of a finished mass issue (go-backend /card-activations).
const base='http://10.65.10.20:7575/card-activations';
async function api(path,body){const r=await fetch(base+path,{method:body?'POST':'GET',body:body&&JSON.stringify(body),cache:'no-store',headers:{Authorization:`Bearer ${localStorage.getItem('access_token')||''}`,'Content-Type':'application/json'}});let data;try{data=await r.json()}catch{data={}};if(!r.ok)throw new Error(data.error||`Сервис вернул HTTP ${r.status}`);return data}
const labels={pending:'В очереди',waiting_card:'Ждёт загрузки в ПЦ',processing:'Активируется',completed:'Активна',failed:'Не активирована'};
const loadDelay=30*60*1000;

export default function ActivationPanel({issue}){
 const ref=issue.batch.id,[view,setView]=useState(null),[loaded,setLoaded]=useState(()=>new Set()),[checked,setChecked]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState(''),[failedOnly,setFailedOnly]=useState(false),[page,setPage]=useState(1);
 const cards=(issue.items||[]).filter(i=>i.status==='completed'&&i.result?.card?.card_id&&i.client_code).map(i=>({row:i.row,card_id:String(i.result.card.card_id),client_code:i.client_code,name:i.result.client_data?.name||i.result.client?.name||''}));
 const queued=new Map((view?.items||[]).map(i=>[i.card_id,i])),fresh=cards.filter(c=>!queued.has(c.card_id)),missing=fresh.filter(c=>!loaded.has(c.card_id)),ready=fresh.filter(c=>loaded.has(c.card_id));
 const finished=issue.batch.status!=='running',missingKey=missing.map(c=>c.card_id).join(),active=!!view?.active;
 useEffect(()=>{let on=true;api('/'+ref).then(v=>on&&setView(v)).catch(e=>on&&setError(e.message));return()=>{on=false}},[ref]);
 useEffect(()=>{if(!active)return;let on=true;const timer=setInterval(()=>api('/'+ref).then(v=>on&&setView(v)).catch(()=>{}),4000);return()=>{on=false;clearInterval(timer)}},[ref,active]);
 // Which of the cards processing already knows; asked again every minute until all are there.
 useEffect(()=>{
  if(!view||!finished||!missingKey)return;
  let on=true,timer;const ids=missingKey.split(',');
  const check=async()=>{try{const found=[];for(let i=0;i<ids.length&&on;i+=200)found.push(...(await api('/presence',{card_ids:ids.slice(i,i+200)})).loaded);if(!on)return;setError('');setChecked(true);if(found.length)setLoaded(s=>new Set([...s,...found]));else timer=setTimeout(check,60000)}catch(e){if(on){setError(e.message);timer=setTimeout(check,60000)}}};
  timer=setTimeout(check,checked?60000:0);
  return()=>{on=false;clearTimeout(timer)};
 },[!!view,finished,missingKey]);
 async function activate(list){setBusy(true);setError('');try{setView(await api('',{source_ref:ref,items:list.map(({row,card_id,client_code})=>({row,card_id,client_code}))}))}catch(e){setError(e.message)}finally{setBusy(false)}}
 if(!cards.length)return null;
 const c=view?.counts||{},failed=(view?.items||[]).filter(i=>i.status==='failed'),late=Date.now()-new Date(issue.batch.updated_at).getTime()>loadDelay;
 const names=new Map(cards.map(x=>[x.card_id,x.name])),list=failedOnly?failed:view?.items||[],pages=Math.max(1,Math.ceil(list.length/25)),at=Math.min(page,pages),rows=list.slice((at-1)*25,at*25);
 return <section className="mi-panel mi-activation" aria-label="Активация карт">
  <div className="mi-section-title"><div><h2>Активация карт</h2><p>{view?.items?.length?active?'Активация идёт на сервере, страницу можно закрыть.':'Активация завершена.':`Выпущено карт: ${cards.length}. Их можно активировать одной кнопкой, когда все загрузятся в ПЦ.`}</p></div></div>
  {error&&<div className="mi-error" role="alert">{error}</div>}
  {!finished&&<p className="mi-help">Дождитесь окончания выпуска карт.</p>}
  {finished&&view&&fresh.length>0&&<div className="mi-actions">
   {!missing.length?<button className="mi-button primary" disabled={busy} onClick={()=>activate(fresh)}>{busy?'Запускаем…':queued.size?`Активировать новые карты (${fresh.length})`:`Активировать все карты (${fresh.length})`}</button>
    :<p className="mi-activation-wait" role="status">{checked?<>Загружено в ПЦ: <b>{ready.length} из {fresh.length}</b>. Проверяем каждую минуту. Кнопка активации появится, когда загрузятся все карты.</>:'Проверяем, загружены ли карты в ПЦ…'}</p>}
   {missing.length>0&&late&&ready.length>0&&<button className="mi-button" disabled={busy} onClick={()=>activate(ready)}>Активировать загруженные ({ready.length})</button>}
  </div>}
  {view?.items?.length>0&&<>
   <div className="mi-stats"><span>Карт <b>{view.items.length}</b></span><span>Активны <b>{c.completed||0}</b></span><span>В работе <b>{(c.pending||0)+(c.waiting_card||0)+(c.processing||0)}</b></span><span>Не активированы <b>{c.failed||0}</b></span></div>
   {failed.length>0&&<div className="mi-actions"><button className="mi-button primary" disabled={busy} onClick={()=>activate(failed)}>Повторить ({failed.length})</button><label className="mi-check"><input type="checkbox" checked={failedOnly} onChange={e=>{setFailedOnly(e.target.checked);setPage(1)}}/> Только не активированные</label></div>}
   <div className="mi-table-scroll"><table><thead><tr><th>Строка</th><th>Клиент</th><th>ID карты</th><th>Статус</th><th>Результат</th></tr></thead><tbody>{rows.map(i=><tr key={i.id}><td>{i.row}</td><td><strong>{names.get(i.card_id)||'—'}</strong><small className="mi-mono">{i.client_code}</small></td><td className="mi-mono">{i.card_id}</td><td><span className={`mi-status ${i.status==='waiting_card'?'processing':i.status}`}>{labels[i.status]||i.status}</span></td><td>{i.message}</td></tr>)}</tbody></table></div>
   {pages>1&&<div className="mi-pagination"><span>Страница {at} из {pages}</span><button className="mi-button" disabled={at===1} onClick={()=>setPage(at-1)}>←</button><button className="mi-button" disabled={at>=pages} onClick={()=>setPage(at+1)}>→</button></div>}
  </>}
 </section>;
}
