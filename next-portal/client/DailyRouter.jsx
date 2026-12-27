import {useLayoutEffect,useMemo,useState} from 'react';
import {LocationContext,NavigatorContext} from './Navigation';
import nextRouter,{useRouter} from 'next/router';

// Keep the recovered screens' match, outlet and location hooks on one
// history stack. Only Next pushes and replaces browser entries.
function current(action='POP'){
  const {pathname,search,hash}=window.location;
  const entry=history.state;
  return {action,location:{pathname,search,hash,
    key:entry?.key || 'default',state:entry?.options?.dailyState ?? entry?.usr ?? null}};
}

function href(to){
  if(typeof to==='string')return to;
  const {pathname=location.pathname,search='',hash=''}=to;
  return pathname+(search && !search.startsWith('?')?'?':'')+search+
    (hash && !hash.startsWith('#')?'#':'')+hash;
}

export default function DailyRouter({children}){
  const {asPath}=useRouter();
  const [{action,location},setEntry]=useState(()=>current());
  // During hydration of a deep link, Next may finish replacing the URL
  // while cancelling a pending transition. Follow the committed route even
  // when the earlier navigation promise doesn't report success.
  useLayoutEffect(()=>{
    const entry=current('REPLACE');
    setEntry(previous=>{
      const from=previous.location, to=entry.location;
      return from.pathname===to.pathname && from.search===to.search && from.hash===to.hash
        ? previous : entry;
    });
  },[asPath]);
  const navigator=useMemo(()=>{
    let pending=0;
    function navigate(method,to,state){
      const url=new URL(href(to),window.location.href);
      if(url.origin!==window.location.origin)throw Error('External Daily route');
      const path=url.pathname+url.search+url.hash;
      const id=++pending;
      // Each screen is the same Next page. Queries and history state are
      // local to this entry, including the return address after sign-in.
      return nextRouter[method]('/[[...dailyPath]]',path,{
        shallow:true,scroll:false,dailyState:state??null
      }).then(done=>{
        if(done && id===pending)setEntry(current(method==='push'?'PUSH':'REPLACE'));
      });
    }
    return {
      createHref:href,
      encodeLocation(to){
        const {pathname,search,hash}=new URL(href(to),window.location.href);
        return {pathname,search,hash};
      },
      push:(to,state)=>navigate('push',to,state),
      replace:(to,state)=>navigate('replace',to,state),
      go:delta=>history.go(delta),
      pop(){pending++;setEntry(current());}
    };
  },[]);
  useLayoutEffect(()=>{
    window.addEventListener('popstate',navigator.pop);
    return ()=>window.removeEventListener('popstate',navigator.pop);
  },[navigator]);
  return <NavigatorContext.Provider value={navigator}>
    <LocationContext.Provider value={location}>{children}</LocationContext.Provider>
  </NavigatorContext.Provider>;
}
