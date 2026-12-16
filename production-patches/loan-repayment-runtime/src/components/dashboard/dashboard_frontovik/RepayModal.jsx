import React, {useEffect, useRef, useState} from 'react';
import {getLoanRepaymentOptions, listLoanRepayments, getLoanRepayment, retryLoanRepayment, controlLoanRepayment, repaymentStates} from '../../../api/ABS_frotavik/loanRepayment.js';
import {formatCreationXML} from './formatCreationXML.js';
import {createProxyKey} from '../../../pages/dashboard/dashboard_operator/proxyPayUtils.js';

const money = n => Number(n || 0).toLocaleString('ru-RU',{minimumFractionDigits:2,maximumFractionDigits:2});
const textError = e => e.response?.data?.error || e.message || 'Ошибка соединения';
const working = op => op && ['card_debit_ready','card_debit_sending','transfer_ready','transfer_sending','transfer_waiting','repayment_ready','repayment_sending','repayment_unknown','confirming'].includes(op.state);
const read = key => {try{return JSON.parse(sessionStorage.getItem(key) || 'null');}catch{return null;}};
const shortState = {
 transfer_ready:'Готовим перевод',transfer_sending:'Пополняем счёт кредита',transfer_waiting:'Ожидаем зачисление',
 transfer_unknown:'Нужно проверить перевод',failed:'Перевод не выполнен',repayment_ready:'Готовим погашение',
 repayment_sending:'Погашаем кредит',repayment_unknown:'Проверяем результат погашения',confirming:'Подтверждаем погашение',
 repayment_blocked:'Погашение остановлено',repayment_paused:'Можно продолжить погашение',completed:'Кредит погашен на указанную сумму',reset:'Попытка сброшена',retried:'Создана новая попытка',
 card_debit_ready:'Готовим списание с карты',card_debit_sending:'Списываем с карты',card_debit_unknown:'Нужно проверить списание с карты',
 card_debit_failed:'Списание с карты отклонено',card_transfer_failed:'Карта списана — платежка не исполнена',
};
const cardValue = c => `card:${c.card_id}:${c.number}`;
const errorText = {failed:'Перевод отклонён. Можно сбросить попытку.',card_debit_failed:'Списание с карты отклонено. Деньги не списывались.',
 card_debit_unknown:'Результат списания с карты не подтверждён. Проверьте операцию в ПЦ.',card_transfer_failed:'Карта списана, но платежка не исполнена. Средства на транзитном счёте.'};
const css = `
.lr-shell{width:min(580px,calc(100vw - 32px));max-height:90vh;overflow:auto;background:var(--bg-primary,#fff);color:var(--text-primary,#152238);border-radius:24px;box-shadow:0 24px 90px #0f172a35;font-family:inherit}
.lr-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:24px 26px 16px}.lr-head h2{font-size:21px;line-height:1.3;margin:0}.lr-sub{font-size:12px;color:var(--text-secondary,#64748b);margin:5px 0 0}.lr-tools{display:flex;align-items:center;gap:8px}.lr-shell button{font:inherit;cursor:pointer}.lr-quiet{background:transparent;border:1px solid var(--border-input,#dbe3ee);border-radius:10px;color:inherit;padding:8px 12px;font-size:13px}.lr-close{border:0;background:transparent;font-size:25px;color:var(--text-secondary,#64748b);padding:3px 7px}
.lr-body{padding:8px 26px 26px}.lr-steps{list-style:none;padding:0;margin:10px 0 28px;display:flex;gap:8px}.lr-steps li{flex:1;display:flex;align-items:center;gap:7px;color:var(--text-secondary,#64748b);font-size:12px}.lr-dot{display:grid;place-items:center;border-radius:50%;width:27px;height:27px;background:var(--bg-secondary,#eef2f7);font-size:12px;flex:none}.lr-steps .done{color:#148466}.lr-steps .done .lr-dot{background:#e1f5eb}.lr-steps .current{color:var(--text-primary,#152238);font-weight:600}.lr-steps .current .lr-dot{background:#2468df;color:#fff}
.lr-field{display:block;margin:0 0 18px;font-size:13px;font-weight:600}.lr-input{display:block;width:100%;margin-top:8px;padding:13px 14px;min-height:46px;border:1px solid var(--border-input,#dbe3ee);border-radius:12px;background:var(--bg-primary,#fff);color:inherit;font:inherit;font-size:15px;box-sizing:border-box}.lr-input:focus{outline:2px solid #2468df55;border-color:#2468df}.lr-foot{display:flex;gap:10px;margin-top:22px;align-items:center}.lr-primary{border:0;border-radius:12px;background:#2468df;color:#fff;padding:13px 18px;font-size:14px;font-weight:600;flex:1;min-height:46px}.lr-shell button:disabled{opacity:.48;cursor:default}.lr-card{border:1px solid var(--border-input,#dbe3ee);background:var(--bg-secondary,#f8fafc);border-radius:16px;padding:20px}.lr-amount{font-size:30px;letter-spacing:-.7px;font-weight:700;line-height:1.25;margin:3px 0 18px}.lr-row{display:flex;justify-content:space-between;gap:18px;font-size:12px;margin-top:10px;overflow-wrap:anywhere}.lr-muted{color:var(--text-secondary,#64748b)}.lr-status{text-align:center;padding:12px 0 18px}.lr-status h3{font-size:18px;margin:15px 0 7px}.lr-status p{font-size:13px;line-height:1.55;margin:0;color:var(--text-secondary,#64748b)}.lr-mark{display:grid;place-items:center;margin:0 auto;width:48px;height:48px;border-radius:50%;background:#e9f0ff;color:#2468df;font-size:24px}.lr-mark.success{background:#e1f5eb;color:#148466}.lr-spinner{display:block;width:19px;height:19px;border:2px solid #2468df40;border-top-color:#2468df;border-radius:50%;animation:lr-spin 1s linear infinite}@keyframes lr-spin{to{transform:rotate(360deg)}}
.lr-notice{font-size:13px;line-height:1.55;padding:12px 14px;background:#fff5e5;color:#805914;border-radius:10px;margin:14px 0}.lr-check{display:flex;gap:9px;align-items:flex-start;font-size:13px;line-height:1.5}.lr-check input{margin-top:4px}.lr-logs{border-top:1px solid var(--border-input,#dbe3ee);padding:20px 26px;background:var(--bg-secondary,#f8fafc)}.lr-logs h3{font-size:15px;margin:0 0 12px}.lr-logs select{font-size:12px}.lr-log{border-top:1px solid var(--border-input,#dbe3ee);padding:12px 0;font-size:12px;line-height:1.5;overflow-wrap:anywhere}.lr-log time{font-size:11px;color:var(--text-secondary,#64748b)}.lr-log p{margin:5px 0}.lr-log pre{white-space:pre-wrap;overflow-wrap:anywhere;font-size:11px;max-height:280px;overflow:auto;padding:10px;background:var(--bg-primary,#fff);border-radius:8px}.lr-log summary{cursor:pointer}.lr-error{font-size:13px;color:#b45309;padding:10px 0}.lr-link{color:#2468df;background:none;border:none;padding:0;text-decoration:underline}
@media(max-width:480px){.lr-head{padding:20px 18px 12px}.lr-body{padding:8px 18px 20px}.lr-logs{padding:18px}.lr-steps{gap:4px}.lr-steps li{font-size:11px}.lr-dot{width:24px;height:24px}.lr-amount{font-size:26px}.lr-row{flex-direction:column;gap:4px}}
`;

export default function RepayModal({isOpen,onClose,onSubmit,isLoading,creditInfo,clientCode,onCompleted}) {
 const reference=String(creditInfo?.referenceId || '');
 const storageKey=`loan-repayment:${localStorage.getItem('user_id') || ''}:${clientCode}:${reference}`;
 const [options,setOptions]=useState(null),[detail,setDetail]=useState(null),[amount,setAmount]=useState(''),[account,setAccount]=useState('');
 const [loading,setLoading]=useState(true),[sending,setSending]=useState(false),[review,setReview]=useState(false),[error,setError]=useState('');
 const [logsOpen,setLogsOpen]=useState(false),[history,setHistory]=useState([]),[logDetail,setLogDetail]=useState(null),[logID,setLogID]=useState('');
 const [resetOpen,setResetOpen]=useState(false),[resumeOpen,setResumeOpen]=useState(false),[checked,setChecked]=useState(false);
 const [pending,setPending]=useState(()=>read(storageKey+':action') || (read(storageKey)?{...read(storageKey),type:'create'}:null) || (read(storageKey+':retry')?{...read(storageKey+':retry'),type:'legacyRetry'}:null));
 const mounted=useRef(false),locked=useRef(false),completed=useRef(new Set()),completeCallback=useRef(onCompleted);
 useEffect(()=>{completeCallback.current=onCompleted;},[onCompleted]);
 const clearPending=()=>{sessionStorage.removeItem(storageKey+':action');sessionStorage.removeItem(storageKey);sessionStorage.removeItem(storageKey+':retry');setPending(null);};
 useEffect(()=>{
  if(!isOpen || !clientCode || !reference)return;
  let active=true;mounted.current=true;setLoading(true);
  getLoanRepaymentOptions(clientCode,reference).then(data=>{
   if(!active)return;setOptions(data);
   if(data.active_operation){
    sessionStorage.removeItem(storageKey+':action');sessionStorage.removeItem(storageKey);sessionStorage.removeItem(storageKey+':retry');setPending(null);
    setDetail({operation:data.active_operation,reset:data.reset,resume_fingerprint:data.resume_fingerprint,busy:data.busy,logs:[]});
   }
  }).catch(e=>{if(active)setError(textError(e));}).finally(()=>{if(active)setLoading(false);});
  return()=>{active=false;mounted.current=false;};
 },[isOpen,clientCode,reference,storageKey]);
 const id=detail?.operation.id,state=detail?.operation.state;
 useEffect(()=>{
  if(!isOpen||!id)return;
  let active=true,timer;
  const poll=async()=>{
   try{
    const data=await getLoanRepayment(clientCode,id,false);if(!active)return;
    if(data.replacement_operation_id && pending?.type==='legacyRetry'){clearPending();setDetail({operation:{...data.operation,id:data.replacement_operation_id,state:'transfer_waiting'},logs:[]});return;}
    setDetail(data);
    if(data.operation.state==='completed'&&!completed.current.has(id)){completed.current.add(id);completeCallback.current?.(data.operation);}
    if(data.busy||working(data.operation))timer=setTimeout(poll,4000);
   }catch(e){if(!active)return;setError(textError(e));timer=setTimeout(poll,10000);}
  };
  timer=setTimeout(poll,1200);return()=>{active=false;clearTimeout(timer);};
 // pending changes do not restart polling; it is an immutable saved request.
 // eslint-disable-next-line react-hooks/exhaustive-deps
 },[isOpen,clientCode,id,state]);
 useEffect(()=>{
  if(!logsOpen)return;let active=true;
  listLoanRepayments(clientCode,reference).then(data=>{if(active)setHistory(data.items);}).catch(e=>{if(active)setError(textError(e));});
  const selected=logID||id;
  if(selected)getLoanRepayment(clientCode,selected,true).then(data=>{if(active)setLogDetail(data);}).catch(e=>{if(active)setError(textError(e));});
  return()=>{active=false;};
 },[logsOpen,clientCode,reference,id,logID,state]);
 const run=async current=>{
  if(locked.current||isLoading)return;locked.current=true;setSending(true);setError('');
  try{
   sessionStorage.setItem(storageKey+':action',JSON.stringify(current));setPending(current);
   let data;
   if(current.type==='create')data=await onSubmit({...current,clientCode});
   else if(current.type==='legacyRetry')data=await retryLoanRepayment(clientCode,current.operation_id,current.key,current.payload);
   else data=await controlLoanRepayment(clientCode,current.operation_id,current.type,current.key,current.payload);
   if(!mounted.current)return;clearPending();setResetOpen(false);setResumeOpen(false);setChecked(false);setReview(false);
   if(data.operation.state==='reset'){
    setDetail(null);setAccount('');setAmount('');setLoading(true);
    try{const next=await getLoanRepaymentOptions(clientCode,reference);if(mounted.current)setOptions(next);}finally{if(mounted.current)setLoading(false);}
   }else setDetail({...data,logs:[]});
  }catch(e){
   if(!mounted.current)return;setError(textError(e));
   if([400,403,404,409,422].includes(e.response?.status)){
    clearPending();
    try{
     if(current.operation_id){const fresh=await getLoanRepayment(clientCode,current.operation_id,false);if(mounted.current)setDetail(fresh);}
     else {const fresh=await getLoanRepaymentOptions(clientCode,reference);if(mounted.current&&fresh.active_operation)setDetail({operation:fresh.active_operation,reset:fresh.reset,resume_fingerprint:fresh.resume_fingerprint,logs:[]});}
    }catch{/* Keep the error available in Logs. */}
   }
  }finally{locked.current=false;if(mounted.current)setSending(false);}
 };
 const submit=e=>{
  e.preventDefault();if(detail||pending||locked.current)return;
  if(!account||!/^\d+(\.\d{1,2})?$/.test(amount)||Number(amount)<=0||Number(amount)>options?.debt_minor/100)return;
  if(chosenCard&&Math.round(Number(amount)*100)>chosenCard.balance_minor){setError('Сумма превышает доступный баланс карты');return;}
  if(!review){setReview(true);return;}
  run({type:'create',key:createProxyKey(),payload:chosenCard?{reference_id:reference,debit_account:chosenCard.number,amount,card_id:chosenCard.card_id}:{reference_id:reference,debit_account:account,amount}});
 };
 const control=type=>{
  if(type==='reset'&&detail.reset?.requires_abs_check&&!checked){setResumeOpen(false);setResetOpen(true);return;}
  if(type==='resume'&&detail.resume_confirm&&!checked){setResetOpen(false);setResumeOpen(true);return;}
  run({type,key:createProxyKey(),operation_id:id,payload:{confirmation_fingerprint:type==='reset'?detail.reset?.confirmation_fingerprint:detail.resume_fingerprint,checked_abs:checked}});
 };
 const checkPending=async()=>{
  if(!pending||locked.current)return;
  if(pending.type==='create'){
   try{const found=await getLoanRepayment(clientCode,pending.key,false);if(!mounted.current)return;clearPending();setDetail(found);return;}
   catch(e){if(e.response?.status!==404){setError(textError(e));return;}}
  }
  run(pending);
 };
 if(!isOpen)return null;
 const op=detail?.operation,done=state==='completed',paused=state==='repayment_paused';
 const phase=done?3:op?(state?.startsWith('transfer')||state?.startsWith('card_')||state==='failed'?1:2):0;
 const cards=options?.cards||[],chosenCard=account.startsWith('card:')?cards.find(c=>cardValue(c)===account):null;
 const chosen=chosenCard||options?.accounts.find(a=>a.number===account),currency=op?.currency||options?.currency||creditInfo?.currency;
 const resumable=paused||!!detail?.resume_confirm;
 const busy=sending||isLoading||loading;
 const showAmount=op?op.amount_minor/100:Number(amount);
 const hasError=!!error||['transfer_unknown','failed','repayment_unknown','repayment_blocked','card_debit_unknown','card_debit_failed','card_transfer_failed'].includes(state);
 return <div className="graph-modal-overlay graph-modal-overlay--open"><style>{css}</style>
  <div className="lr-shell" role="dialog" aria-modal="true" aria-labelledby="lr-title">
   <header className="lr-head"><div><h2 id="lr-title">Погашение кредита</h2><p className="lr-sub">№ {options?.contract_number||creditInfo?.contractNumber||reference}</p></div><div className="lr-tools"><button type="button" className="lr-quiet" onClick={()=>setLogsOpen(v=>!v)} aria-expanded={logsOpen}>Логи</button><button type="button" className="lr-close" onClick={onClose} aria-label="Закрыть">×</button></div></header>
   <main className="lr-body">
    <ol className="lr-steps" aria-label="Шаги погашения">{['Параметры','Пополнение','Погашение'].map((label,i)=><li key={label} className={phase>i?'done':phase===i?'current':''} aria-current={phase===i?'step':undefined}><span className="lr-dot">{phase>i?'✓':i+1}</span>{label}</li>)}</ol>
    {loading&&<p role="status" className="lr-muted">Загружаем счета…</p>}
    {hasError&&<p className="lr-error" role="alert">{errorText[state]||'Не удалось завершить операцию. Подробности — в логах.'}</p>}
    {pending&&<div className="lr-card"><p className="lr-muted">Проверим результат отправленного запроса.</p><button className="lr-primary" type="button" disabled={busy} onClick={checkPending}>{sending?'Проверяем…':'Проверить запрос'}</button></div>}
    {!op&&!pending&&!loading&&<form onSubmit={submit}>
     {!review?<><label className="lr-field">Счёт для списания<select className="lr-input" value={account} onChange={e=>setAccount(e.target.value)} required disabled={busy}><option value="">Выберите счёт</option>{cards.length>0?<><optgroup label="Текущие счета">{(options?.accounts||[]).map(a=><option key={a.number} value={a.number}>{a.number} · {money(a.balance)} {a.currency}</option>)}</optgroup><optgroup label="Карточные счета">{cards.map(c=><option key={cardValue(c)} value={cardValue(c)}>{c.number} · {money(c.balance)} {c.currency} · {c.card_mask}</option>)}</optgroup></>:(options?.accounts||[]).map(a=><option key={a.number} value={a.number}>{a.number} · {money(a.balance)} {a.currency}</option>)}</select></label>
      <label className="lr-field">Сумма, {currency}<input className="lr-input" type="number" min="0.01" step="0.01" max={options?.debt_minor/100} value={amount} onChange={e=>setAmount(e.target.value)} placeholder="0,00" required disabled={busy}/></label>{chosen&&<p className="lr-sub">Доступно {money(chosen.balance)} {currency}</p>}{options&&!options.accounts.length&&!cards.length&&<p className="lr-notice">Нет текущих счетов в валюте кредита.</p>}{options?.cards_error&&<p className="lr-sub">{options.cards_error}</p>}</>:<div className="lr-card"><div className="lr-sub">К погашению</div><div className="lr-amount">{money(showAmount)} {currency}</div>{chosenCard?<><div className="lr-row"><span className="lr-muted">С карты</span><span>{chosenCard.card_mask}</span></div><div className="lr-row"><span className="lr-muted">Счёт карты</span><span>{chosenCard.number}</span></div></>:<div className="lr-row"><span className="lr-muted">Со счёта</span><span>{account}</span></div>}<div className="lr-row"><span className="lr-muted">На счёт кредита</span><span>{options?.repayment_account}</span></div></div>}
     <div className="lr-foot">{review&&<button type="button" className="lr-quiet" onClick={()=>setReview(false)} disabled={busy}>Назад</button>}<button type="submit" className="lr-primary" disabled={busy||!options||!account||Number(amount)<=0}>{busy?'Подождите…':review?'Погасить кредит':'Продолжить'}</button></div>
    </form>}
    {op&&!pending&&<><div className="lr-status" role="status"><div className={'lr-mark'+(done?' success':'')}>{working(op)?<span className="lr-spinner"/>:done?'✓':paused?'→':'!'}</div><h3>{shortState[state]||repaymentStates[state]||'Проверяем операцию'}</h3>{paused&&<p>Деньги готовы на счёте кредита.<br/>Продолжение выполнит только погашение.</p>}{state==='transfer_waiting'&&<p>Дождитесь подтверждения зачисления.</p>}</div>
     <div className="lr-card"><div className="lr-sub">{done?'Погашено':'Сумма погашения'}</div><div className="lr-amount">{money(showAmount)} {currency}</div>{op.source_type==='card'&&<div className="lr-row"><span className="lr-muted">С карты</span><span>{op.card_mask} · {op.debit_account}</span></div>}<div className="lr-row"><span className="lr-muted">Счёт кредита</span><span>{op.repayment_account}</span></div></div>
     {(resetOpen||resumeOpen)&&<div className="lr-notice"><label className="lr-check"><input type="checkbox" checked={checked} onChange={e=>setChecked(e.target.checked)}/><span>{resumeOpen?detail.resume_confirm:detail.reset?.confirm_text||<>Проверено в АБС: предыдущий {detail.reset?.preserve_funding?'запрос погашения':'перевод'} не исполнен и не ожидает исполнения.</>}</span></label></div>}
     <div className="lr-foot">{resumable&&!resetOpen&&<button className="lr-primary" type="button" disabled={busy||!detail.resume_fingerprint||(resumeOpen&&!checked)} onClick={()=>control('resume')}>{resumeOpen?'Подтвердить':state==='card_debit_unknown'?'Списание подтверждено — продолжить':state==='card_transfer_failed'?'Отправить новую платежку':'Продолжить погашение'}</button>}{done&&<button className="lr-primary" type="button" onClick={onClose}>Готово</button>}{detail.reset?.allowed&&!resumeOpen&&<button className={resetOpen?'lr-primary':'lr-quiet'} type="button" disabled={busy||(resetOpen&&!checked)} onClick={()=>control('reset')}>{resetOpen?'Подтвердить сброс':detail.reset?.hold_funds?'Остановить платежку':state==='card_transfer_failed'?'Возврат на карту выполнен':'Сбросить попытку'}</button>}{(resetOpen||resumeOpen)&&<button className="lr-quiet" type="button" onClick={()=>{setResetOpen(false);setResumeOpen(false);setChecked(false);}} disabled={busy}>Отмена</button>}</div>
    </>}
   </main>
   {logsOpen&&<section className="lr-logs" aria-label="Логи погашения"><h3>Логи операции</h3>{error&&<p className="lr-log" role="alert">{error}</p>}{history.length>0&&<select className="lr-input" aria-label="Попытка погашения" value={logID||id||''} onChange={e=>setLogID(e.target.value)}><option value="">Выберите попытку</option>{history.map(row=><option key={row.id} value={row.id}>{new Date(row.created_at).toLocaleString('ru-RU',{timeZone:'Asia/Dushanbe'})} · {money(row.amount_minor/100)} {row.currency} · {repaymentStates[row.state]||row.state}</option>)}</select>}
    {logDetail?.operation&&<div className="lr-log"><p>{logDetail.operation.message}</p><p>ID: {logDetail.operation.id}</p><p>Списание: {logDetail.operation.source_type==='card'?`карта ${logDetail.operation.card_mask} · ${logDetail.operation.debit_account}`:logDetail.operation.debit_account}<br/>{logDetail.operation.funding_account&&<>Платежка со счёта: {logDetail.operation.funding_account}<br/></>}Зачисление: {logDetail.operation.repayment_account}</p>{logDetail.operation.card_debit_status&&<p>Списание в ПЦ: {logDetail.operation.card_debit_status}{logDetail.operation.card_debit_reference?` · ${logDetail.operation.card_debit_reference}`:''}</p>}{logDetail.operation.payment_reference&&<p>Платёж АБС: {logDetail.operation.payment_reference} · {logDetail.operation.payment_status}</p>}</div>}
    {(logDetail?.logs||[]).map(log=><article className="lr-log" key={log.id}><time>{new Date(log.created_at).toLocaleString('ru-RU',{timeZone:'Asia/Dushanbe'})} · {log.status}</time><p>{log.message}</p>{(log.request_xml||log.response_xml)&&<details><summary>Запрос и ответ {log.stage?.startsWith('card_')?'ПЦ':'АБС'}{log.http_status?` · HTTP ${log.http_status}`:''}</summary><pre>{formatCreationXML(log.request_xml||'—')}</pre><pre>{formatCreationXML(log.response_xml||'—')}</pre></details>}</article>)}
    {!history.length&&!logDetail&&<p className="lr-sub">Записей пока нет.</p>}
   </section>}
  </div>
 </div>;
}
