import React,{useEffect,useId,useLayoutEffect,useRef,useState} from 'react';
import {createPortal} from 'react-dom';
import TJS from './flags/TJS.png';
import USD from './flags/USD.png';
import EUR from './flags/EUR.png';
import RUB from './flags/RUB.png';
import KZT from './flags/KZT.png';
import CNY from './flags/CNY.png';
import CHF from './flags/CHF.png';

const flags={TJS,USD,EUR,RUB,KZT,CNY,CHF};
const money=n=>Number(n||0).toLocaleString('ru-RU',{minimumFractionDigits:2,maximumFractionDigits:2});

function Account({item}){
 const flag=flags[item.currency];
 return <>
  <span className="lr-acc-flag" aria-hidden="true">{flag?<img src={flag} alt=""/>:String(item.currency||'').slice(0,2)}</span>
  <span className="lr-acc-name"><strong>{item.title}</strong><small>{item.number}{item.mask&&<> · *{String(item.mask).slice(-4)}</>}</small></span>
  <span className="lr-acc-balance"><strong>{money(item.balance)} {item.currency}</strong><small>Доступно</small></span>
 </>;
}

// The account picker of Activ internet banking (AccountSelector) for the early
// repayment window. `value` is the account number or `card:<id>:<account>`.
export default function AccountSelect({label,accounts=[],cards=[],cardValue,value,disabled,onChange}){
 const items=[...accounts.map(a=>({value:a.number,title:a.title||'Текущий счёт',number:a.number,currency:a.currency,balance:a.balance})),...cards.map(c=>({value:cardValue(c),title:'Карточный счёт',number:c.number,mask:c.card_mask,currency:c.currency,balance:c.balance}))];
 const [open,setOpen]=useState(false),[active,setActive]=useState(0),root=useRef(null),list=useRef(null),[place,setPlace]=useState(null),trigger=useRef(null),id=useId(),selected=items.find(i=>i.value===value);
 const show=()=>{setActive(Math.max(0,items.findIndex(i=>i.value===value)));setOpen(true)};
 const choose=item=>{onChange(item.value);setOpen(false);trigger.current?.focus()};
 // The list lies over the window: the window itself cuts everything outside.
 useLayoutEffect(()=>{
  if(!open)return;
  const put=()=>{const r=trigger.current.getBoundingClientRect(),below=innerHeight-r.bottom-16,above=r.top-16,up=below<260&&above>below;setPlace({left:r.left,width:r.width,maxHeight:Math.min(430,up?above:below),...(up?{bottom:innerHeight-r.top+4}:{top:r.bottom+4})})};
  put();addEventListener('resize',put);addEventListener('scroll',put,true);
  return()=>{removeEventListener('resize',put);removeEventListener('scroll',put,true)};
 },[open]);
 useEffect(()=>{
  if(!open)return;
  const outside=e=>{if(!root.current?.contains(e.target)&&!list.current?.contains(e.target))setOpen(false)};
  document.addEventListener('pointerdown',outside);
  return()=>document.removeEventListener('pointerdown',outside);
 },[open]);
 useEffect(()=>{if(open)list.current?.querySelector('[data-active]')?.scrollIntoView({block:'nearest'})},[open,active,!!place]);
 function key(e){
  if(!open){if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();show()}return}
  const move={ArrowDown:Math.min(items.length-1,active+1),ArrowUp:Math.max(0,active-1),Home:0,End:items.length-1}[e.key];
  if(move!==undefined){e.preventDefault();setActive(move)}
  else if(e.key==='Enter'||e.key===' '){e.preventDefault();items[active]&&choose(items[active])}
  else if(e.key==='Escape'){e.preventDefault();e.stopPropagation();setOpen(false)}
  else if(e.key==='Tab')setOpen(false);
 }
 return <div className="lr-acc" ref={root} data-open={open||undefined}>
  <span className="lr-acc-label" id={id+'-label'}>{label}</span>
  <button ref={trigger} type="button" className="lr-acc-trigger" role="combobox" aria-labelledby={id+'-label '+id+'-value'} aria-haspopup="listbox" aria-expanded={open} aria-controls={id+'-list'} aria-activedescendant={open&&items.length?`${id}-${active}`:undefined} disabled={disabled||!items.length} onClick={()=>open?setOpen(false):show()} onKeyDown={key}>
   <span className="lr-acc-value" id={id+'-value'}>{selected?<Account item={selected}/>:<span className="lr-acc-placeholder">Выберите счёт</span>}</span>
   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m7 10 5 5 5-5"/></svg>
  </button>
  {open&&place&&createPortal(<div className="lr-acc-popover" ref={list} style={place}>
   <strong className="lr-acc-title">Выберите счёт</strong>
   <div className="lr-acc-options" role="listbox" id={id+'-list'} aria-labelledby={id+'-label'}>{items.map((item,n)=><div key={item.value} id={`${id}-${n}`} role="option" aria-selected={item.value===value} data-active={n===active||undefined} onMouseEnter={()=>setActive(n)} onClick={()=>choose(item)}><Account item={item}/>{item.value===value&&<span className="lr-acc-check" aria-hidden="true">✓</span>}</div>)}</div>
  </div>,document.body)}
 </div>;
}
