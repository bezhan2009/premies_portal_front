import config from '../generated.json';

const REASON='daily-login-reason';
const header='X-Daily-Login';
const reasons={
  otp_required:'Подтвердите вход: начался новый день или изменился адрес компьютера.',
  outside_working_hours:'Рабочее время закончилось. Activ Daily снова откроется утром.',
};

export function clearSession(){
  const retain=['last_password_change','password_check_done'];
  if(config.sessionOrigin)retain.push('daily-appearance-v1','daily-appearance-original-theme-v1','portal-theme-settings','daily-interface-preset-20261111');
  const keys=Object.keys(localStorage).filter(key=>retain.includes(key)||
    (config.sessionOrigin&&/^(daily-interface-hint-20261111|flexible-ant-table|native-flex-table):/.test(key)));
  const saved=keys.map(key=>[key,localStorage.getItem(key)]);
  localStorage.clear();
  for(const [key,value] of saved)localStorage.setItem(key,value);
}

export function takeReason(){
  const code=sessionStorage.getItem(REASON);
  sessionStorage.removeItem(REASON);
  return reasons[code]||'';
}

let leaving=false;
function refused(code){
  if(leaving||!reasons[code]||!localStorage.getItem('access_token'))return;
  leaving=true;
  clearSession();
  sessionStorage.setItem(REASON,code);
  // The page keeps its address, so signing in again returns to it.
  window.location.reload();
}

// The server may end a session at any request: at the close of the working day,
// on a new day, or when the address changes. Screens do not expect that.
export function watchSession(){
  const portal=url=>{
    try{return new URL(url,window.location.href).origin===new URL(config.authOrigin).origin;}catch{return false;}
  };
  const send=window.fetch;
  window.fetch=async(...args)=>{
    const response=await send(...args);
    if((response.status===401||response.status===403)&&portal(response.url))refused(response.headers.get(header));
    return response;
  };
  const open=XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open=function(...args){
    this.addEventListener('load',()=>{
      if((this.status===401||this.status===403)&&portal(this.responseURL))refused(this.getResponseHeader(header));
    });
    return open.apply(this,args);
  };
}
