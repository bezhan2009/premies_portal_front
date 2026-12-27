import {useEffect,useRef,useState} from 'react';

const LENGTH=6;
const groups=digits=>[digits.slice(0,2),digits.slice(2,5),digits.slice(5,7),digits.slice(7,9)].filter(Boolean).join(' ');

function localDigits(value){
  const digits=value.replace(/\D/g,'');
  return (digits.length>9&&digits.startsWith('992')?digits.slice(3):digits).slice(0,9);
}

export function PhoneStep({busy,error,onSubmit,onBack}){
  const [digits,setDigits]=useState('');
  const input=useRef(null);
  useEffect(()=>{input.current?.focus({preventScroll:true});},[]);
  function submit(event){
    event.preventDefault();
    if(digits.length===9)onSubmit('992'+digits);
  }
  return <form className="login-form" onSubmit={submit}>
    <div className="form-group">
      <label className="form-label" htmlFor="daily-login-phone">Номер телефона</label>
      <div className="login-phone">
        <span aria-hidden="true">+992</span>
        <input ref={input} id="daily-login-phone" className="form-input" type="tel" inputMode="numeric" autoComplete="tel-national"
          placeholder="90 123 45 67" value={groups(digits)} disabled={busy} onChange={e=>setDigits(localDigits(e.target.value))}/>
      </div>
    </div>
    {error&&<div role="alert" className="login-error">{error}</div>}
    <button type="submit" className="login-submit" disabled={busy||digits.length!==9}>{busy?'Отправка...':'Получить код'}</button>
    <button type="button" className="login-link" onClick={onBack} disabled={busy}>Войти под другим именем</button>
  </form>;
}

export function CodeStep({challenge,busy,error,attempt,onSubmit,onResend,onPhone,onBack}){
  const [code,setCode]=useState('');
  const [wait,setWait]=useState(challenge.retry_after);
  const input=useRef(null);
  useEffect(()=>{
    const until=Date.now()+challenge.retry_after*1000;
    const tick=()=>setWait(Math.max(0,Math.ceil((until-Date.now())/1000)));
    tick();
    const timer=setInterval(tick,500);
    return ()=>clearInterval(timer);
  },[challenge]);
  // A refused code is cleared, ready for the next try.
  useEffect(()=>{setCode('');},[attempt,challenge]);
  useEffect(()=>{if(!busy)input.current?.focus({preventScroll:true});},[busy]);
  function change(event){
    const next=event.target.value.replace(/\D/g,'').slice(0,LENGTH);
    setCode(next);
    if(next.length===LENGTH&&next!==code)onSubmit(next);
  }
  return <form className="login-form" onSubmit={e=>{e.preventDefault();if(code.length===LENGTH)onSubmit(code);}}>
    <div className={'login-code'+(error?' login-code--error':'')} key={attempt}>
      <input ref={input} aria-label="Код из SMS, 6 цифр" type="text" inputMode="numeric" autoComplete="one-time-code"
        maxLength={LENGTH} value={code} onChange={change} disabled={busy}/>
      {Array.from({length:LENGTH},(_,i)=><span key={i} aria-hidden="true"
        className={i===Math.min(code.length,LENGTH-1)?'is-next':undefined}>{code[i]&&<b>{code[i]}</b>}</span>)}
    </div>
    {error&&<div role="alert" className="login-error">{error}</div>}
    <button type="submit" className="login-submit" disabled={busy||code.length!==LENGTH}>{busy?'Проверка...':'Подтвердить'}</button>
    <div className="login-links">
      <button type="button" className="login-link" onClick={onResend} disabled={busy||wait>0}>
        {wait>0?`Новый код через ${wait} с`:'Отправить код ещё раз'}
      </button>
      {challenge.phone_editable&&<button type="button" className="login-link" onClick={onPhone} disabled={busy}>Изменить номер</button>}
      <button type="button" className="login-link" onClick={onBack} disabled={busy}>Войти под другим именем</button>
    </div>
  </form>;
}
