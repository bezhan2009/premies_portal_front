// What a condition may contain. Mirrors Definition.Validate on the server,
// which has the last word: the form only keeps people from impossible choices.
// Names go into the middle of a sentence, but POS, PIN and MCC keep their capitals.
const lower=text=>text.replace(/[А-ЯЁ]/g,letter=>letter.toLowerCase());
export const MEASURES={count:'Количество операций',amount:'Сумма операций',amount_in:'Приход',amount_out:'Расход',decline_share:'Доля отказов',tech_share:'Доля технических отказов',refunds:'Возвраты',cards:'Разные карты',avg_amount:'Средняя сумма',max_amount:'Максимальная сумма'};
export const isShare=metric=>metric==='decline_share'||metric==='tech_share';
export const RESULTS={approved:'Успешные',declined:'Любой отказ',client_declined:'Отказ клиенту или карте',technical:'Технический отказ'};
export const CONDITIONS={
  single:'Одна операция',series:'Серия операций',streak:'Подряд без перерыва',sequence:'Одно событие, затем другое',
  threshold:'Показатель достиг числа',deviation:'Показатель отклонился от нормы',silence:'Тишина: операций нет, хотя должны быть',
  new_value:'Новое значение за год',rare_hour:'Необычное время суток',dormant:'Долгая пауза, затем операция',
  drain:'Вывод остатка',transit:'Транзит денег',orphan_refund:'Возврат без покупки',off_schedule:'Работа вне графика',
  two_countries:'Две страны за короткое время',unknown_code:'Код не из справочника',source_silent:'Процессинг не присылает операции',
};
export const ALLOWED={
  card:['single','series','streak','sequence','threshold','deviation','new_value','dormant','drain','transit','two_countries'],
  client:['single','series','streak','sequence','threshold','deviation','new_value','dormant','transit'],
  device:['single','series','streak','sequence','threshold','deviation','silence','orphan_refund','off_schedule'],
  partner:['threshold','deviation','silence'],channel:['threshold','deviation','silence','rare_hour'],type:['threshold','deviation','silence'],
  operation:['single'],code:['unknown_code'],source:['source_silent'],
};
export const ATTRS={country:'Страна',mcc:'Категория торговца (MCC)',device:'Устройство',currency:'Валюта'};
export const personal=object=>object==='card'||object==='client';
// Figures of devices, channels and types are kept by class only, so other filters cannot apply.
export const figures=(kind,object)=>['threshold','deviation','silence'].includes(kind)&&!personal(object);

export function blank(kind,object){
  const filter={};
  return {kind,filter,...({
    series:{window:10,count:5},streak:{count:5,filter:{result:'technical'}},sequence:{count:1,then:{filter:{result:'approved'},within:60}},
    threshold:{metric:'count',window:60,value:10},
    deviation:personal(object)?{metric:'amount_out',window:1440,k:5,min_diff:2000}:{metric:'count',window:60,k:5,min_diff:10},
    silence:{count:5},new_value:{attr:'country',filter:{result:'approved'}},rare_hour:{filter:{result:'approved'}},dormant:{days:90,filter:{result:'approved',direction:'out'}},
    drain:{window:60,count:3,share:.9,value:500},transit:{window:60,count:3,share:.8},two_countries:{window:120,filter:{result:'approved'}},source_silent:{window:5,night:30},
  }[kind]||{})};
}

const n=value=>new Intl.NumberFormat('ru-RU',{maximumFractionDigits:2}).format(value);
export function span(minutes){
  if(minutes%1440===0)return minutes===1440?'сутки':n(minutes/1440)+' сут';
  if(minutes%60===0)return n(minutes/60)+' ч';
  return n(minutes)+' мин';
}
export function describeFilter(filter={},names={}){
  const list=(values,map)=>values?.map(value=>map?.[value]||value).join(', ');
  const parts=[
    filter.result&&lower(RESULTS[filter.result]),
    filter.direction&&{in:'приход',out:'расход'}[filter.direction],
    filter.classes?.length&&lower(list(filter.classes,names.classes)),filter.not_classes?.length&&'кроме: '+lower(list(filter.not_classes,names.classes)),
    filter.codes?.length&&'коды операций '+filter.codes.join(', '),filter.not_codes?.length&&'кроме кодов '+filter.not_codes.join(', '),
    filter.responses?.length&&'коды ответа '+filter.responses.join(', '),
    filter.kinds?.length&&list(filter.kinds,names.kinds),filter.not_kinds?.length&&'кроме: '+list(filter.not_kinds,names.kinds),
    filter.devices?.length&&'устройства '+filter.devices.join(', '),
    filter.countries?.length&&'страны '+filter.countries.join(', '),filter.not_countries?.length&&'кроме стран '+filter.not_countries.join(', '),
    filter.currencies?.length&&'валюты '+filter.currencies.join(', '),filter.mcc?.length&&'MCC '+filter.mcc.join(', '),
    filter.min_amount&&'от '+n(filter.min_amount)+' сомони',filter.max_amount&&'до '+n(filter.max_amount)+' сомони',
    filter.card&&{own:'карты банка',foreign:'карты других банков'}[filter.card],
  ].filter(Boolean);
  if(filter.any?.length)parts.push('одно из: '+filter.any.map(item=>describeFilter(item,names)).join(' либо '));
  return parts.join('; ')||'любые операции';
}
export function describe(condition,names){
  const c=condition,filter=describeFilter(c.filter,names),metric=lower(MEASURES[c.metric]||'');
  const text={
    single:()=>'Операция: '+filter,
    series:()=>[c.count>0&&'не меньше '+c.count+' операций',c.distinct>0&&'не меньше '+c.distinct+' разных карт'].filter(Boolean).join(' и ')+' за '+span(c.window)+': '+filter,
    streak:()=>c.count+' подряд: '+filter,
    sequence:()=>(c.count>1?c.count+' события за '+span(c.window)+' ('+filter+')':'Событие ('+filter+')')+', затем в течение '+span(c.then.within)+': '+describeFilter(c.then.filter,names)+(c.then.min_sum?', на сумму от '+n(c.then.min_sum)+' сомони':''),
    threshold:()=>metric+' за '+span(c.window)+' от '+(isShare(c.metric)?n(c.value*100)+' %':n(c.value))+(filter==='любые операции'?'':' ('+filter+')'),
    deviation:()=>metric+' за '+span(c.window)+(c.down?' ниже':' выше')+' нормы: K от '+n(c.k)+(c.min_diff?' и разница от '+n(isShare(c.metric)?c.min_diff*100:c.min_diff)+(isShare(c.metric)?' %':''):'')+(c.share?', либо доля от '+n(c.share*100)+' %':'')+(c.value?', не меньше '+n(c.value):'')+(c.attempts?', при '+c.attempts+' и более попытках':'')+(c.filter?.classes?.length?' ('+filter+')':''),
    silence:()=>'нет операций, хотя обычно их было бы не меньше '+c.count,
    new_value:()=>'впервые за год: '+lower(ATTRS[c.attr]||'')+' ('+filter+')',
    rare_hour:()=>'операции в час, когда их обычно не бывает: '+filter,
    dormant:()=>'операция после '+c.days+' дней без операций: '+filter,
    drain:()=>'за '+span(c.window)+' списано от '+n(c.share*100)+' % остатка, операций от '+c.count+(c.value?', сумма от '+n(c.value)+' сомони':''),
    transit:()=>'после поступления за '+span(c.window)+' ушло от '+n(c.share*100)+' % суммы, операций от '+c.count,
    orphan_refund:()=>'возврат, для которого нет покупки',off_schedule:()=>'операция вне графика работы устройства',
    two_countries:()=>'операции в двух странах за '+span(c.window),unknown_code:()=>'в операции код, которого нет в справочнике',
    source_silent:()=>'нет новых операций '+span(c.window)+' днём или '+span(c.night)+' ночью',
  }[c.kind];
  const result=text?text():c.kind;
  return (c.not?'НЕ: ':'')+result.charAt(0).toUpperCase()+result.slice(1);
}

// Leaves out empty choices, so the saved rule holds only what was asked for.
export function clean(value){
  if(Array.isArray(value))return value.map(clean);
  if(value&&typeof value==='object')return Object.fromEntries(Object.entries(value).map(([key,item])=>[key,clean(item)]).filter(([key,item])=>key==='filter'||key==='repeat'||!(item===undefined||item===''||item===false||item===0||(Array.isArray(item)&&!item.length))));
  return value;
}
