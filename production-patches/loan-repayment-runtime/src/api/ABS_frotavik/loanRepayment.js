import { apiClient } from '../utils/apiClient.js';

const base = code => `/frontovik/clients/${encodeURIComponent(code)}`;
export const getLoanRepaymentOptions = async (code, reference) =>
  (await apiClient.get(`${base(code)}/loans/${encodeURIComponent(reference)}/repayment-options`)).data;
export const createLoanRepayment = async (code, key, payload) =>
  (await apiClient.post(`${base(code)}/loan-repayments`, payload, {headers:{'Idempotency-Key':key}})).data;
export const listLoanRepayments = async (code, reference) =>
  (await apiClient.get(`${base(code)}/loan-repayments`, {params:{referenceId:reference}})).data;
export const getLoanRepayment = async (code, id, logs = true) =>
  (await apiClient.get(`${base(code)}/loan-repayments/${encodeURIComponent(id)}`, {params:{logs:logs ? 1 : 0}})).data;
export const retryLoanRepayment = async (code, id, key, payload) =>
  (await apiClient.post(`${base(code)}/loan-repayments/${encodeURIComponent(id)}/retry`, payload, {headers:{'Idempotency-Key':key}})).data;

export const repaymentStates = {
  transfer_ready:'Ожидается отправка платежки', transfer_sending:'Платежка отправляется; ожидается ответ АБС',
  transfer_waiting:'Ожидается Booked', transfer_unknown:'Результат перевода не подтверждён',
  repayment_ready:'Средства готовы к погашению', repayment_sending:'Запрос погашения отправляется; ожидается ответ АБС',
  repayment_unknown:'Результат погашения не подтверждён', confirming:'Проверяется уменьшение задолженности',
  repayment_blocked:'Запрос погашения остановлен: задолженность изменилась',
  completed:'Погашение подтверждено', failed:'Платежка отклонена',
  retried:'Создана новая попытка', reset:'Попытка сброшена', repayment_paused:'Погашение приостановлено',
  card_debit_ready:'Ожидается списание с карты', card_debit_sending:'Списание с карты отправлено; ожидается ответ ПЦ',
  card_debit_unknown:'Результат списания с карты не подтверждён', card_debit_failed:'Списание с карты отклонено',
  card_transfer_failed:'Карта списана, платежка не исполнена',
};

export const controlLoanRepayment = async (code, id, action, key, payload) =>
 (await apiClient.post(`${base(code)}/loan-repayments/${encodeURIComponent(id)}/${action}`,payload,{headers:{'Idempotency-Key':key}})).data;
