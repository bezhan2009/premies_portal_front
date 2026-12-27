import {Children,Fragment,createContext,forwardRef,useCallback,useContext,useEffect,useMemo,useRef} from 'react';

export const LocationContext=createContext(null);
export const NavigatorContext=createContext(null);
const Slot=createContext(null);
const Params=createContext({});
export const useLocation=()=>useContext(LocationContext);
export const useParams=()=>useContext(Params);
export const Outlet=()=>useContext(Slot);

function resolve(to,pathname){
  const obj=typeof to==='string'?null:to;
  const raw=obj?(obj.pathname||'')+
    (obj.search?('?'+obj.search.replace(/^\?/,'')):'')+
    (obj.hash?('#'+obj.hash.replace(/^#/,'')):''):to;
  if(!raw || raw.startsWith('?') || raw.startsWith('#'))return pathname+raw;
  if(raw.startsWith('/'))return raw;
  const url=new URL(raw,window.location.origin+pathname.replace(/\/?$/,'/'));
  return url.href;
}

export function useNavigate(){
  const navigator=useContext(NavigatorContext);
  const {pathname}=useLocation();
  return useCallback((to,options={})=>{
    if(typeof to==='number')return navigator.go(to);
    return navigator[options.replace?'replace':'push'](resolve(to,pathname),options.state);
  },[navigator,pathname]);
}

export function Navigate({to,replace,state}){
  const navigate=useNavigate();
  // Next rerenders the page before replace() resolves. A freshly allocated
  // return-state object must not start another redirect in the meantime.
  const latest=useRef(state);
  latest.current=state;
  const destination=JSON.stringify(to);
  useEffect(()=>{
    navigate(JSON.parse(destination),{replace,state:latest.current});
  },[navigate,destination,replace]);
  return null;
}

export const Link=forwardRef(function Link({to,replace,state,onClick,target,reloadDocument,relative,preventScrollReset,...props},ref){
  const navigate=useNavigate();
  const href=resolve(to,useLocation().pathname);
  return <a {...props} target={target} href={href} ref={ref} onClick={event=>{
    onClick?.(event);
    if(event.defaultPrevented||event.button!==0||event.altKey||event.ctrlKey||event.shiftKey||event.metaKey||
      reloadDocument||props.download!=null||(target&&target!=='_self')||event.currentTarget.origin!==location.origin)return;
    event.preventDefault();
    navigate(to,{replace:replace??event.currentTarget.href===location.href,state});
  }}/>;
});

function query(init){
  if(!init||typeof init==='string'||Array.isArray(init)||init instanceof URLSearchParams)return new URLSearchParams(init);
  return new URLSearchParams(Object.entries(init).flatMap(([key,value])=>
    (Array.isArray(value)?value:[value]).map(item=>[key,item])));
}

export function useSearchParams(defaults){
  const {search}=useLocation();
  const navigate=useNavigate();
  const initial=useRef(defaults);
  const params=useMemo(()=>{
    const value=query(search);
    const fallback=query(initial.current);
    for(const key of fallback.keys())if(!value.has(key))for(const item of fallback.getAll(key))value.append(key,item);
    return value;
  },[search]);
  const change=useCallback((next,options)=>{
    initial.current=null;
    const updated=query(typeof next==='function'?next(new URLSearchParams(params)):next);
    return navigate('?'+updated,options);
  },[navigate,params]);
  return [params,change];
}

// The generated Next page uses the existing nested layout declarations.
// Choose the most specific leaf, then wrap it in each parent guard and layout.
export function Route(){throw Error('Route must be inside Routes');}
function match(pattern,path){
  const parts=pattern.split('/').filter(Boolean);
  const params={};
  let score=0;
  for(let i=0;i<parts.length;i++){
    const key=parts[i];
    if(key==='*'){params['*']=path.slice(i).join('/');return {score:score-1,params};}
    if(path[i]===undefined)return null;
    if(key.startsWith(':')){params[key.slice(1)]=path[i];score+=2;}
    else if(key.toLowerCase()===path[i].toLowerCase())score+=4;
    else return null;
  }
  return parts.length===path.length?{score,params}:null;
}

export function Routes({children}){
  const {pathname}=useLocation();
  const segments=pathname.replace(/^\/|\/+$/g,'').split('/').filter(Boolean).map(piece=>{
    try{return decodeURIComponent(piece);}catch{return piece;}
  });
  let selected;
  function visit(nodes,base,parents){
    Children.forEach(nodes,node=>{
      if(!node)return;
      if(node.type===Fragment)return visit(node.props.children,base,parents);
      const {path,index,element,children}=node.props;
      const pattern=!path?base:path.startsWith('/')?path:base+'/'+path;
      const layouts=element?[...parents,element]:parents;
      if(children)visit(children,pattern,layouts);
      if(!index&&!path)return;
      const result=match(pattern,segments);
      if(!result)return;
      const score=result.score+(index?1:0);
      if(!selected||score>selected.score)selected={score,layouts,params:result.params};
    });
  }
  visit(children,'',[]);
  const params=useMemo(()=>selected?.params||{},[pathname]);
  if(!selected)throw Error('Missing Daily fallback');
  return <Params.Provider value={params}>
    {selected.layouts.reduceRight((child,element)=><Slot.Provider value={child}>{element}</Slot.Provider>,null)}
  </Params.Provider>;
}
