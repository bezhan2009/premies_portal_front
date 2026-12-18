// Same rules as abs_service pkg/cardopen/holder.go. Colvir refuses any other
// character (CR-00702), but only after the card account has been opened.
export const MAX_CARD_HOLDER=26;
export const cardHolderInput=text=>text.toUpperCase().replace(/\s+/g,' ').replace(/^ /,'');
export const finalCardHolder=text=>cardHolderInput(String(text||'')).trim();
// The length limit applies to an edited name only; the client's own name is sent as before.
export function cardHolderError(text,original){
 const name=finalCardHolder(text),bad=[...new Set(name.replace(/[A-Z .'-]/g,''))].join('');
 if(bad)return`Недопустимые символы: ${bad}. На карте можно печатать только латинские буквы.`;
 if(!/[A-Z]/.test(name))return'Укажите ФИО на карте латинскими буквами.';
 if(name!==original&&(name.length<2||name.length>MAX_CARD_HOLDER))return`ФИО на карте должно содержать от 2 до ${MAX_CARD_HOLDER} символов.`;
 return'';
}
