import {useEffect,useState} from 'react';

export function LoadingScreen({error}){
  const [slow,setSlow]=useState(false);
  useEffect(()=>{
    const timer=setTimeout(()=>setSlow(true),10000);
    return ()=>clearTimeout(timer);
  },[]);
  return <div className="daily-loading" role="status" aria-live="polite">
    <span>{error?'Не удалось загрузить раздел':'Загрузка раздела…'}</span>
    {(slow || error) && <button type="button" onClick={()=>window.location.reload()}>Повторить</button>}
  </div>;
}
