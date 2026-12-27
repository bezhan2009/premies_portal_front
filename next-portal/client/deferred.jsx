import {Component, lazy, Suspense, useState} from 'react';
import {retry} from './retry';

// Keep each dependency tree intact. Recharts inspects its children's component types.
class FeatureBoundary extends Component {
  state={failed:false};
  static getDerivedStateFromError(){return {failed:true};}
  render(){
    return this.state.failed
      ? <button type="button" onClick={this.props.retry} style={{margin:16,padding:'10px 16px',border:'1px solid currentColor',borderRadius:8,cursor:'pointer'}}>Не удалось загрузить. Повторить</button>
      : this.props.children;
  }
}

export function deferred(load){
  // A failure is forgotten, so opening the page again starts a new download.
  let shared;
  const create=()=>lazy(()=>retry(load).then(feature=>({default:feature}),error=>{shared=null;throw error;}));
  return function DeferredFeature(props){
    const [attempt,setAttempt]=useState(()=>({Component:shared??=create(),index:0}));
    const Feature=attempt.Component;
    return <FeatureBoundary key={attempt.index} retry={()=>setAttempt({Component:create(),index:attempt.index+1})}>
      <Suspense fallback={<span role="status">Загрузка…</span>}><Feature {...props}/></Suspense>
    </FeatureBoundary>;
  };
}

export function onDemand(load,label){
  let request;
  return ()=>request??=load().catch(()=>{
    request=undefined;
    window.alert('Не удалось загрузить '+label+'. Повторите попытку.');
    return null;
  });
}
