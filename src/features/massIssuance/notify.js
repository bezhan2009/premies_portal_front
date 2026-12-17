import * as XLSX from 'xlsx';
// Mass SMS + 3-D Secure connection (go-backend /card-notifications).
const base='http://10.65.10.20:7575/card-notifications';
export async function notifyApi(path,options={}){const r=await fetch(base+path,{...options,cache:'no-store',headers:{Authorization:`Bearer ${localStorage.getItem('access_token')||''}`,'Content-Type':'application/json'}});let data;try{data=await r.json()}catch{data={}};if(!r.ok)throw new Error(data.error||`Сервис вернул HTTP ${r.status}`);return data}
export const notifyLabels={pending:'В очереди',waiting_card:'Ждёт загрузки карты в ПЦ',processing:'Отправляется',completed:'Подключено',failed:'Ошибка',invalid:'Ошибка в строке',running:'Выполняется',finished:'Завершено'};
export const serviceLabels={added:'подключено',updated:'номер обновлён',exists:'уже было',failed:'ошибка'};
export const sourceLabels={mass_issuance:'Массовый выпуск',upload:'Файл'};
const text=v=>String(v??'').trim();
const normal=v=>text(v).toLowerCase().replace(/ё/g,'е').replace(/[\s_*№]+/g,' ').trim();
// Same rule as the backend: 992XXXXXXXXX, 9 digits get the 992 prefix.
export function normalizePhone(value){let d=text(value).replace(/\D/g,'');if(d.length===9)d='992'+d;return d.length===12&&d.startsWith('992')?d:''}
export function maskPhone(p){return p&&p.length>7?p.slice(0,5)+'*'.repeat(p.length-7)+p.slice(-2):p||''}
const cardColumns=[['card_id',['id карты','card id','card_id','cardid','идентификатор карты','карта']],['phone',['телефон','номер телефона','phone','телефон клиента','мобильный']],['client_code',['код клиента','код клиента в абс','client code','client_code']]];
export function parseNotificationWorkbook(data){
 const book=XLSX.read(data,{type:'array'}),sheet=book.Sheets[book.SheetNames[0]];if(!sheet?.['!ref'])throw new Error('На первом листе нет данных');const range=XLSX.utils.decode_range(sheet['!ref']);if(range.e.r>5001)throw new Error('В файле допускается до 5000 карт');
 const columns=[];for(let c=0;c<=Math.min(range.e.c,50);c++){const h=normal(sheet[XLSX.utils.encode_cell({r:0,c})]?.v);columns.push(cardColumns.find(([,names])=>names.includes(h))?.[0])}
 for(const key of ['card_id','phone'])if(!columns.includes(key))throw new Error(`В файле нет столбца «${key==='card_id'?'ID карты':'Телефон'}»`);
 const rows=[];
 for(let r=1;r<=range.e.r;r++){const values={};columns.forEach((key,c)=>{if(!key)return;const cell=sheet[XLSX.utils.encode_cell({r,c})];if(cell?.f)throw new Error(`Строка ${r+1}: замените формулы значениями`);let v=cell?.v;if(typeof v==='number')v=Number.isInteger(v)?String(v):cell.w??String(v);values[key]=text(v??cell?.w)});if(!values.card_id&&!values.phone)continue;
  const card=values.card_id.replace(/\.0$/,''),phone=normalizePhone(values.phone);let problem='';if(!/^\d{5,20}$/.test(card))problem='Некорректный ID карты';else if(!phone)problem='Телефон: 992XXXXXXXXX или 9 цифр';
  rows.push({row:r+1,card_id:card,phone:values.phone,normalized:phone,client_code:values.client_code||'',problem})}
 if(!rows.length)throw new Error('Заполните хотя бы одну строку');if(rows.length>5000)throw new Error('Не более 5000 карт за один раз');
 const seen=new Set();for(const row of rows){if(row.problem)continue;if(seen.has(row.card_id))row.problem='Карта повторяется';seen.add(row.card_id)}
 return rows;
}
export function exportNotifications(view){
 const rows=(view.items||[]).map(i=>({'Строка':i.row,'ID карты':i.card_id,'Телефон':i.phone||i.raw_phone,'Код клиента':i.client_code,'Статус':notifyLabels[i.status]||i.status,'SMS':serviceLabels[i.sms_status]||'','3DS':serviceLabels[i.tds_status]||'','Попыток':i.attempts,'Сообщение':i.message,'Обновлено':new Date(i.updated_at).toLocaleString('ru-RU',{timeZone:'Asia/Dushanbe'})}));
 const book=XLSX.utils.book_new(),sheet=XLSX.utils.json_to_sheet(rows);sheet['!cols']=Object.keys(rows[0]||{}).map(k=>({wch:k==='Сообщение'?60:18}));XLSX.utils.book_append_sheet(book,sheet,'SMS и 3DS');return book;
}
export const when=v=>v?new Date(v).toLocaleString('ru-RU',{timeZone:'Asia/Dushanbe'}):'';
