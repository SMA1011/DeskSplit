import {build} from 'esbuild';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {resolve} from 'node:path';
const data=(name,type)=>'data:'+type+';base64,'+read('assets/'+name).toString('base64');
const icon=data('favicon.svg','image/svg+xml');
const css=read('app/globals.css','utf8').replace(/url\('\/(DMSans_[^']+.ttf)'\)/g,(_,file)=>"url('"+data(file,'font/ttf')+"')")
 + '\n@media print{body>#root{display:block!important}#root>:not(.printable){display:none!important}#root:not(:has(.printable)) main{display:block!important}}';
const out=await build({entryPoints:['app/main.tsx'],bundle:true,write:false,minify:true,jsx:'automatic',format:'iife',alias:{'@':resolve('.')},define:{'process.env.NODE_ENV':'"production"'},legalComments:'none'});
const js=out.outputFiles[0].text.replaceAll('ICON_DATA',icon).replaceAll('PDF_DATA',data('DeskSplit-Split-Fee-Training.pdf','application/pdf')).replace(/<\/script/gi,'<\\/script');
write('index.html',`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="referrer" content="no-referrer"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; font-src data:; style-src 'unsafe-inline'; script-src 'unsafe-inline'; base-uri 'none'; form-action 'none'"><title>DeskSplit | Recruiter commission calculator</title><link rel="icon" href="${icon}"><style>${css}</style></head><body><div id="root"></div><noscript>Enable JavaScript to run DeskSplit.</noscript><script>${js}</script></body></html>`);
write('THIRD-PARTY-NOTICES.txt',['react','react-dom','scheduler','lucide-react'].map(x=>x+'\n'+read('node_modules/'+x+'/LICENSE','utf8')).join('\n\n')+'\n\nDM Sans\n'+read('assets/OFL.txt','utf8'));
const notices=read('THIRD-PARTY-NOTICES.txt','utf8').replaceAll('--','- -');
write('index.html',read('index.html','utf8')+'\n<!-- Third-party notices\n'+notices+'\n-->');
