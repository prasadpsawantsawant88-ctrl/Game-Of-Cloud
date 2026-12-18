// Username-only game profiles. Store no contact details or credentials.
const limits = {done:21,labs:8,wins:21,terms:88,bad:21}
module.exports = async function handler(req,res){
  res.setHeader('Cache-Control','no-store')
  if(req.method!=='POST')return res.status(405).end()
  if(!req.headers['content-type']?.startsWith('application/json'))return res.status(415).end()
  const {name,add=[],remove=[]}=req.body||{}
  const valid=x=>{
    if(typeof x!=='string')return false
    const m=/^(done|labs|wins|terms|bad):(0|[1-9]\d?)$/.exec(x)
    return !!m && +m[2]<limits[m[1]]
  }
  if(typeof name!=='string'||!/^[a-z0-9_-]{2,24}$/.test(name)||
    ![add,remove].every(a=>Array.isArray(a)&&a.length<=160&&a.every(valid))||
    remove.some(x=>! /^(bad|terms):/.test(x)))return res.status(400).end()
  const url=process.env.UPSTASH_REDIS_REST_URL||process.env.KV_REST_API_URL
  const token=process.env.UPSTASH_REDIS_REST_TOKEN||process.env.KV_REST_API_TOKEN
  if(!url||!token)return res.status(200).json({local:true})
  try{
    const key='goc:v1:'+name
    const ops=[]
    if(add.length)ops.push(['SADD',key,...add])
    if(remove.length)ops.push(['SREM',key,...remove])
    ops.push(['SMEMBERS',key])
    const response=await fetch(url.replace(/\/$/,'')+'/multi-exec',{
      method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
      body:JSON.stringify(ops),signal:AbortSignal.timeout(5000)
    })
    if(!response.ok)throw Error()
    const results=await response.json()
    if(results.some(x=>x.error))throw Error()
    return res.status(200).json({items:results.at(-1).result.filter(valid)})
  }catch{return res.status(503).json({error:'Sync unavailable'})}
}
