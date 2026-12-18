import React,{useState} from 'react';
import {MAX_CARD_HOLDER,cardHolderInput,cardHolderError,finalCardHolder} from '../cardOpening/cardHolder.js';

const shown=50;
// Tajik letters left in the Latin name of the client's record. Only a
// suggestion: the employee checks the name and sends it.
const letters={Ҳ:'H',Қ:'Q',Ҷ:'J',Ғ:'G',Ӯ:'U',Ӣ:'I'};
export const suggestCardHolder=name=>cardHolderInput(String(name||'')).replace(/[ҲҚҶҒӮӢ]/g,c=>letters[c]).trim();

// Rows Colvir refused because of the name (CR-00702): the account is open, the
// corrected card is issued on it.
export default function NameCorrection({view,request,onUpdated,audit}){
 const [values,setValues]=useState({}),[errors,setErrors]=useState({}),[sent,setSent]=useState({}),[sending,setSending]=useState(false);
 const refused=(view.items||[]).filter(i=>i.can_correct_card_holder&&!sent[i.id]),rows=refused.slice(0,shown);
 const value=i=>values[i.id]??suggestCardHolder(i.refused_card_holder),valid=rows.filter(i=>!cardHolderError(value(i)));
 const clientName=i=>i.result?.client_data?.name||i.result?.client?.name||'';
 async function send(list){
  setSending(true);
  for(const item of list){
   const name=finalCardHolder(value(item));setErrors(e=>({...e,[item.id]:''}));
   try{await request(`/items/${item.id}/card-holder`,{method:'POST',body:JSON.stringify({card_holder:name})});setSent(s=>({...s,[item.id]:true}));audit({action:'Изменено ФИО на карте',client_name:clientName(item),details:`client=${item.client_code} Массовый выпуск ${view.batch.id}, строка ${item.row}: АБС отклонила «${item.refused_card_holder}», на карте «${name}»`})}
   catch(e){setErrors(x=>({...x,[item.id]:e.message}))}
  }
  // A name refused again must be offered again.
  try{await onUpdated();setSent({})}finally{setSending(false)}
 }
 if(!refused.length)return null;
 return <section className="mi-names" id="mass-names" aria-label="Исправление ФИО на картах">
  <div className="mi-names-head"><div><h3>Исправьте ФИО на картах: {refused.length}</h3><p>АБС не приняла буквы в ФИО. Счёт клиенту уже открыт, карта будет выпущена на него. Буквы Ҳ, Қ, Ҷ, Ғ, Ӯ, Ӣ уже заменены на латинские: проверьте каждое ФИО и отправьте.</p></div><button className="mi-button primary" disabled={sending||!valid.length} onClick={()=>send(valid)}>{sending?'Отправляем…':`Выпустить карты (${valid.length})`}</button></div>
  <div className="mi-table-scroll"><table><thead><tr><th>Строка</th><th>Клиент</th><th>Отклонено АБС</th><th>ФИО на карте</th><th></th></tr></thead><tbody>{rows.map(i=>{const name=value(i),error=errors[i.id]||cardHolderError(name);return <tr key={i.id}><td>{i.row}</td><td><strong>{clientName(i)||'—'}</strong><small className="mi-mono">{i.client_code}</small></td><td className="mi-mono">{i.refused_card_holder||'—'}</td><td><input id={`mass-name-${i.id}`} className="mi-name-input" aria-label={`ФИО на карте, строка ${i.row}`} aria-invalid={!!error} value={name} disabled={sending} maxLength={Math.max(MAX_CARD_HOLDER,name.length)} autoComplete="off" spellCheck={false} onChange={e=>{const next=cardHolderInput(e.target.value);setValues(v=>({...v,[i.id]:next}));setErrors(x=>({...x,[i.id]:''}))}}/>{error&&<small className="mi-name-error" role="alert">{error}</small>}</td><td><button className="mi-button" disabled={sending||!!cardHolderError(name)} onClick={()=>send([i])}>Выпустить</button></td></tr>})}</tbody></table></div>
  {refused.length>shown&&<p className="mi-help">Показаны первые {shown}. Остальные появятся после отправки этих.</p>}
 </section>;
}
