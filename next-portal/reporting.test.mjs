import {test} from 'node:test';
import assert from 'node:assert/strict';
import {qrParts,qrSeries,activeDefault,atmColumns,departmentOrder} from './modules/production/reporting.mjs';

test('two-month QR windows meet at midnight, even for month-end starts',()=>{
  const start='2026-01-31T11:43',end='2026-06-30T15:25';
  assert.deepEqual(qrParts(start,end),[
    [start,'2026-03-30T23:59'],['2026-03-31T00:00','2026-05-30T23:59'],['2026-05-31T00:00',end]
  ]);
  assert.deepEqual(qrParts(start,end,6),[[start,end]]);
  assert.equal(qrParts(start,'2026-07-31T11:43',6).length,4);
});

test('an aborted interval prevents the following request',async()=>{
  const controller=new AbortController();
  let count=0;
  await assert.rejects(qrSeries([[1,2],[3,4]],async()=>{
    count++;
    controller.abort();
    return [];
  },controller.signal),{name:'AbortError'});
  assert.equal(count,1);
});

test('preserve department and contact rules',()=>{
  assert.equal(activeDefault({IsDefault:'true',IsArchival:1}),false);
  assert.equal(activeDefault({IsDefault:'1',IsArchival:'false'}),true);
  const sorted=departmentOrder([{id:3},{id:2,department_code:'20'},{id:1,department_code:'01'}]);
  assert.deepEqual(sorted.map(item=>item.id),[1,2,3]);
});

test('ATM export keeps amounts numeric, omits summary amounts and names statuses',()=>{
  const columns=atmColumns({done:'Готово'});
  assert.equal(columns.length,13);
  assert.equal(columns[6].format(250,{utrnno:'fixture'}),2.5);
  assert.equal(columns[6].format(250,{}),'');
  assert.equal(columns[8].format('done'),'Готово');
});
