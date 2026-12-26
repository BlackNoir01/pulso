import assert from 'node:assert/strict'
import worker from './worker.mjs'
const limiter={limit:async()=>({success:true})}
const env={ENABLED:'yes',ACCOUNT_ID:'a'.repeat(32),TURN_KEY_ID:'example1',ANALYTICS_TOKEN:'analytics-test',TURN_TOKEN:'issuer-test',PER_IP:limiter,TOTAL:limiter}
const call=(overrides={})=>worker.fetch(new Request('https://example.org/turn',{method:'POST',headers:{Origin:'https://blacknoir01.github.io','CF-Connecting-IP':'192.0.2.1'}}),{...env,...overrides})
let bytes=50e9,issued=0,status=200
const original=globalThis.fetch
try{
 globalThis.fetch=async (url,opts)=>{
  assert.equal(opts.redirect,'manual')
  if(url.endsWith('/graphql')){
   assert.equal(opts.headers.Authorization,'Bearer analytics-test')
   return Response.json({data:{viewer:{accounts:[{callsTurnUsageAdaptiveGroups:[{sum:{egressBytes:bytes}}]}]}}})
  }
  issued++
  assert.equal(opts.headers.Authorization,'Bearer issuer-test')
  return Response.json({iceServers:[{username:'temporary',credential:'sample',urls:['turn:turn.cloudflare.com:3478','turn:turn.cloudflare.com:53']}]},{status})
 }
 assert.equal((await (await call()).json()).code,'TURN-04')
 bytes=null
 assert.equal((await call()).status,503)
 bytes=0
 assert.equal((await call({ENABLED:'no'})).status,503)
 assert.equal((await call({PER_IP:{limit:async()=>({success:false})}})).status,429)
 assert.equal(issued,0)
 const res=await call()
 assert.match(res.headers.get('cache-control'),/no-store/)
 assert.deepEqual((await res.json()).iceServers[0].urls,['turn:turn.cloudflare.com:3478'])
 status=302
 assert.equal((await (await call()).json()).code,'TURN-01')
 status=403
 assert.equal((await (await call()).json()).code,'TURN-03')
 globalThis.fetch=async()=>{throw Error('offline')}
 assert.equal((await (await call()).json()).code,'TURN-01')
 console.log('OK: Worker simulado, cuota, autorización, límites, caída y caché')
}finally{globalThis.fetch=original}
