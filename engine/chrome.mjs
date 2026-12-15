import {spawn} from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {once} from 'node:events'
export const browser=[process.env.CHROME,...['PROGRAMFILES','PROGRAMFILES(X86)','LOCALAPPDATA'].flatMap(k=>['Google/Chrome/Application/chrome.exe','Microsoft/Edge/Application/msedge.exe'].map(f=>path.join(process.env[k]||'/',f))),'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','/usr/bin/google-chrome','/usr/bin/chromium'].find(f=>f&&fs.existsSync(f))
export async function capture(url,task){
 if(!browser)throw Error('Set CHROME to your Chrome executable')
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'sel-render-'))
 const proc=spawn(browser,['--headless=new','--disable-background-networking','--no-first-run','--disable-extensions','--user-data-dir='+tmp,'--remote-debugging-pipe','about:blank'],{stdio:['ignore','ignore','ignore','pipe','pipe'],windowsHide:true})
 const pending=new Map()
 let id=0,buffer=''
 const send=(method,params={},sessionId)=>new Promise((resolve,reject)=>{
  const n=++id, timer=setTimeout(()=>reject(Error('Timeout '+method)),30000)
  pending.set(n,r=>{clearTimeout(timer);r.error?reject(Error(r.error.message)):resolve(r.result)})
  proc.stdio[3].write(JSON.stringify({id:n,method,params,sessionId})+'\0')
 })
 proc.stdio[4].setEncoding('utf8').on('data',chunk=>{
  const parts=(buffer+chunk).split('\0'); buffer=parts.pop()
  for(const part of parts){const r=JSON.parse(part);pending.get(r.id)?.(r);pending.delete(r.id)}
 })
 try{
  const {targetId}=await send('Target.createTarget',{url:'about:blank'})
  const {sessionId}=await send('Target.attachToTarget',{targetId,flatten:true})
  const evaluate=async expression=>{
   const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true},sessionId)
   if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text)
   return r.result.value
  }
  await send('Page.navigate',{url},sessionId)
  for(let i=0;i<150;i++){
   await new Promise(r=>setTimeout(r,60))
   if(await evaluate('typeof renderFrame==="function"')){await evaluate('ready');return await task(evaluate)}
  }
  throw Error('Preview failed to load')
 }finally{
  const exit=once(proc,'exit')
  if(proc.exitCode===null){await send('Browser.close').catch(()=>{});await exit}
  fs.rmSync(tmp,{recursive:true,force:true,maxRetries:5,retryDelay:200})
 }
}
