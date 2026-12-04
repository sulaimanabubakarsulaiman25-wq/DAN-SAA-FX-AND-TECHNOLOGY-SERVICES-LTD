(function(root){
'use strict';
const markets={XAU:'Gold',NQ:'Nasdaq-100',DXY:'Dollar Index'};
const keys=Object.keys(markets),fmt=new Intl.NumberFormat('en-NG');
const signed=n=>(n>0?'+':'')+fmt.format(n);
const amount=(v,label)=>{if(v===''||v==null||!/^[0-9]+$/.test(String(v))||!Number.isSafeInteger(Number(v)))throw Error('Enter a whole, non-negative number for '+label+'.');return Number(v);};
const validDate=d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&!Number.isNaN(Date.parse(d))&&new Date(d).toISOString().slice(0,10)===d;
const clean=(x,n)=>typeof x==='string'?x.trim().slice(0,n):'';
function validate(x){if(!x||x.schema!==1)throw Error('Unsupported report format.'); if(!validDate(x.reportDate)||!validDate(x.positionsDate)||!validDate(x.previousDate)||!(x.previousDate<x.positionsDate&&x.positionsDate<=x.reportDate)) throw Error('Set valid dates in order: prior positions, current positions, then report date.');
let source;try{source=new URL(x.source);if(source.protocol!=='https:'||source.username||source.password)throw Error();}catch{throw Error('Enter a valid HTTPS link to the source.');}
const positions={};for(const k of keys){const p=x.positions?.[k];if(!p)throw Error('Missing market '+k+'.');const series=clean(p.series,100);if(!series)throw Error('Enter the futures series used for '+k+'.');positions[k]={series,notes:clean(p.notes,500)};for(const a of ['long','short','previousLong','previousShort'])positions[k][a]=amount(p[a],k+' '+a);}
return {schema:1,reportDate:x.reportDate,positionsDate:x.positionsDate,previousDate:x.previousDate,source:source.href,positions};}
const calculate=p=>({net:p.long-p.short,longChange:p.long-p.previousLong,shortChange:p.short-p.previousShort,netChange:(p.long-p.short)-(p.previousLong-p.previousShort)});
const el=(tag,txt,cls)=>{const n=document.createElement(tag);if(txt!=null)n.textContent=txt;if(cls)n.className=cls;return n;};
const date=d=>new Intl.DateTimeFormat('en-NG',{timeZone:'UTC',dateStyle:'long'}).format(new Date(d+'T00:00:00Z'));
function render(root,r,label){const hdr=el('header');const eyebrow=el('p','DAN SA’A FX / RESEARCH DESK','eyebrow');hdr.append(eyebrow,el('h2','Weekly COT Analysis'),el('p','Report '+date(r.reportDate)+' · Positions '+date(r.positionsDate)),el('p','Compared with '+date(r.previousDate)+' · Non-commercial futures positions only','muted'));if(label)hdr.append(el('p',label,'muted'));
const cards=el('div',null,'cards report-cards');for(const k of keys){const p=r.positions[k],c=calculate(p),card=el('div',markets[k]+' · '+k,'card');card.append(el('strong',signed(c.net)),el('span','Weekly change '+signed(c.netChange),c.netChange<0?'delta':'muted'));cards.append(card);}
const section=el('section');section.append(el('h3','Position breakdown'));const wrap=el('div',null,'table'),table=el('table'),thead=el('thead'),row=el('tr');for(const k of ['Contracts',...keys]){const th=el('th',k);th.scope='col';row.append(th);}thead.append(row);table.append(thead);const tbody=el('tbody');
for(const [key,name,highlight] of [['long','Long'],['short','Short'],['net','Net',1],['longChange','Long change'],['shortChange','Short change'],['netChange','Net change',1]]){const tr=el('tr',null,highlight?'em':'');const th=el('th',name);th.scope='row';tr.append(th);for(const k of keys){const p=r.positions[k];tr.append(el('td',['long','short'].includes(key)?fmt.format(p[key]):signed(calculate(p)[key])));}tbody.append(tr);}table.append(tbody);wrap.append(table);section.append(wrap,el('h3','Market notes'));const ul=el('ul');for(const k of keys){const p=r.positions[k];ul.append(el('li',k+' · '+p.series+(p.notes?': '+p.notes:'')));}section.append(ul);const foot=el('p',null,'muted'),a=el('a','Source report');a.href=r.source;a.target='_blank';a.rel='noopener noreferrer';foot.append(a,document.createTextNode(' · Historical positioning, not a trade signal.'));root.replaceChildren(hdr,cards,section,foot);}
const api={markets,keys,validate,calculate,signed,render}; if(typeof module==='object'&&module.exports)module.exports=api;else root.DanCOT=api;
})(typeof globalThis!=='undefined'?globalThis:this);
