import {isExtension} from '../client/extensions';
import dynamic from 'next/dynamic';
import Head from 'next/head';
import DailyRouter from '../client/DailyRouter';
import Login from '../client/Login';
import {retry} from '../client/retry';
import {Navigate,useLocation} from '../client/Navigation';
import {useEffect,useState} from 'react';
import {createPortal} from 'react-dom';

function Startup({error}){
  const [slow,setSlow]=useState(false);
  useEffect(()=>{
    const timer=setTimeout(()=>setSlow(true),12000);
    return ()=>clearTimeout(timer);
  },[]);
  return <div id="app-startup" role="status" style={{minHeight:'100vh',display:'grid',placeContent:'center',textAlign:'center',gap:16}}>
    <strong>{error?'Не удалось загрузить Activ Daily':'Загрузка Activ Daily…'}</strong>
    <button type="button" id="app-retry" hidden={!slow&&!error} onClick={()=>window.location.reload()}>Повторить</button>
  </div>;
}

// These scripts extend authenticated screens. Preserve their execution order
// while fetching in parallel. Never load them to display the login form.
let resources;
function loadAssets(){
  return resources??=Promise.all([...document.querySelectorAll('[data-daily-href],[data-daily-src]')].filter(meta=>!isExtension(meta.dataset.dailySrc)).map(meta=>
    new Promise((resolve,reject)=>{
      const {dailyHref,dailySrc}=meta.dataset;
      let place=meta;
      retry(()=>new Promise((loaded,failed)=>{
        const tag=document.createElement(dailyHref?'link':'script');
        tag.onload=loaded;
        tag.onerror=()=>failed(Error('Daily asset unavailable: '+(dailyHref||dailySrc)));
        if(dailyHref){tag.rel='stylesheet';tag.href=dailyHref;}
        else{tag.async=false;tag.src=dailySrc;}
        place.replaceWith(tag);
        place=tag;
      })).then(resolve,reject);
    })));
}
const loadApp=()=>retry(()=>import('../client/launch'));
let warming;
function prepare(){
  warming??=loadApp().catch(()=>{warming=null;});
}
const DailyClient=dynamic(()=>Promise.all([loadApp(),loadAssets()]).then(([m])=>m.default()).catch(error=>{console.error('Daily startup failed',error);throw error;}),{
  ssr:false,loading:Startup,
});

function Entry(){
  const from=useLocation();
  if(!localStorage.getItem('access_token')||!localStorage.getItem('refresh_token')){
    if(from.pathname.replace(/\/$/,'')!=='/login')return <Navigate to="/login" state={{from}} replace/>;
    return <Login prepare={prepare}/>;
  }
  return <DailyClient/>;
}

const levels=[[0,"Выкл"],[.5,"Слабый"],[1,"Обычный"],[1.6,"Сильный"]];
function WinterControls({settings,header}){
  function toggle(key,label,hint){
    return <label className="daily-switch">
      <span>{label}{hint && <small>{hint}</small>}</span>
      <input type="checkbox" role="switch" disabled={key!=='enabled'&&!settings.enabled}
        checked={Boolean(settings[key])} onChange={e=>window.__activWinter.set({[key]:e.target.checked})}/>
      <span aria-hidden="true" className="daily-track"/>
    </label>;
  }
  function step(e,index){
    const to={ArrowLeft:(index+3)%4,ArrowRight:(index+1)%4,ArrowUp:(index+3)%4,ArrowDown:(index+1)%4,Home:0,End:3}[e.key];
    if(typeof to!=='number')return;
    e.preventDefault();
    e.currentTarget.parentElement.children[to].focus();
    window.__activWinter.set({intensity:levels[to][0]});
  }
  return <>
    {header && <div className="daily-winter-heading">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {[0,60,120].map(angle=><path key={angle} transform={'rotate('+angle+' 12 12)'} d="M12 1v22M9 4l3 3 3-3M9 20l3-3 3 3"/>)}
      </svg>
      Зимнее оформление
    </div>}
    {toggle('enabled','Включено')}
    <div className="daily-levels">
      <span>Снегопад</span>
      <div role="radiogroup" aria-label="Снегопад">
        {levels.map(([value,title],i)=><button type="button" key={value} role="radio"
          aria-checked={settings.intensity===value} tabIndex={settings.intensity===value?0:-1}
          disabled={!settings.enabled} onKeyDown={e=>step(e,i)}
          onClick={()=>window.__activWinter.set({intensity:value})}>{title}</button>)}
      </div>
    </div>
    {toggle('caps','Сугробы на блоках')}
    {toggle('scene','Зимний фон и красные акценты','Вместо вашей картинки и цветов')}
    <p className="daily-motion-note">Анимация снега отключена в настройках движения системы.</p>
  </>;
}

export default function Daily(){
  const [panel,setPanel]=useState(null);
  const [mounted,setMounted]=useState(false);
  useEffect(()=>{
    setMounted(true);
    const fonts=document.getElementById('daily-fonts');
    if(fonts) fonts.media='all';
    let scrollTimer;
    const scroll=()=>{
      document.body.classList.add('scrolling');
      clearTimeout(scrollTimer);
      scrollTimer=setTimeout(()=>document.body.classList.remove('scrolling'),300);
    };
    window.addEventListener('scroll',scroll,{passive:true});
    const unsubscribe=window.__activWinter?.subscribe(setPanel);
    return ()=>{
      unsubscribe?.();
      clearTimeout(scrollTimer);
      window.removeEventListener('scroll',scroll);
    };
  },[]);
  return <>
    <Head><title>Activ Daily</title></Head>
    <div id="root">{mounted?<DailyRouter><Entry/></DailyRouter>:<Startup/>}</div>
    {panel?.menu && createPortal(<WinterControls settings={panel.settings} header/>,panel.menu)}
    {panel?.card && createPortal(<WinterControls settings={panel.settings}/>,panel.card)}
  </>;
}

import paths from '../generated/paths.json';

export function getStaticPaths(){
  return {paths:paths.map(path=>({params:{dailyPath:path.split('/').filter(Boolean)}})),fallback:false};
}

export function getStaticProps(){
  return {props:{}};
}
