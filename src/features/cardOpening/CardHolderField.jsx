import React,{useId} from 'react';
import {MAX_CARD_HOLDER,cardHolderInput,cardHolderError,finalCardHolder} from './cardHolder.js';

export {cardHolderError,finalCardHolder};
// Shown at the account step of «Открыть именную карту»: the last moment when
// nothing has been created in ABS yet.
export default function CardHolderField({value,original,disabled,onChange}){
 const id=useId(),error=cardHolderError(value,original),changed=finalCardHolder(value)!==(original||'');
 return <div className="card-holder-field" data-invalid={!!error||undefined}>
  <label htmlFor={id}>ФИО на карте</label>
  <div className="card-holder-row">
   <input id={id} value={value} disabled={disabled} maxLength={Math.max(MAX_CARD_HOLDER,(original||'').length)} autoComplete="off" spellCheck={false} aria-invalid={!!error} aria-describedby={id+'-hint'} onChange={e=>onChange(cardHolderInput(e.target.value))}/>
   {changed&&<button type="button" disabled={disabled} onClick={()=>onChange(original||'')}>Вернуть из картотеки</button>}
  </div>
  <p id={id+'-hint'} role={error?'alert':undefined}>{error||<>Если в ФИО ошибка, исправьте его здесь. Изменение действует только для этой карты, картотека клиента не меняется.{changed&&<> В картотеке: <b>{original||'—'}</b>.</>}</>}</p>
 </div>;
}
