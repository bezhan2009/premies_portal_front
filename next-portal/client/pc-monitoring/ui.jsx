import {useEffect,useId,useRef,useState} from 'react';
import css from './page.module.css';
import {LEVELS} from './api';

export const cx=(...names)=>names.filter(Boolean).map(name=>css[name]||name).join(' ');

export function Button({kind='plain',busy,children,className,...props}){
  return <button type="button" {...props} disabled={props.disabled||busy} aria-busy={busy||undefined} className={cx('button',kind,className)}>{children}</button>;
}

export function Notice({kind='error',children,action}){
  if(!children)return null;
  return <div className={cx('notice',kind)} role={kind==='error'?'alert':'status'}><span>{children}</span>{action}</div>;
}

export function Panel({title,note,actions,children,className}){
  return <section className={cx('panel',className)}>
    {(title||actions)&&<header className={css.panelHead}><div><h2>{title}</h2>{note&&<p>{note}</p>}</div>{actions&&<div className={css.actions}>{actions}</div>}</header>}
    {children}
  </section>;
}

export function Empty({children}){return <p className={css.empty}>{children}</p>;}

// The state of a request: first load, failure without data, failure with old data.
export function Loaded({source,children}){
  if(!source.data)return source.error
    ?<Notice action={<Button onClick={source.reload}>Повторить</Button>}>{source.error}</Notice>
    :<div className={css.waiting} role="status">Загрузка…</div>;
  return <>
    {source.error&&<Notice action={<Button onClick={source.reload}>Повторить</Button>}>{source.error}. Показаны данные последней загрузки</Notice>}
    {children(source.data)}
  </>;
}

export function Field({label,hint,children,wide}){
  const id=useId();
  const control=typeof children==='function'?children(id):children;
  return <div className={cx('field',wide&&'wide')}><label htmlFor={id}>{label}</label>{control}{hint&&<small>{hint}</small>}</div>;
}
export function Text({label,hint,wide,value,onChange,...props}){
  return <Field label={label} hint={hint} wide={wide}>{id=><input id={id} className={css.input} value={value??''} onChange={event=>onChange(event.target.value)} {...props}/>}</Field>;
}
// Keeps what is typed as text and gives a number or an empty value outside.
export function Amount({label,hint,value,onChange,percent,...props}){
  const shown=value==null||value===''?'':String(percent?+(value*100).toFixed(4):value);
  const [text,setText]=useState(shown);
  const parsed=text.trim()===''?undefined:Number(text.replace(',','.'));
  useEffect(()=>{if((parsed===undefined?'':String(parsed))!==shown)setText(shown);},[shown]);
  return <Field label={label} hint={hint}>{id=><input id={id} className={css.input} inputMode="decimal" value={text} onChange={event=>{
    const next=event.target.value.replace(/[^\d.,]/g,'');
    setText(next);
    const result=next.trim()===''?undefined:Number(next.replace(',','.'));
    if(!Number.isNaN(result))onChange(result===undefined?undefined:percent?result/100:result);
  }} {...props}/>}</Field>;
}
export function Select({label,hint,wide,value,onChange,options,empty,...props}){
  const list=Array.isArray(options)?options:Object.entries(options);
  return <Field label={label} hint={hint} wide={wide}>{id=><select id={id} className={css.input} value={value??''} onChange={event=>onChange(event.target.value)} {...props}>
    {empty!==undefined&&<option value="">{empty}</option>}
    {list.map(([key,name])=><option key={key} value={key}>{name}</option>)}
  </select>}</Field>;
}
export function Check({label,checked,onChange,...props}){
  return <label className={css.check}><input type="checkbox" checked={!!checked} onChange={event=>onChange(event.target.checked)} {...props}/><span>{label}</span></label>;
}
// Several values as toggles; nothing chosen means "any".
export function Many({label,hint,value=[],onChange,options}){
  const list=Array.isArray(options)?options:Object.entries(options);
  return <fieldset className={cx('field','wide','many')}><legend>{label}</legend><div>
    {list.map(([key,name])=>{
      const on=value.includes(key);
      return <button type="button" key={key} aria-pressed={on} className={cx('chip',on&&'on')} onClick={()=>onChange(on?value.filter(item=>item!==key):[...value,key])}>{name}</button>;
    })}
  </div>{hint&&<small>{hint}</small>}</fieldset>;
}
export function Segments({label,value,onChange,options}){
  const list=Array.isArray(options)?options:Object.entries(options);
  return <div className={css.segments} role="group" aria-label={label}>{list.map(([key,name])=>
    <button type="button" key={key} aria-pressed={key===value} onClick={()=>onChange(key)}>{name}</button>)}</div>;
}

const icons={
  critical:'M8 1.5 15 14H1L8 1.5Zm0 4.5v4m0 1.7v.6',
  high:'M8 13V3m0 0L3.5 7.5M8 3l4.5 4.5',
  medium:'M2 8h12',
  info:'M8 7v5M8 4v.6',
};
export function Level({level}){
  return <span className={cx('level','level_'+level)}><svg viewBox="0 0 16 16" aria-hidden="true"><path d={icons[level]||icons.info}/></svg>{LEVELS[level]||level}</span>;
}
export function Tag({tone,children}){return <span className={cx('tag',tone&&'tag_'+tone)}>{children}</span>;}

// data-flex-ignore: the portal's own script moves rows and columns of plain tables,
// which React must not find out about later.
export function Table({columns,rows,empty='Нет данных',rowKey,onRow,sticky}){
  if(!rows?.length)return <Empty>{empty}</Empty>;
  return <div className={cx('tableWrap',sticky&&'sticky')}><table className={css.table} data-flex-ignore="true">
    <thead><tr>{columns.map(column=><th key={column.title} scope="col" className={column.end?css.end:undefined} title={column.hint}>{column.title}</th>)}</tr></thead>
    <tbody>{rows.map((row,index)=><tr key={rowKey?rowKey(row):index} className={onRow?css.clickable:undefined} onClick={onRow?event=>{if(!event.target.closest('button,a,input,select'))onRow(row);}:undefined}>
      {columns.map(column=><td key={column.title} className={cx(column.end&&'end',column.wrap&&'wrap')}>{column.show(row)}</td>)}
    </tr>)}</tbody>
  </table></div>;
}
export function LinkButton({children,...props}){return <button type="button" className={css.link} {...props}>{children}</button>;}

// A side sheet for cards and forms. The browser keeps focus inside a modal dialog.
export function Sheet({title,note,onClose,children,footer,wide}){
  const dialog=useRef();
  useEffect(()=>{
    const element=dialog.current,before=document.activeElement;
    if(!element.open)element.showModal();
    return()=>{element.close();before?.focus?.();};
  },[]);
  return <dialog ref={dialog} className={cx('sheet',wide&&'sheetWide')} aria-label={title} onCancel={event=>{event.preventDefault();onClose();}} onMouseDown={event=>{if(event.target===dialog.current)onClose();}}>
    <div className={css.sheetBody}>
      <header><div><h2>{title}</h2>{note&&<p>{note}</p>}</div><Button kind="ghost" onClick={onClose} aria-label="Закрыть">✕</Button></header>
      <div className={css.sheetContent}>{children}</div>
      {footer&&<footer>{footer}</footer>}
    </div>
  </dialog>;
}

// Asks once more in place, without a system dialog.
export function Confirm({children,question,onConfirm,kind,...props}){
  const [asking,setAsking]=useState(false);
  if(!asking)return <Button kind={kind} {...props} onClick={()=>setAsking(true)}>{children}</Button>;
  return <span className={css.confirm}><span>{question}</span><Button kind="primary" busy={props.busy} onClick={async()=>{await onConfirm();setAsking(false);}}>Да</Button><Button onClick={()=>setAsking(false)}>Нет</Button></span>;
}
