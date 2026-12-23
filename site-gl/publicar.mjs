import {readFileSync,writeFileSync,mkdirSync,cpSync} from 'node:fs'
const url=new URL(process.argv[2])
if(url.protocol!=='https:'||url.username||url.password)throw Error('Informe a URL HTTPS pública do EXE.')
mkdirSync('leve/public',{recursive:true})
cpSync('public','leve/public',{recursive:true,filter:p=>!p.endsWith('.exe')})
writeFileSync('leve/vercel.json',JSON.stringify({framework:null,outputDirectory:'public'}))
const page=readFileSync('public/index.html','utf8').replaceAll('download href="GL-AI-0.14.0-Setup.exe"',()=> 'href="'+url.href.replaceAll('&','&amp;')+'"')
writeFileSync('leve/public/index.html',page)
