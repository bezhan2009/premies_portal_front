import {deferred} from './deferred';

const requests=new Map();
// Only use scripts already listed in this environment's document manifest.
export function isExtension(src=''){
  return /^\/assets\/(premiums-report-excel|customer-addon|terminal-statistics-portfolio)-/.test(src);
}
function load(name){
  if(!requests.has(name)){
    const request=new Promise((resolve,reject)=>{
      const meta=document.querySelector('meta[data-daily-src^="/assets/'+name+'-"]');
      if(!meta)return reject(Error('Missing extension '+name));
      const script=document.createElement('script');
      script.src=meta.dataset.dailySrc;
      script.async=false;
      script.onload=resolve;
      script.onerror=()=>{
        script.remove();
        reject(Error('Failed to load '+name));
      };
      document.head.appendChild(script);
    });
    requests.set(name,request.catch(error=>{requests.delete(name);throw error;}));
  }
  return requests.get(name);
}

function extension(tag,...scripts){
  return deferred(async()=>{
    await Promise.all(scripts.map(load));
    if(!customElements.get(tag))throw Error('Missing element '+tag);
    // React.lazy expects a component even for a registered custom element.
    const Element=tag;
    return function Extension(props){return <Element {...props}/>;};
  });
}

export const Reports=extension('daily-operator-report-shell','premiums-report-excel','terminal-statistics-portfolio');
export const Premiums=extension('daily-premiums-page','premiums-report-excel');
export const MyPremium=extension('daily-my-premium','premiums-report-excel');
export const Customers=extension('daily-customer-page','customer-addon');
export const AutoPush=extension('daily-auto-push','customer-addon');
