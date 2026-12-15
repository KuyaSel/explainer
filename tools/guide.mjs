import fs from 'node:fs'
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const sections=['TUTORIAL','PROMPTS','FORMAT'].map((n,i)=>{
 const html=fs.readFileSync('docs/'+n+'.md','utf8').trim().split('```').map((part,j)=>j%2?'<pre><button>Copy</button><code>'+esc(part.replace(/^json/,'').trim())+'</code></pre>':part.trim().split('\n').map(l=>{
 if(!l)return ''
 const tag=l.startsWith('## ')?'h2':l.startsWith('# ')?'h1':l.startsWith('> ')?'blockquote':'p'
 return '<'+tag+'>'+esc(l.replace(/^(##?|>) /,'')).replace(/\x60/g,'')+'</'+tag+'>'
 }).join('')).join('')
 return '<article id="'+n+'">'+html+'</article>'
}).join('')
fs.writeFileSync('Tutorial.html',`<!doctype html><html lang="fil"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Kuya Sel • Tutorial</title>
<style>*{box-sizing:border-box}body{margin:0;background:#fff9ef;font:18px/1.65 system-ui;color:#15233b}nav{display:flex;justify-content:center;align-items:center;gap:2vw;flex-wrap:wrap;background:#101b31;padding:18px;position:sticky;top:0;z-index:1}a{color:white;text-decoration:none;font-weight:700;font-size:16px}a:hover,a.on{color:#ff9b58}main{margin:auto;width:min(880px,90%);padding:26px 0 100px}h1{font-size:clamp(36px,6vw,68px);letter-spacing:-.055em;line-height:1.08}h2{margin:48px 0 12px;border-top:1px solid #ced1d4;padding-top:24px;line-height:1.25}pre,blockquote{margin:16px 0;border-radius:16px;background:#13213a;color:white;padding:22px;white-space:pre-wrap;overflow-wrap:anywhere;font-size:16px}blockquote{background:#ffe7d0;color:#14233b}button{float:right;border:0;background:#ff9b58;padding:6px 12px;border-radius:8px;cursor:pointer}article{display:none;overflow-wrap:anywhere}article.on{display:block}</style>
<nav><a href="#TUTORIAL">Kuya Sel / Tutorial</a><a href="#PROMPTS">Prompts</a><a href="#FORMAT">Format</a><a href="Mascot-Studio.html">Mascot Studio ↗</a></nav><main>${sections}<footer>Gabay at prompts © 2026 Kuya Sel · <a style="color:#934415" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · <a style="color:#934415" href="NOTICE.md">Mga lisensya</a></footer></main>
<script>function show(){let key=location.hash.slice(1)||'TUTORIAL';for(let el of document.querySelectorAll('article,a'))el.classList.toggle('on',el.id===key||el.hash==='#'+key);scrollTo(0,0)}onhashchange=show;show();for(let el of document.querySelectorAll('button'))el.onclick=async()=>{try{await navigator.clipboard.writeText(el.nextElementSibling.textContent);el.textContent='Copied'}catch{const r=document.createRange();r.selectNodeContents(el.nextElementSibling);getSelection().removeAllRanges();getSelection().addRange(r);el.textContent='Ctrl+C'}}</script></html>`)
