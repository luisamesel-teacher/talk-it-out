#!/usr/bin/env node
/* Etiquetas das perguntas dos jogos. Fonte: points.json (pontos) + labels.tsv (pergunta → ponto).
   node tools/labels/build.js  → regrava o bloco QL-DATA em draft-k3x9q/index.html e arcade/index.html
   Depois: node tools/labels/check.js (precisa do playwright) → perguntas sem etiqueta, lições sem ponto, poços curtos. */
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..','..');
const P=JSON.parse(fs.readFileSync(path.join(__dirname,'points.json'),'utf8'));
const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0).toString(36)};
const key=s=>s.split('|').slice(0,2).join('|');
const by={},seen={};let n=0;
fs.readFileSync(path.join(__dirname,'labels.tsv'),'utf8').split('\n').slice(1).filter(Boolean).forEach((l,i)=>{const [lab,,q]=l.split('\t');if(!P.points[lab])throw Error('linha '+(i+2)+': etiqueta desconhecida '+lab);const k=key(q),h=hash(k);if(seen[h]&&seen[h]!==k)throw Error('hash repetido: '+k+' × '+seen[h]);if(seen[h])return;seen[h]=k;(by[lab]=by[lab]||[]).push(h);n++});
const N={};for(const k in P.points)N[k]=P.points[k][0];
const D='/*QL-DATA*/var QLD='+JSON.stringify({n:N,t:P.titles,u:P.neutral,q:Object.keys(by).map(k=>k+':'+by[k].join(' ')).join(';')}).replace(/<\//g,'<\\/')+';/*QL-END*/';
for(const d of ['draft-k3x9q','arcade']){const f=path.join(root,d,'index.html');let t=fs.readFileSync(f,'utf8');const a=t.indexOf('/*QL-DATA*/'),b=t.indexOf('/*QL-END*/');if(a<0||b<0)throw Error('bloco QL-DATA não encontrado em '+f);fs.writeFileSync(f,t.slice(0,a)+D+t.slice(b+10))}
console.log(n+' perguntas etiquetadas, '+Object.keys(by).length+' pontos, '+Math.round(D.length/1024)+' KB por arquivo');
