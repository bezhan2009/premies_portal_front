import React,{useState,useEffect,useRef} from 'react';
import * as XLSX from 'xlsx';
import {newRequestID} from './requestID.js';
import {notifyApi,notifyLabels,serviceLabels,sourceLabels,parseNotificationWorkbook,exportNotifications,maskPhone,when,normalizePhone} from './notify.js';

// Polls a notification batch while it is running.
export function useNotificationBatch(id,tick=0){
 const [view,setView]=useState(null),[error,setError]=useState('');
 useEffect(()=>{if(!id){setView(null);return}let active=true,timer;const load=()=>notifyApi(`/batches/${id}`).then(v=>{if(!active)return;setView(v);setError('');if(v.batch.status==='running')timer=setTimeout(load,5000)}).catch(e=>{if(active){setError(e.message);timer=setTimeout(load,10000)}});load();return()=>{active=false;clearTimeout(timer)}},[id,tick]);
 return [view,setView,error];
}

export function RequestLogs({batchID,item,onClose}){
 const [rows,setRows]=useState(null),[error,setError]=useState(''),ref=useRef(null);
 useEffect(()=>{let active=true,timer;const load=()=>notifyApi(`/batches/${batchID}/requests?item_id=${item.id}`).then(d=>{if(active){setRows(d.items||[]);if(['pending','waiting_card','processing'].includes(item.status))timer=setTimeout(load,5000)}}).catch(e=>active&&setError(e.message));load();return()=>{active=false;clearTimeout(timer)}},[batchID,item.id,item.status]);
 useEffect(()=>{ref.current?.scrollIntoView({behavior:'smooth',block:'nearest'})},[]);
 return <section ref={ref} className="mi-client-logs mi-notify-logs" aria-label={`Запросы в ПЦ, карта ${item.card_id}`}>
  <div className="mi-log-heading"><div><h3>Запросы в ПЦ · карта {item.card_id}</h3><p>Телефон {item.phone||item.raw_phone} · попыток {item.attempts}</p></div><span className={`mi-status ${item.status}`}>{notifyLabels[item.status]||item.status}</span><button className="mi-button" onClick={onClose}>Закрыть</button></div>
  {error&&<div className="mi-error">{error}</div>}
  {!rows?<p className="mi-log-message">Загрузка…</p>:!rows.length?<div className="mi-log-empty">Запросы ещё не отправлялись.</div>:<ol className="mi-request-list">{rows.map(r=><li key={r.id} className={r.http_status>=200&&r.http_status<300&&!r.error?'ok':'bad'}><header><strong>{r.method} {r.service?r.service.toUpperCase()+' · ':''}{r.url.replace(/^https?:\/\/[^/]+/,'')}</strong><span>{r.error?'нет ответа':'HTTP '+r.http_status} · {r.duration_ms} мс · {when(r.created_at)}</span></header>{r.request_body&&<details><summary>Запрос</summary><pre>{pretty(r.request_body)}</pre></details>}<details open={!(r.http_status>=200&&r.http_status<300)}><summary>Ответ</summary><pre>{r.error||pretty(r.response_body)||'—'}</pre></details></li>)}</ol>}
 </section>;
}
const pretty=s=>{try{return JSON.stringify(JSON.parse(s),null,2)}catch{return s}};

export function NotificationTable({view,onRetry,busy}){
 const [logs,setLogs]=useState(null),[page,setPage]=useState(1),[filter,setFilter]=useState('');
 const items=(view?.items||[]).filter(i=>!filter||i.status===filter),pages=Math.max(1,Math.ceil(items.length/25)),rows=items.slice((page-1)*25,page*25),c=view?.counts||{},b=view?.batch;
 const logItem=view?.items?.find(i=>i.id===logs);
 useEffect(()=>{setPage(1)},[filter,b?.id]);
 if(!view)return null;
 const waiting=(c.pending||0)+(c.waiting_card||0)+(c.processing||0);
 return <div className="mi-notify-result">
  <div className="mi-stats"><span>Карт <b>{b.total}</b></span><span>Подключено <b>{c.completed||0}</b></span><span>В работе <b>{waiting}</b></span><span>Ошибки <b>{(c.failed||0)+(c.invalid||0)}</b></span></div>
  {waiting>0&&<p className="mi-help">Карты загружаются в ПЦ с задержкой до 15 минут. Пока карты нет в ПЦ, запрос повторяется каждую минуту (до 30 минут). Страницу можно закрыть — установка продолжится на сервере.</p>}
  <div className="mi-actions"><select aria-label="Фильтр по статусу" value={filter} onChange={e=>setFilter(e.target.value)}><option value="">Все статусы</option>{Object.entries(notifyLabels).filter(([k])=>c[k]).map(([k,l])=><option key={k} value={k}>{l} ({c[k]})</option>)}</select>{(c.failed||0)>0&&<button className="mi-button" disabled={busy} onClick={onRetry}>Повторить ошибки ({c.failed})</button>}<button className="mi-button" disabled={!view.items?.length} onClick={()=>XLSX.writeFile(exportNotifications(view),`sms-3ds-${b.id.slice(0,8)}.xlsx`)}>↓ Выгрузить Excel</button></div>
  <div className="mi-table-scroll"><table><thead><tr><th>Строка</th><th>ID карты</th><th>Телефон</th><th>Код клиента</th><th>Статус</th><th>SMS</th><th>3DS</th><th>Результат</th><th>Логи</th></tr></thead><tbody>{rows.map(i=><tr key={i.id}><td>{i.row}</td><td className="mi-mono">{i.card_id}</td><td className="mi-mono">{i.phone||i.raw_phone}</td><td className="mi-mono">{i.client_code||'—'}</td><td><span className={`mi-status ${i.status}`}>{notifyLabels[i.status]||i.status}</span></td><td>{serviceLabels[i.sms_status]||'—'}</td><td>{serviceLabels[i.tds_status]||'—'}</td><td>{i.message}</td><td>{i.status!=='invalid'?<button className="mi-log-button" aria-expanded={logs===i.id} onClick={()=>setLogs(logs===i.id?null:i.id)}>{logs===i.id?'Скрыть':'Запросы'}</button>:'—'}</td></tr>)}</tbody></table></div>
  {pages>1&&<div className="mi-pagination"><span>Страница {page} из {pages}</span><button className="mi-button" disabled={page===1} onClick={()=>setPage(p=>p-1)}>←</button><button className="mi-button" disabled={page>=pages} onClick={()=>setPage(p=>p+1)}>→</button></div>}
  {logItem&&<RequestLogs key={logItem.id} batchID={b.id} item={logItem} onClose={()=>setLogs(null)}/>}
 </div>;
}

// SMS + 3DS block under a finished mass card issue.
export function MassNotifyPanel({issue}){
 const [batchID,setBatchID]=useState(null),[tick,setTick]=useState(0),[checked,setChecked]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState(''),request=useRef(null);
 const [view,setView,loadError]=useNotificationBatch(batchID,tick);
 useEffect(()=>{let active=true;setChecked(false);setBatchID(null);request.current=null;notifyApi(`/batches?source=mass_issuance&source_ref=${encodeURIComponent(issue.batch.id)}`).then(d=>{if(active){setBatchID(d.items?.[0]?.id||null);setChecked(true)}}).catch(e=>{if(active){setError(e.message);setChecked(true)}});return()=>{active=false}},[issue.batch.id]);
 const cards=(issue.items||[]).filter(i=>i.status==='completed'&&i.result?.card?.card_id),withPhone=cards.filter(i=>normalizePhone(i.values?.phone)),missing=cards.length-withPhone.length,running=issue.batch.status==='running';
 async function install(){setBusy(true);setError('');try{request.current??=newRequestID();const v=await notifyApi('/batches',{method:'POST',body:JSON.stringify({request_id:request.current,name:issue.batch.name,source:'mass_issuance',source_ref:issue.batch.id,items:withPhone.map(i=>({row:i.row,card_id:String(i.result.card.card_id),phone:i.values.phone,client_code:i.client_code||''}))})});setView(v);setBatchID(v.batch.id)}catch(e){setError(e.message)}finally{setBusy(false)}}
 async function retry(){setBusy(true);setError('');try{setView(await notifyApi(`/batches/${batchID}/retry`,{method:'POST'}));setTick(t=>t+1)}catch(e){setError(e.message)}finally{setBusy(false)}}
 if(!cards.length)return null;
 return <section className="mi-panel mi-notify-panel" aria-label="SMS и 3DS">
  <div className="mi-section-title"><div><h2>SMS и 3DS</h2><p>{batchID?`Установка от ${when(view?.batch?.created_at)} · ${notifyLabels[view?.batch?.status]||'…'}`:`Подключение SMS-уведомлений и 3-D Secure на номер клиента из файла. Выпущено карт: ${cards.length}${missing?`, без телефона в файле: ${missing}`:''}.`}</p></div></div>
  {(error||loadError)&&<div className="mi-error" role="alert">{error||loadError}</div>}
  {batchID?<NotificationTable view={view} busy={busy} onRetry={retry}/>:checked&&<div className="mi-actions">{withPhone.length?<button className="mi-button primary" disabled={busy||running} onClick={install}>{busy?'Подождите…':`Установить SMS и 3DS (${withPhone.length})`}</button>:<p className="mi-help">В файле выпуска нет телефонов клиентов. Используйте раздел «Уведомления» и загрузите ID карт с телефонами.</p>}{running&&<p className="mi-help">Дождитесь окончания выпуска карт.</p>}</div>}
 </section>;
}

export function NotificationsSection(){
 const inputRef=useRef(null),request=useRef(null),[file,setFile]=useState(null),[rows,setRows]=useState([]),[busy,setBusy]=useState(false),[error,setError]=useState(''),[history,setHistory]=useState([]),[batchID,setBatchID]=useState(null),[tick,setTick]=useState(0),[page,setPage]=useState(1);
 const [view,setView,loadError]=useNotificationBatch(batchID,tick);
 const loadHistory=()=>notifyApi('/batches').then(d=>setHistory(d.items||[])).catch(e=>setError(e.message));
 useEffect(()=>{loadHistory()},[]);
 useEffect(()=>{if(view?.batch?.status==='finished')loadHistory()},[view?.batch?.status]);
 async function choose(f){if(!f)return;setError('');setBatchID(null);setRows([]);setFile(null);request.current=null;try{if(!/\.xlsx?$/i.test(f.name))throw new Error('Выберите файл .xlsx или .xls');if(f.size>10*1024*1024)throw new Error('Размер файла не должен превышать 10 МБ');setRows(parseNotificationWorkbook(await f.arrayBuffer()));setFile(f);setPage(1)}catch(e){setError(e.message)}finally{if(inputRef.current)inputRef.current.value=''}}
 const valid=rows.filter(r=>!r.problem);
 async function install(){setBusy(true);setError('');try{request.current??=newRequestID();const v=await notifyApi('/batches',{method:'POST',body:JSON.stringify({request_id:request.current,name:file.name,source:'upload',items:valid.map(r=>({row:r.row,card_id:r.card_id,phone:r.phone,client_code:r.client_code}))})});setView(v);setBatchID(v.batch.id);setRows([]);setFile(null);loadHistory()}catch(e){setError(e.message)}finally{setBusy(false)}}
 async function retry(){setBusy(true);setError('');try{setView(await notifyApi(`/batches/${batchID}/retry`,{method:'POST'}));setTick(t=>t+1);loadHistory()}catch(e){setError(e.message)}finally{setBusy(false)}}
 const preview=rows.slice((page-1)*25,page*25),pages=Math.max(1,Math.ceil(rows.length/25));
 return <>
  {(error||loadError)&&<div className="mi-error" role="alert">{error||loadError}</div>}
  <section className="mi-panel"><div className="mi-section-title"><div><h2>Установка SMS и 3DS</h2><p>Загрузите Excel со столбцами «ID карты» и «Телефон» (можно добавить «Код клиента»). Для каждой карты будут подключены SMS-уведомления и 3-D Secure на этот номер.</p></div><a className="mi-button" download href="/assets/mass-notifications-template.xlsx">↓ Скачать шаблон Excel</a></div>
   <div className="mi-upload" onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();if(!busy)choose(e.dataTransfer.files[0])}}><div className="mi-upload-icon">↑</div><strong>{file?file.name:'Загрузите Excel с картами'}</strong><p>{file?`${rows.length} строк, к установке ${valid.length}`:'Перетащите файл сюда или выберите на компьютере'}</p><button className="mi-button" disabled={busy} onClick={()=>inputRef.current?.click()}>Загрузить Excel</button><input ref={inputRef} type="file" accept=".xlsx,.xls" hidden onChange={e=>choose(e.target.files[0])}/></div>
   <p className="mi-help">Телефон: 992XXXXXXXXX или 9 цифр. Новые карты появляются в ПЦ до 15 минут — запрос повторяется автоматически. Все запросы и ответы ПЦ сохраняются.</p>
   {rows.length>0&&<><div className="mi-actions"><button className="mi-button primary" disabled={busy||!valid.length} onClick={install}>{busy?'Подождите…':`Установить SMS и 3DS (${valid.length})`}</button><button className="mi-button" disabled={busy} onClick={()=>{setRows([]);setFile(null);request.current=null}}>Отменить</button></div>
    <div className="mi-table-scroll"><table><thead><tr><th>Строка</th><th>ID карты</th><th>Телефон</th><th>Код клиента</th><th>Проверка</th></tr></thead><tbody>{preview.map(r=><tr key={r.row}><td>{r.row}</td><td className="mi-mono">{r.card_id}</td><td className="mi-mono">{r.normalized||r.phone}</td><td className="mi-mono">{r.client_code||'—'}</td><td>{r.problem?<span className="mi-status invalid">{r.problem}</span>:<span className="mi-status ready">Готово</span>}</td></tr>)}</tbody></table></div>
    {pages>1&&<div className="mi-pagination"><span>Страница {page} из {pages}</span><button className="mi-button" disabled={page===1} onClick={()=>setPage(p=>p-1)}>←</button><button className="mi-button" disabled={page>=pages} onClick={()=>setPage(p=>p+1)}>→</button></div>}</>}
  </section>
  {batchID&&<section className="mi-panel"><div className="mi-section-title"><div><h2>{view?.batch?.name||'Установка'}</h2><p>{view?`${sourceLabels[view.batch.source]||view.batch.source} · ${view.batch.username} · ${when(view.batch.created_at)} · ${notifyLabels[view.batch.status]||view.batch.status}`:'Загрузка…'}</p></div><button className="mi-button" onClick={()=>setBatchID(null)}>Закрыть</button></div><NotificationTable view={view} busy={busy} onRetry={retry}/></section>}
  <section className="mi-panel"><div className="mi-section-title"><div><h2>История установок</h2><p>Последние 100 установок SMS и 3DS (массовый выпуск и файлы)</p></div><button className="mi-button" onClick={loadHistory}>Обновить</button></div>
   <div className="mi-table-scroll"><table className="mi-history-table"><thead><tr><th>Дата</th><th>Источник</th><th>Файл / выпуск</th><th>Сотрудник</th><th>Карт</th><th>Подключено</th><th>Ошибки</th><th>Статус</th></tr></thead><tbody>{history.length?history.map(b=><tr key={b.id} tabIndex={0} className={b.id===batchID?'selected':''} onClick={()=>setBatchID(b.id)} onKeyDown={e=>e.key==='Enter'&&setBatchID(b.id)}><td>{when(b.created_at)}</td><td>{sourceLabels[b.source]||b.source}</td><td>{b.name||b.source_ref}</td><td>{b.username}</td><td>{b.total-b.invalid}</td><td>{b.completed}</td><td>{b.failed+b.invalid}</td><td><span className={`mi-status ${b.status==='finished'?(b.failed?'needs_review':'completed'):'processing'}`}>{notifyLabels[b.status]||b.status}</span></td></tr>):<tr><td colSpan={8} className="mi-empty"><strong>Установок пока нет</strong></td></tr>}</tbody></table></div>
  </section>
 </>;
}
export {maskPhone};
