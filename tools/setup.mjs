import {spawnSync} from 'node:child_process'
import {browser} from '../engine/chrome.mjs'
const needs=[['Node 22+',Number(process.versions.node.split('.')[0])>=22,'https://nodejs.org/'],['FFmpeg + libx264',spawnSync('ffmpeg',['-hide_banner','-encoders']).stdout?.includes('libx264'),'https://ffmpeg.org/download.html'],['FFprobe',spawnSync('ffprobe',['-version']).status===0,'https://ffmpeg.org/download.html'],['Chrome or Edge',browser,'Set CHROME to the installed browser executable.']]
for(const [name,yes,fix] of needs)console.log(yes?'OK   '+name:'NEED '+name+'  '+fix)
if(needs.every(n=>n[1]))console.log(process.platform==='win32'?'Next → node sel.mjs demo practice --mascot':'Next → node sel.mjs new practice')
else process.exitCode=1
