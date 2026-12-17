import React,{useRef,useState} from 'react';
import {newRequestID} from './requestID.js';
const fields=[['region','Область'],['district','Район'],['city','Город / населенный пункт'],['street','Улица'],['house','Дом'],['flat','Квартира']];
const regions=['Душанбе','Согдийская область','Хатлонская область','Районы республиканского подчинения','ГБАО'];
export default function AddressCorrection({item,request,onSubmitted,onCancel}){
 const [values,setValues]=useState(()=>({...Object.fromEntries(fields.map(([k])=>[k,item.values?.[k]||''])),manual:false,zip:'',okato:''})),[preview,setPreview]=useState(null),[busy,setBusy]=useState(false),[error,setError]=useState('');const form=useRef(null),submission=useRef(null);
 const change=(key,value)=>{setValues(v=>({...v,[key]:value}));setPreview(null);setError('');submission.current=null};
 async function check(event){event.preventDefault();setBusy(true);setError('');setPreview(null);try{const result=await request('/address/preview',{method:'POST',body:JSON.stringify({address:values})});setPreview(result.result)}catch(e){setError(e.message)}finally{setBusy(false)}}
 async function send(){if(!form.current?.reportValidity())return;setBusy(true);setError('');try{submission.current??=newRequestID();await request('/address/submit',{method:'POST',body:JSON.stringify({request_id:submission.current,address:values})});await onSubmitted()}catch(e){setError(e.message)}finally{setBusy(false)}}
 return <form ref={form} id={`mass-address-${item.id}`} className="mi-address-form" aria-label={`Исправление адреса, строка ${item.row}`} onSubmit={check}>
  <h4>Исправить адрес картотеки</h4><p>Будет отправлена только строка {item.row}. Остальные строки файла запускаются отдельно.</p>
  <div className="mi-address-fields">{fields.map(([key,label])=><label key={key}>{label}{key!=='flat'&&' *'}{key==='region'?<input list={`mass-regions-${item.id}`} value={values[key]} required maxLength={300} disabled={busy} onChange={e=>change(key,e.target.value)}/>:<input value={values[key]} required={key!=='flat'} maxLength={300} disabled={busy} onChange={e=>change(key,e.target.value)}/>}</label>)}</div>
  <datalist id={`mass-regions-${item.id}`}>{regions.map(value=><option key={value} value={value}/>)}</datalist>
  <label className="mi-address-manual"><input type="checkbox" checked={values.manual} disabled={busy} onChange={e=>change('manual',e.target.checked)}/> Указать индекс и ОКАТО вручную</label>
  <p className="mi-help">{values.manual?'Укажите проверенные индекс и ОКАТО для этого адреса.':'Индекс и ОКАТО определяются по улице, затем по району, затем по городу.'}</p>
  {values.manual&&<div className="mi-address-fields"><label>Индекс *<input value={values.zip} required inputMode="numeric" pattern="[0-9]{6}" title="Ровно 6 цифр" maxLength={6} disabled={busy} onChange={e=>change('zip',e.target.value)}/></label><label>ОКАТО *<input value={values.okato} required inputMode="numeric" pattern="[0-9]{4,10}" title="От 4 до 10 цифр" maxLength={10} disabled={busy} onChange={e=>change('okato',e.target.value)}/></label></div>}
  {error&&<div className="mi-error" role="alert">{error}</div>}
  {preview&&<div className="mi-address-preview" role="status"><strong>Индекс: {preview.zip} · ОКАТО: {preview.okato}</strong><span>{({street:'Определено по улице',district:'Определено по району',city:'Определено по городу',manual:'Введено вручную'})[preview.address_level]}</span><p>{preview.address}</p></div>}
  <div className="mi-actions"><button type="submit" className="mi-button" disabled={busy}>{busy?'Подождите…':'Проверить адрес'}</button><button type="button" className="mi-button primary" disabled={busy||!preview} onClick={send}>Отправить эту картотеку</button><button type="button" className="mi-button" disabled={busy} onClick={onCancel}>Отмена</button></div>
 </form>
}
