
const historyKey='math-v2-history';
let history={};try{history=JSON.parse(localStorage.getItem(historyKey)||'{}')||{}}catch(e){}
function signature(q,k){let p=q.p;if(k===2||k===4){let a=p.match(/\d+/g);if(a&&a.length===2)p=a.map(Number).sort((a,b)=>a-b).join(k===2?'+':'×')}return p+'|'+q.v}
function fresh(k){let bucket=g+':'+k, old=new Set(history[bucket]||[]), candidate, key;for(let i=0;i<400;i++){candidate=make(k);key=signature(candidate,k);if(!old.has(key)&&!seen.has(key))break;candidate=null}if(!candidate){for(let i=0;i<400;i++){candidate=make(k);key=signature(candidate,k);if(!seen.has(key))break;candidate=null}if(!candidate){candidate=make(k);key=signature(candidate,k)}old.clear()}old.add(key);seen.add(key);history[bucket]=[...old];try{localStorage.setItem(historyKey,JSON.stringify(history))}catch(e){}return candidate}
