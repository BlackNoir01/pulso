import http from 'node:http'
import {DB} from './local.mjs'
import worker from './dist/server/index.js'
const port=+(process.argv[process.argv.indexOf('--port')+1]||0)||+process.env.PORT||4173
http.createServer(async(req,res)=>{
 try{
 let data=[];for await(let chunk of req)data.push(chunk)
 const response=await worker.fetch(new Request('http://localhost'+req.url,{method:req.method,headers:req.headers,...(data.length?{body:Buffer.concat(data)}:{})}),{DB})
 res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()))
 }catch(e){console.error(e);res.writeHead(500);res.end()}
}).listen(port,'0.0.0.0')
