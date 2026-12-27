// The QR provider accepts different windows for each direction.
export function qrParts(start,end,limit=2){
  const format=/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/;
  if(!format.test(start)||!format.test(end))return [[start,end]];
  const [year,month,day]=start.slice(0,10).split('-').map(Number);
  function after(n){
    const date=new Date(Date.UTC(year,month-1+n,1));
    const last=new Date(Date.UTC(year,month+n,0)).getUTCDate();
    date.setUTCDate(Math.min(day,last));
    return date;
  }
  const iso=date=>date.toISOString().slice(0,10);
  const parts=[];
  let from=start;
  if(iso(after(limit))<=end.slice(0,10)){
    for(let n=2;n<800;n+=2){
      const next=after(n);
      if(iso(next)>end.slice(0,10))break;
      parts.push([from,iso(new Date(+next-86400000))+'T23:59']);
      from=iso(next)+'T00:00';
    }
  }
  return [...parts,[from,end]];
}

function pause(signal){
  return new Promise((resolve,reject)=>{
    if(signal?.aborted)return reject(signal.reason);
    function abort(){clearTimeout(timer);reject(signal.reason);}
    const timer=setTimeout(()=>{signal?.removeEventListener('abort',abort);resolve();},10000);
    signal?.addEventListener('abort',abort,{once:true});
  });
}

export async function qrSeries(parts,load,signal){
  const seen=new Set(),out=[];
  for(const [index,[start,end]] of parts.entries()){
    if(index)await pause(signal);
    const rows=await load(start,end);
    if(parts.length===1)return rows;
    const keys=[];
    for(const row of rows){
      const key=JSON.stringify(row);
      if(!seen.has(key)){keys.push(key);out.push(row);}
    }
    for(const key of keys)seen.add(key);
  }
  return out;
}

export async function premiumSeries(start,end,load,signal){
  const parts=qrParts(start,end);
  if(parts.length===1)return load(start,end);
  try{
    const rows=await qrSeries(parts,async (from,to)=>{
      const response=await load(from,to);
      if(!response.ok)throw response;
      const data=await response.json();
      if(!Array.isArray(data))throw Response.json(data,{status:502});
      return data;
    },signal);
    return Response.json(rows);
  }catch(error){
    if(error instanceof Response)return error;
    throw error;
  }
}

export function activeDefault(contact){
  const yes=value=>/^(true|1)$/i.test(String(value??'').trim());
  return yes(contact?.IsDefault)&&!yes(contact?.IsArchival);
}

export function departmentOrder(users){
  const code=user=>String(user.department_code||'');
  const name=user=>String(user.full_name||((user.last_name||'')+' '+(user.first_name||'')).trim()||user.username||'')
    .trim().replace(/\s+/g,' ').toLocaleLowerCase('ru-RU').replace(/ё/g,'е');
  return [...users].sort((a,b)=>Number(!code(a))-Number(!code(b))||
    code(a).localeCompare(code(b))||name(a).localeCompare(name(b),'ru')||Number(a.id)-Number(b.id));
}

export function atmColumns(labels){
  const amount=value=>/^-?\d+$/.test(String(value))?Number(value)/100:'';
  return [
    ['operation_date','Дата',value=>String(value||'').split('-').reverse().join('.')],
    ['operation_time','Время',value=>value||''],
    ['utrnno','№ операции',value=>value||'Сводная запись'],
    ['atm_id','ID банкомата'],['atm_name','Банкомат'],['card_number','Карта',value=>value||''],
    ['operation_amount_minor','Сумма операции, TJS',(value,row)=>row.utrnno?amount(value):''],
    ['fee_minor','Комиссия, TJS',amount],['state','Статус',value=>labels[value]||value||''],
    ['payment.document_number','№ платежного документа',value=>value||''],
    ['payment.reference','Референс АБС',value=>value||''],['payment.message','Сообщение',value=>value||''],
    ['block_reason','Причина блокировки',value=>value||'']
  ].map(([key,label,format])=>({key,label,format}));
}
