import test from 'node:test'
import assert from 'node:assert/strict'
import { receiptStore } from '../server/receipts.ts'
test('retry returns the same receipt, conflicting IDs are rejected',()=>{
 const db=receiptStore(':memory:')
 const event={id:'EVT-101',type:'PANIC_ALERT',timestamp:new Date().toISOString(), location:'private'}
 assert.deepEqual(db.accept(event),{id:event.id,accepted:true,repeated:false})
 assert.equal(db.accept(event).repeated,true)
 assert.throws(()=>db.accept({...event,type:'STATUS_UPDATE'}))
 db.close()
})
test('invalid event never receives an acknowledgement',()=>{
 const db=receiptStore(':memory:')
 for(const item of [null,{}, {id:'EVT-aaa',type:'unknown',timestamp:'bad'}])assert.throws(()=>db.accept(item))
 db.close()
})