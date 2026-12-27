import {useEffect,useLayoutEffect,useRef,useState} from 'react';
import Head from 'next/head';
import {useLocation,useNavigate} from './Navigation';
import {LoginStars,LogoImageComponent} from '../generated/branding';
import {clearSession,takeReason} from './session';
import {CodeStep,PhoneStep} from '../generated/login-code';
import config from '../generated.json';

function startSession(data){
  if(!data?.access_token||!data.refresh_token||data.role_ids==null)
    throw Error('Сервер не вернул данные сеанса');
  clearSession();
  localStorage.setItem('username',data.username);
  localStorage.setItem('role_ids',JSON.stringify(Array.isArray(data.role_ids)?data.role_ids:[data.role_ids]));
  localStorage.setItem('refresh_token',data.refresh_token);
  localStorage.setItem('access_token',data.access_token);
  localStorage.setItem(config.sessionOrigin?'last_activity_at':'login_time',String(Date.now()));
  window.dispatchEvent(new Event('auth-session-started'));
}

function Starters(){
  return <div className="login-header">
    <div className="login-logo"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield text-white">
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>
    </svg></div>
    <h1 className="login-title">Activ Daily</h1>
    <p className="login-subtitle">ActivBank — Банковский портал</p>
  </div>;
}

const calm=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// The card itself turns into the next step: the old fields leave, the card
// takes its new height and the new fields arrive.
function useCardStep(first){
  const [view,setView]=useState(first);
  const body=useRef(null);
  const from=useRef(0);
  async function show(next){
    const node=body.current;
    if(node&&next.step!==view.step&&!calm()){
      from.current=node.offsetHeight;
      const out=next.step==='password'?'24px':'-24px';
      await node.animate([{opacity:1,transform:'none'},{opacity:0,transform:`translateX(${out})`}],
        {duration:170,easing:'ease-in',fill:'forwards'}).finished.catch(()=>{});
    }
    setView(next);
  }
  useLayoutEffect(()=>{
    const node=body.current;
    if(!node||!from.current)return;
    const height=from.current;
    from.current=0;
    node.getAnimations().forEach(animation=>animation.cancel());
    const back=view.step==='password'?'-24px':'24px';
    node.animate([{height:height+'px'},{height:node.offsetHeight+'px'}],{duration:320,easing:'cubic-bezier(.22,1,.36,1)'});
    node.animate([{opacity:0,transform:`translateX(${back})`},{opacity:1,transform:'none'}],{duration:320,easing:'cubic-bezier(.22,1,.36,1)'});
  },[view.step]);
  return [view,show,body];
}

export default function Login({prepare}){
  const {state}=useLocation();
  const navigate=useNavigate();
  const [visible,setVisible]=useState(false);
  const [error,setError]=useState(takeReason);
  const [attempt,setAttempt]=useState(0);
  const [view,show,body]=useCardStep({step:'password'});
  const username=useRef('');
  const [busy,setBusy]=useState(false);
  const request=useRef(null);
  const production=!!config.sessionOrigin;
  useEffect(()=>{
    let timer;
    if(!production && localStorage.getItem('login_time') && localStorage.getItem('access_token')){
      const remaining=1800000-(Date.now()-Number(localStorage.getItem('login_time')));
      if(remaining>0)timer=setTimeout(clearSession,remaining);
      else clearSession();
    }
    return ()=>{clearTimeout(timer);request.current?.abort();};
  },[production]);
  async function call(path,body){
    if(request.current)return;
    const controller=new AbortController();
    request.current=controller;
    setBusy(true);
    setError('');
    try{
      const response=await fetch(config.authOrigin+path,{
        method:'POST',headers:{'Content-Type':'application/json'},cache:'no-store',
        signal:controller.signal,body:JSON.stringify(body)
      });
      const data=await response.json().catch(()=>null);
      if(controller.signal.aborted)return;
      if(!response.ok)throw Object.assign(Error(typeof data?.error==='string'?data.error:'Неверный логин или пароль'),{code:data?.code});
      if(CodeStep&&data?.otp_required){
        const {challenge}=data;
        await show({step:challenge.phone_required?'phone':'code',challenge});
        setError(challenge.send_error||'');
        return;
      }
      startSession({...data,username:username.current});
      const from=state?.from;
      const target=from?.pathname?.startsWith('/')&&!from.pathname.startsWith('//')&&from.pathname!=='/login'
        ? {pathname:from.pathname,search:from.search,hash:from.hash}:'/';
      await navigate(target,{replace:true});
    }catch(err){
      if(controller.signal.aborted)return;
      if(err.code==='otp_restart')await show({step:'password'});
      setAttempt(n=>n+1);
      setError(err instanceof TypeError?'Сервис сейчас недоступен':err.message);
    }finally{
      request.current=null;
      setBusy(false);
    }
  }
  function submit(event){
    event.preventDefault();
    const form=new FormData(event.currentTarget);
    username.current=form.get('username');
    return call('/auth/sign-in',{username:username.current,password:form.get('current-password')});
  }
  const id=view.challenge?.challenge_id;
  function open(step){setError('');show({...view,step});}
  const titles={
    password:['Вход в систему',production?'':'Введите учётные данные для доступа к порталу'],
    phone:['Укажите номер телефона','В профиле нет номера. На него придёт код входа, после подтверждения номер сохранится.'],
    code:['Код из SMS',view.challenge?.phone_masked?`Отправили 6 цифр на ${view.challenge.phone_masked}`:'Введите 6 цифр из SMS'],
  };
  const [title,description]=titles[view.step];
  return <div data-login-surface={production||undefined} className={production?'login-wrapper daily-login':'login-wrapper'}>
    <Head><title>Логин</title></Head>
    {production&&<LoginStars/>}
    <div className="login-content">
      {!production&&<Starters/>}
      <div className="login-card">
        <div className="login-card-header">
          {production&&<div className="login-logo login-logo--portal"><LogoImageComponent width={240} height={86}/></div>}
          <h3 className="login-card-title">{title}</h3>
          {description&&<p className="login-card-description">{description}</p>}
        </div>
        <div className="login-card-content">
          <div ref={body} className="login-step">
          {PhoneStep&&view.step==='phone'&&<PhoneStep busy={busy} error={error} onBack={()=>open('password')}
            onSubmit={phone=>call('/auth/otp/phone',{challenge_id:id,phone})}/>}
          {CodeStep&&view.step==='code'&&<CodeStep challenge={view.challenge} busy={busy} error={error} attempt={attempt} onBack={()=>open('password')}
            onPhone={()=>open('phone')} onResend={()=>call('/auth/otp/resend',{challenge_id:id})}
            onSubmit={code=>call('/auth/otp/verify',{challenge_id:id,code})}/>}
          {view.step==='password'&&<form className="login-form" onSubmit={submit} onInput={prepare} autoComplete="off">
            <input type="text" style={{display:'none'}} autoComplete="new-password"/>
            <div className="form-group">
              <label className="form-label" htmlFor="daily-login-username">Имя пользователя</label>
              <input id="daily-login-username" type="text" className="form-input" placeholder="Введите логин" required disabled={busy} autoComplete="username" name="username"/>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="daily-login-password">Пароль</label>
              <div className="password-input-wrapper">
                <input id="daily-login-password" type={visible?'text':'password'} className="form-input password-input" placeholder="Введите пароль" required disabled={busy} autoComplete="current-password" name="current-password"/>
                <button type="button" className="password-toggle" aria-label={visible?'Скрыть пароль':'Показать пароль'} aria-pressed={visible} onClick={()=>setVisible(!visible)} disabled={busy}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M2 12Q12 -4 22 12Q12 28 2 12Z"/><circle cx="12" cy="12" r="3"/>{visible&&<path d="M2 2L22 22"/>}
                  </svg>
                </button>
              </div>
            </div>
            {error&&<div role="alert" className="login-error">{error}</div>}
            <button type="submit" className="login-submit" disabled={busy}>{busy?'Вход...':'Войти'}</button>
          </form>}
          </div>
          <div className="login-footer"><p>© {new Date().getFullYear()} ActivBank. Все права защищены.</p></div>
        </div>
      </div>
    </div>
  </div>;
}
