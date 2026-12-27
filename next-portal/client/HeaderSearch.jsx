import {useEffect,useId,useRef,useState} from 'react';

export default function HeaderSearch({
  value, setValue, open, setOpen, results, select, SearchIcon, ClearIcon,
  AnimatePresence, MotionDiv, placeholder,
}){
  const listId=useId();
  const input=useRef(null);
  const list=useRef(null);
  const [cursor,setCursor]=useState(null);
  const visible=open && results.length>0;
  // A new query or a reordered list must never submit a stale option.
  const active=visible && cursor?.value===value && cursor?.item===results[cursor.index]
    ? cursor.index : -1;
  const optionId=index=>listId+'-option-'+index;

  useEffect(()=>{
    if(!visible)setCursor(null);
  },[visible]);
  useEffect(()=>{
    if(active>=0)list.current?.children[active]?.scrollIntoView({block:'nearest',inline:'nearest'});
  },[active]);

  function change(query){
    setCursor(null);
    setValue(query);
    setOpen(true);
  }
  function keyDown(event){
    if(event.nativeEvent.isComposing || event.altKey || event.ctrlKey || event.metaKey)return;
    const {key}=event;
    if(key==='Escape' || key==='Tab'){
      if(key==='Escape' && open){
        event.preventDefault();
        event.stopPropagation();
      }
      setCursor(null);
      setOpen(false);
      return;
    }
    if(!results.length)return;
    if(key==='Enter' && visible){
      event.preventDefault();
      select(results[active<0?0:active]);
      setCursor(null);
      return;
    }
    if(key!=='ArrowDown' && key!=='ArrowUp')return;
    event.preventDefault();
    setOpen(true);
    const step=key==='ArrowDown'?1:-1;
    const index=active<0?(step===1?0:results.length-1):(active+step+results.length)%results.length;
    setCursor({index,item:results[index],value});
  }

  return <>
    <div className={'search-container'+(open?' focused':'')}>
      <SearchIcon size={20} className="search-icon"/>
      <input ref={input} type="text" className="search-input" placeholder={placeholder}
        role="combobox" aria-label="Поиск по порталу" aria-autocomplete="list"
        aria-expanded={visible} aria-controls={visible?listId:undefined}
        aria-activedescendant={active<0?undefined:optionId(active)}
        autoComplete="off" value={value} onFocus={()=>setOpen(true)}
        onChange={event=>change(event.target.value)} onKeyDown={keyDown}/>
      {value && <button type="button" className="clear-search-btn" aria-label="Очистить поиск"
        onClick={()=>{change('');input.current?.focus();}}><ClearIcon size={16}/></button>}
    </div>
    <AnimatePresence>
      {visible && <MotionDiv ref={list} className="search-dropdown" id={listId}
        role="listbox" aria-label="Результаты поиска"
        initial={{opacity:0,y:-10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}}
        transition={{duration:0.2}}>
        {results.map((item,index)=><div key={index} id={optionId(index)} role="option"
          aria-selected={index===active} className="search-result-item"
          onMouseDown={event=>event.preventDefault()} onClick={()=>select(item)}>
          <SearchIcon size={16} className="result-icon"/>
          <span className="result-copy">
            <span className="result-name">{item.name}</span>
            <span className="result-description">{item.description}</span>
          </span>
          <span className="result-path">{item.kind==='scope'?'Поиск':item.href}</span>
        </div>)}
      </MotionDiv>}
    </AnimatePresence>
  </>;
}
