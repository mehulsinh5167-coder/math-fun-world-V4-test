
const $=id=>document.getElementById(id),gu=x=>(typeof x==='number'&&Number.isInteger(x)?x.toLocaleString('en-IN'):String(x)).replace(/\d/g,d=>'૦૧૨૩૪૫૬૭૮૯'[d]),r=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=r(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const names=['ફળોની ગણતરી','સંખ્યાક્રમ','સરવાળા','બાદબાકી','ગુણાકાર','ભાગાકાર','સ્થાનિક કિંમત','દુકાન','ઘડિયાળ','આકારો','પેટર્ન','અપૂર્ણાંક','માપન','પરિમિતિ અને ક્ષેત્રફળ','દશાંશ','સરેરાશ','તુલના','રંગો','અવયવ અને ગુણિત','પહેલાં અને પછી','સમ કે વિષમ','ખૂટતો સરવાળો','સાચું કે ખોટું','વસ્તુઓની વહેંચણી','નાની મોટી સંખ્યા'];const allowed=[[0,1,9,10,16,17],[0,1,2,3,9,10,16],[1,2,3,4,6,7,8,9,10,16],[1,2,3,4,5,6,7,8,9,12,16],[2,3,4,5,6,7,8,11,12,13,18],[2,3,4,5,6,7,8,11,12,13,14,15,18]];

[[19,24],[19,20,21,24],[19,20,21,22,24],[20,21,22,23,24],[20,21,22,23,24],[20,21,22,23,24]].forEach((a,i)=>allowed[i].push(...a));

names.push("દિશા ઓળખ","સમયનો તફાવત","નાણાંનો સરવાળો","લંબાઈની સરખામણી","ત્રણ સંખ્યાનો સરવાળો","બાકી સાથે ભાગાકાર","અપૂર્ણાંકની તુલના","સંખ્યા વિસ્તૃત સ્વરૂપ");
[[25],[25,28],[25,27,28,29],[26,27,28,29,32],[26,27,29,30,31,32],[26,27,29,30,31,32]].forEach((x,i)=>allowed[i].push(...x));
function make(k){let max=[5,10,50,100,500,1000][g]*(l+1),a=r(1,max),b=r(1,max),n=r(2,5+l),m=r(2,5+g+l),v='',p='',ans,opts,ex='';switch(k){case 0:ans=r(1,5+l*2);let fruit=['🍎','🍌','🍊','🍐','🍓','🥭'][r(0,5)];v=(fruit+' ').repeat(ans);p='કેટલાં ફળ છે?';break;case 1: a=r(1,Math.max(2,max-4));n=g<2?1:r(1,3+l);p=`${a}, ${a+n}, ?, ${a+3*n}`;ans=a+2*n;ex='દરેક વખતે '+n+' ઉમેરો.';break;case 2:p=`${a} + ${b} = ?`;ans=a+b;break;case 3:[a,b]=[Math.max(a,b),Math.min(a,b)];p=`${a} − ${b} = ?`;ans=a-b;break;case 4:p=`${n} × ${m} = ?`;ans=n*m;break;case 5:p=`${n*m} ÷ ${n} = ?`;ans=m;break;case 6:a=r(100,999);n=r(0,2);p=`${a} માં ${['એકમ','દસક','સો'][n]}ની સ્થાનિક કિંમત કેટલી?`;ans=Math.floor(a/10**n)%10*10**n;break;case 7:a=r(2,20)*5;b=r(1,a);p=`તમારી પાસે ₹${a} છે. ₹${b}ની વસ્તુ ખરીદી. કેટલા રૂપિયા બાકી?`;ans=a-b;break;case 8:a=r(1,12);v=['🕐','🕑','🕒','🕓','🕔','🕕','🕖','🕗','🕘','🕙','🕚','🕛'][a-1];p='કેટલા વાગ્યા છે?';ans=a;opts=shuffle([a,a%12+1,(a+1)%12+1,(a+2)%12+1]);break;case 9:opts=['વર્તુળ','ત્રિકોણ','ચોરસ','લંબચોરસ'];a=r(0,3);v=['●','▲','■','▬'][a];ans=opts[a];p='આ કયો આકાર છે?';if(r(0,1)){p='કયો આકાર દર્શાવ્યો છે?';}break;case 10:opts=['🔴','🔵','🟢','🟡'];a=r(0,3);b=(a+r(1,3))%4;v=`${opts[a]} ${opts[b]} ${opts[a]} ${opts[b]} ?`;ans=opts[a];p='પેટર્ન પૂર્ણ કરો';break;case 11:n=r(2,8);m=r(1,n-1);v='🟩'.repeat(m)+'⬜'.repeat(n-m);p='લીલો ભાગ દર્શાવતો અપૂર્ણાંક કયો?';ans=m+'/'+n;opts=[ans,(m===1?0:m-1)+'/'+n,n+'/'+m,m+'/'+(n+1)];break;case 12:a=r(1,10);b=r(0,2);p=`${a} ${['મીટર = કેટલા સેમી?','કિલોગ્રામ = કેટલા ગ્રામ?','લિટર = કેટલા મિલિલિટર?'][b]}`;ans=a*(b===0?100:1000);break;case 13:p=`લંબચોરસની લંબાઈ ${n} સેમી અને પહોળાઈ ${m} સેમી છે. ${l===0?'પરિમિતિ (સેમી)':'ક્ષેત્રફળ (ચો.સેમી)'} કેટલું?`;ans=l===0?2*(n+m):n*m;break;case 14:a=r(1,99);b=r(1,99);p=`${(a/10).toFixed(1)} + ${(b/10).toFixed(1)} = ?`;ans=(a+b)/10;opts=[ans,Math.round((ans+1)*10)/10,Math.round((ans+2)*10)/10,Math.round((ans+.1)*10)/10];break;case 15:a=r(3,30);b=r(1,a-1);p=`${a-b}, ${a}, ${a+b} ની સરેરાશ કેટલી?`;ans=a;break;case 16: p=`${a} ? ${b}`;ans=a>b?'>':a<b?'<':'=';opts=['>','<','='];break;case 17:opts=['લાલ','વાદળી','લીલો','પીળો'];a=r(0,3);v=['🔴','🔵','🟢','🟡'][a];ans=opts[a];p='આ કયો રંગ છે?';if(r(0,1)){v=v.repeat(r(2,4));p='આ બધા વર્તુળોનો રંગ કયો છે?';}break;case 18:p=`${n*m} એ નીચેની કઈ સંખ્યાનું ગુણિત છે?`;ans=n;opts=[n];for(let i=1;i<=3;i++)opts.push(n*m+i);break;
case 19: p=`${a} ની ${b%2?'પછીની':'પહેલાંની'} સંખ્યા કઈ?`;ans=a+(b%2?1:-1);break;
case 20:p=`${a} સમ છે કે વિષમ?`;opts=['સમ','વિષમ'];ans=opts[a%2];break;
case 21:p=`${a} + ? = ${a+b}`;ans=b;break;
case 22:p=`${a} + ${b} = ${a+b+(n%2?0:1)}`;opts=['સાચું','ખોટું'];ans=opts[n%2?0:1];break;
case 23:p=`${n*m} ફળ ${n} બાળકોમાં સરખાં વહેંચો. દરેકને કેટલાં?`;ans=m;break;
case 24:if(a===b)b++;p=`${a}, ${b} માંથી ${n%2?'મોટી':'નાની'} સંખ્યા પસંદ કરો`;opts=[a,b];ans=n%2?Math.max(a,b):Math.min(a,b);break;
case 25:a=r(0,3);opts=['ઉપર','જમણે','નીચે','ડાબે'];v=['⬆️','➡️','⬇️','⬅️'][a];p='તીર કઈ તરફ છે?';if(r(0,1)){v=v.repeat(r(2,4));p='બધાં તીર કઈ દિશામાં છે?';}ans=opts[a];break;
case 26:a=r(1,8);b=r(a+1,12);p=`${a} વાગ્યાથી ${b} વાગ્યા સુધી કેટલા કલાક?`;ans=b-a;break;
case 27:p=`₹${a} અને ₹${b} મળીને કેટલા રૂપિયા?`;ans=a+b;break;
case 28:a=r(1,30);b=a+r(1,20);p=`${a} સેમી અને ${b} સેમી માંથી વધુ લંબાઈ કઈ?`;ans=b;opts=[a,b];break;
case 29:p=`${a} + ${b} + ${n} = ?`;ans=a+b+n;break;
case 30:a=n*m+r(1,n-1);p=`${a} ÷ ${n} માં શેષ કેટલો?`;ans=a%n;break;
case 31:a=r(1,7);b=r(1,7);if(a===b)b++;p=`${a}/9 ? ${b}/9`;ans=a>b?'>':'<';opts=['>','<','='];break;
case 32:a=r(100,999);p=`${a} = ${Math.floor(a/100)*100} + ? + ${a%10}`;ans=Math.floor(a/10)%10*10;break;
}if(!opts){opts=[ans];let step=ans>100?10:1;for(let i=0;i<20&&opts.length<4;i++){let x=ans+r(-5,5)*step;if(x>=0&&!opts.includes(x))opts.push(x)}for(let i=1;opts.length<4;i++){let x=ans+i*step;if(!opts.includes(x))opts.push(x)}}return {p,v,ans,opts:shuffle([...new Set(opts)]),ex};}

// New generators are registered separately; existing topic IDs remain stable.
const extraNames=['ચિત્ર સરવાળો','ચિત્ર બાદબાકી','સમાન સરવાળો શોધો','ક્રમમાં ગોઠવો','ખૂટતો ગુણાકાર','ચોરસની પરિમિતિ','દશાંશ તુલના','સાચી સમીકરણ શોધો','પૈસાની ખરીદી','અપૂર્ણાંકનો ભાગ','ઘડિયાળ અડધો કલાક','સંખ્યા શબ્દોમાં','સમાન અપૂર્ણાંક','વજનનો સરવાળો','ગુણાકારની પેટર્ન','આકારની બાજુઓ'];
names.push(...extraNames);[[33,34,36,48],[33,34,35,36,44,48],[33,34,35,36,37,40,41,44,47,48],[35,36,37,38,40,41,43,44,46,47,48],[35,36,37,38,40,41,42,43,45,46,47,48],[35,36,37,38,39,40,41,42,43,45,46,47,48]].forEach((x,i)=>allowed[i].push(...x));
const baseMake=make;make=function(k){if(k<33)return baseMake(k);let a=r(1,5+g*3+l*2),b=r(2,5+g*2),p='',v='',ans,opts,ex='',order;switch(k){case 33:a=r(1,5+g);b=r(1,5+g);p='બંને જૂથમાં કુલ કેટલાં ફળ?';v='🍎'.repeat(a)+' + '+'🍎'.repeat(b);ans=a+b;break;case 34:a=r(2,9);b=r(1,a);p='કેટલાં ફળ બાકી?';v='🍊'.repeat(a)+' − '+'🍊'.repeat(b);ans=a-b;break;case 35:p=`${a}+${b} સાથે સમાન જવાબ ધરાવતું જોડકું શોધો`;let c=r(1,a+b-1);ans=`${c} + ${a+b-c}`;opts=[ans,...[1,2,3].map(i=>`${c} + ${a+b-c+i}`)];break;case 36:order=[a,a+b,a+b+r(1,8),a+b+9];p='નાનાથી મોટા ક્રમમાં ગોઠવો';v=shuffle(order).join('  •  ');ans=order.join(', ');break;case 37:p=`${a} × ? = ${a*b}`;ans=b;break;case 38:p=`ચોરસની બાજુ ${a} સેમી છે. પરિમિતિ કેટલી સેમી?`;ans=4*a;break;case 39:p=`${(a/10).toFixed(1)} ? ${(b/10).toFixed(1)}`;ans=a>b?'>':a<b?'<':'=';opts=['>','<','='];break;case 40:p=`કઈ સમીકરણ સાચી છે? (${a} અને ${b})`;ans=`${a}+${b}=${a+b}`;opts=[ans,...[1,2,3].map(i=>`${a}+${b}=${a+b+i}`)];break;case 41:p=`${a} પેન્સિલ, દરેક ₹${b}. કુલ કિંમત કેટલી?`;ans=a*b;break;case 42:p=`${a*b} નો 1/${b} ભાગ કેટલો?`;ans=a;break;case 43:a=r(1,12);p='ઘડિયાળમાં કેટલા વાગ્યા?';v=['🕜','🕝','🕞','🕟','🕠','🕡','🕢','🕣','🕤','🕥','🕦','🕧'][a-1];ans=a+':30';opts=[ans,(a%12+1)+':30',a+':00',a+':15'];break;case 44:a=r(1,10);p='સંખ્યાને શબ્દ સાથે જોડો: '+a;let words=['એક','બે','ત્રણ','ચાર','પાંચ','છ','સાત','આઠ','નવ','દસ'];ans=words[a-1];opts=[ans,...shuffle(words.filter(x=>x!==ans)).slice(0,3)];break;case 45:p=`1/${a+1} ને સમાન અપૂર્ણાંક કયો?`;ans=`2/${2*(a+1)}`;opts=[ans,`2/${2*a+1}`,`2/${2*a+3}`,`2/${2*a+4}`];break;case 46:p=`${a} કિગ્રા + ${b} કિગ્રા = કેટલા કિગ્રા?`;ans=a+b;break;case 47:p=`${a}, ${2*a}, ${3*a}, ?`;ans=4*a;break;case 48:{let shapes=[['▲',3],['■',4],['⬟',5],['⬢',6],['◆',4],['▬',4]];let shape=shapes[r(0,g<2?3:5)];p='આ આકારની કેટલી બાજુઓ છે?';[v,ans]=shape;break;}}if(!opts&&!order)opts=[ans,ans+1,ans+2,ans+3];return {p,v,ans,opts:shuffle(opts||[]),ex,order};};

const previousMake=make;
make=function(k){
 const q=previousMake(k); if(r(0,2)===0)return q;
 let cap=[5,10,50,100,500,1000][g]*(l+1),a=r(1,cap),b=r(1,cap),n=r(2,5+l),m=r(2,5+g+l),p,ans,ex='',v='';
 switch(k){
 case 0: ans=r(1,5+l*2);v=('⭐ ').repeat(ans);p='કેટલા તારા છે?';break;
 case 1: n=g<2?1:r(1,4+l);a=r(1,cap);p=`${a+3*n}, ${a+2*n}, ?, ${a}`;ans=a+n;break;
 case 2: if(r(0,1)){p=`${a} + ? = ${a+b}`;ans=b;}else{p=`એક જૂથમાં ${a} અને બીજા જૂથમાં ${b} વસ્તુઓ છે. કુલ કેટલી?`;ans=a+b;}break;
 case 3: if(r(0,1)){p=`${a+b} − ? = ${a}`;ans=b;}else{p=`${a+b} વસ્તુઓમાંથી ${b} આપી દીધી. કેટલી બાકી?`;ans=a;}break;
 case 4:p=`${n} જૂથમાં દરેકમાં ${m} વસ્તુ છે. કુલ કેટલી?`;ans=n*m;break;
 case 5:p=`${n*m} વસ્તુઓના ${m} વસ્તુવાળા કેટલા જૂથ બને?`;ans=n;break;
 case 6:a=r(100,999);n=r(0,2);p=`${a} માં ${['એકમ','દસક','સો'][n]}નો અંક કયો?`;ans=Math.floor(a/10**n)%10;break;
 case 7:p=`₹${a} અને ₹${b} ની બે વસ્તુ ખરીદી. કુલ ખર્ચ કેટલો?`;ans=a+b;break;
 case 12:a=r(1,10);p=`${a*100} સેમી = કેટલા મીટર?`;ans=a;break;
 case 13:p=`ચોરસની બાજુ ${n} સેમી છે. ${l===0?'પરિમિતિ (સેમી)':'ક્ષેત્રફળ (ચો.સેમી)'} કેટલી?`;ans=l===0?4*n:n*n;break;
 case 14:a=r(1,99);b=r(1,a);p=`${(a/10).toFixed(1)} − ${(b/10).toFixed(1)} = ?`;ans=(a-b)/10;break;
 case 15:a=r(2,30);b=r(1,a);p=`${a-b}, ${a+b} ની સરેરાશ કેટલી?`;ans=a;break;
 case 18:p=`${n*m} નો અવયવ કયો?`;ans=n;return {p,v,ans,opts:shuffle([n,n*m+1,n*m+2,n*m+3]),ex};
 case 29:p=`${a} + ? + ${n} = ${a+b+n}`;ans=b;break;
 case 30:p=`${n*m+r(1,n-1)} ÷ ${n} માં પૂર્ણ ભાગફળ કેટલું?`;ans=m;break;
 case 32:a=r(100,999);p=`${a} = ? + ${Math.floor(a/10)%10*10} + ${a%10}`;ans=Math.floor(a/100)*100;break;
 default:return q;
 }
 let step=k===14?.1:ans>100?10:1, opts=[ans];for(let i=1;opts.length<4;i++){let x=Math.round((ans+i*step)*10)/10;if(!opts.includes(x))opts.push(x)}return {p,v,ans,opts:shuffle(opts),ex};
};

// 4.4: bounded, topic-specific variants; existing topic IDs retained.
const old44=make;
make=function(k){
 let a=r(1,[5,10,50,100,500,1000][g]*(l+1)),b=r(1,[5,10,50,100,500,1000][g]*(l+1)),n=r(2,5+l),m=r(2,5+g+l),p,ans,v='',ex='',wrong=[];
 if(r(0,2)===0){switch(k){
 case 0: v='🍎'.repeat(n)+'🍐'.repeat(m);p='માત્ર સફરજન કેટલાં છે?';ans=n;wrong=[m,n+m,n-1];break;
 case 2:p=`? + ${b} = ${a+b}`;ans=a;wrong=[a+b,b,a-1];ex=`${a+b} − ${b} = ${a}`;break;
 case 3:p=`? − ${b} = ${a}`;ans=a+b;wrong=[a,b,Math.abs(a-b)];ex=`${a} + ${b} = ${ans}`;break;
 case 4:p=`? × ${m} = ${n*m}`;ans=n;wrong=[m,n*m,n+m];ex=`${n*m} ÷ ${m} = ${n}`;break;
 case 5:p=`${n*m} ÷ ? = ${m}`;ans=n;wrong=[m,n*m,n+m];break;
 case 7:p=`એક નોટબુકની કિંમત ₹${n} છે. ${m} નોટબુકની કુલ કિંમત કેટલી રૂપિયા?`;ans=n*m;wrong=[n+m,n*m+n,n*m-m];break;
 case 12:p=`${n*1000} ગ્રામ = કેટલા કિલોગ્રામ?`;ans=n;wrong=[n*10,n*100,n*1000];break;
 case 13:p=`ચોરસની પરિમિતિ ${4*n} સેમી છે. તેની એક બાજુ કેટલી સેમી?`;ans=n;wrong=[2*n,4*n,n*n];break;
 case 14:a=r(1,99);b=r(1,99);p=`${(a/10).toFixed(1)} + ? = ${((a+b)/10).toFixed(1)}`;ans=b/10;wrong=[a/10,(a+b)/10,b];break;
 case 15:p=`${a}, ${a+2}, ${a+4}, ${a+6} ની સરેરાશ કેટલી?`;ans=a+3;wrong=[a+2,a+4,4*a+12];break;
 case 19:p=`${a} અને ${a+2} વચ્ચે કઈ પૂર્ણ સંખ્યા છે?`;ans=a+1;wrong=[a,a+2,a+3];break;
 case 27:p=`₹${a+b} માંથી ₹${b} ખર્ચ્યા. કેટલા રૂપિયા બાકી?`;ans=a;wrong=[b,a+b,a+2*b];break;
 case 30:{let rem=r(1,n-1);p=`ભાજક ${n}, ભાગફળ ${m} અને શેષ ${rem} હોય તો ભાજ્ય કેટલું?`;ans=n*m+rem;wrong=[n*m,n*m-rem,n+m+rem];break;}
 case 38:p=`ચોરસની પરિમિતિ ${4*n} સેમી છે. બાજુ કેટલી સેમી?`;ans=n;wrong=[2*n,4*n,n*n];break;
 case 42:p=`${n*m} નો ${n-1}/${n} ભાગ કેટલો?`;ans=(n-1)*m;wrong=[m,n*m, (n-1)*n];break;
 case 46:p=`${n+m} કિગ્રામાંથી ${m} કિગ્રા વપરાયું. કેટલા કિગ્રા બાકી?`;ans=n;wrong=[m,n+m,n+2*m];break;
 }}
 if(p===undefined)return old44(k);
 let opts=[ans];for(const x of wrong)if(Number.isFinite(x)&&x>=0&&!opts.includes(x))opts.push(x);
 for(let i=1;opts.length<4;i++){let x=k===14?Math.round((ans+i/10)*10)/10:ans+i;if(!opts.includes(x))opts.push(x)}
 return {p,v,ans,opts:shuffle(opts.slice(0,4)),ex};
};


// 4.5: additional independently generated topics and explanatory feedback.
names.push('ચિત્રમાં ખૂટતી સંખ્યા','બે પગલાંનો કોયડો','બાકી રૂપિયા','સમય મિનિટમાં','ચોરસનું ક્ષેત્રફળ','અપૂર્ણાંક સરવાળો','દશાંશ ગુણાકાર','લઘુત્તમ સામાન્ય ગુણિત');
[[49],[49,50],[49,50,51],[50,51,52],[50,51,52,53,54,56],[50,51,52,53,54,55,56]].forEach((x,i)=>allowed[i].push(...x));
const prior450=make;
function choices450(ans,wrong,step=1){let out=[ans];for(const x of wrong)if(Number.isFinite(x)&&x>=0&&!out.includes(x))out.push(x);for(let i=1;out.length<4;i++){let x=Math.round((ans+i*step)*100)/100;if(!out.includes(x))out.push(x)}return shuffle(out.slice(0,4))}
function explain450(q,k){if(q.ex)return q.ex;let a=q.p.match(/\d+(?:\.\d+)?/g)?.map(Number)||[], z=q.ans, v=q.v;let rule=['ચિત્રમાં પૂછેલી વસ્તુઓ એક પછી એક ગણો.','બે નજીકની સંખ્યાનો તફાવત શોધીને ક્રમ પૂર્ણ કરો.','બંને સંખ્યાઓ જોડો; ખૂટતી સંખ્યા માટે કુલમાંથી જાણીતી સંખ્યા બાદ કરો.','મોટી સંખ્યામાંથી આપેલી સંખ્યા બાદ કરો; ખૂટતી શરૂઆત માટે સરવાળો કરો.','સમાન જૂથોની સંખ્યા અને દરેક જૂથની વસ્તુઓનો ગુણાકાર કરો.','કુલને દરેક જૂથની સંખ્યા વડે ભાગો; ખૂટતા ભાજક માટે કુલને ભાગફળ વડે ભાગો.','જમણી બાજુથી એકમ, દસક અને સો ઓળખો. સ્થાનકિંમત માટે અંકને તેના સ્થાનથી ગુણો.','કુલ ખર્ચ માટે સરવાળો અથવા ગુણાકાર કરો; બાકી રકમ માટે ખર્ચ બાદ કરો.','ઘડિયાળનો નાનો કાંટો કલાક બતાવે છે.','ચિત્રની બાજુઓ અને આકાર ધ્યાનથી જુઓ.','પુનરાવર્તિત રંગોનો ક્રમ જુઓ.','લીલા ભાગોની સંખ્યા અંશ અને કુલ ભાગોની સંખ્યા છેદ છે.','૧ મીટર = ૧૦૦ સેમી; ૧ કિગ્રા = ૧૦૦૦ ગ્રામ; ૧ લિટર = ૧૦૦૦ મિલિલિટર.','લંબચોરસની પરિમિતિ = ૨ × (લંબાઈ + પહોળાઈ); ક્ષેત્રફળ = લંબાઈ × પહોળાઈ. ચોરસ માટે પરિમિતિ = ૪ × બાજુ.','દશાંશ બિંદુ એકની નીચે એક રાખીને ગણતરી કરો.','સરેરાશ = બધી સંખ્યાનો સરવાળો ÷ સંખ્યાઓની સંખ્યા.','બંને સંખ્યાની કિંમત સરખાવો.','ચિત્રમાં દર્શાવેલો રંગ ઓળખો.','અવયવ વડે ભાગતાં શેષ શૂન્ય મળે છે.','પહેલાં માટે ૧ બાદ કરો, પછી માટે ૧ ઉમેરો.','એકમનો અંક ૦, ૨, ૪, ૬ કે ૮ હોય તો સમ, નહિતર વિષમ.','કુલમાંથી જાણીતી સંખ્યા બાદ કરો.','ડાબી બાજુનો સરવાળો કરીને જમણી બાજુ સાથે સરખાવો.','કુલ ફળને બાળકોની સંખ્યા વડે ભાગો.','સંખ્યાઓની કિંમત સરખાવો.','તીરની અણી જે તરફ છે તે દિશા જુઓ.','અંતિમ કલાકમાંથી શરૂઆતનો કલાક બાદ કરો.','રકમો જોડો અથવા ખર્ચ બાદ કરો.','બંને લંબાઈના અંક સરખાવો.','જાણીતી સંખ્યાઓ જોડો; ખૂટતી સંખ્યા માટે કુલમાંથી જાણીતી સંખ્યાઓ બાદ કરો.','ભાજ્ય = ભાજક × ભાગફળ + શેષ.','સમાન છેદ હોય ત્યારે અંશ સરખાવો.','સો, દસક અને એકમની સ્થાનકિંમત જોડો.','બંને જૂથના ફળ ગણો અને જોડો.','પહેલા જૂથમાંથી બીજા જૂથની સંખ્યા બાદ કરો.','બંને સરવાળાનું કુલ સમાન હોવું જોઈએ.','સૌથી નાની સંખ્યાથી શરૂ કરીને વધતા ક્રમમાં ગોઠવો.','ગુણાકારના જવાબને જાણીતા અવયવ વડે ભાગો.','ચોરસની પરિમિતિ = ૪ × બાજુ.','દશાંશના એકમ અને પછી દશાંશ સ્થાનો સરખાવો.','દરેક વિકલ્પની ગણતરી કરીને સમાનતા તપાસો.','વસ્તુઓની સંખ્યા × એક વસ્તુની કિંમત.','કુલને છેદ વડે ભાગીને અંશ વડે ગુણો.','મોટો કાંટો ૬ પર હોય એટલે ૩૦ મિનિટ.','અંકને તેના સંખ્યાવાચક શબ્દ સાથે જોડો.','અંશ અને છેદને સમાન સંખ્યા વડે ગુણો.','વજન જોડો અથવા વપરાયેલ વજન બાદ કરો.','દરેક વખતે સમાન સંખ્યા ઉમેરો.','આકારની સીધી બાજુઓ ગણો.'][k];
if(k===15&&a.length)rule=`(${a.join(' + ')}) ÷ ${a.length} = ${z}`;
if(k===41&&a.length===2)rule=`${a[0]} × ${a[1]} = ${z}`;
if(k===21&&a.length===2)rule=`${a[1]} − ${a[0]} = ${z}`;
if(k===26&&a.length===2)rule=`${a[1]} − ${a[0]} = ${z} કલાક`;
if(k===33||k===34){let groups=v.split(k===33?' + ':' − ').map(x=>Array.from(x).length);rule=`${groups[0]} ${k===33?'+':'−'} ${groups[1]} = ${z}`;}
if(k===13&&q.p.includes('ચોરસ')&&q.p.includes('ક્ષેત્રફળ'))rule='ચોરસનું ક્ષેત્રફળ = બાજુ × બાજુ.';
if(k===13&&q.p.includes('તેની એક બાજુ'))rule='બાજુ = પરિમિતિ ÷ ૪.';
return (rule||'પ્રશ્નમાં આપેલી માહિતી તપાસો.')+' જવાબ: '+z;}
make=function(k){if(k<49){let q=prior450(k);q.ex=explain450(q,k);if(typeof q.ans==='number'&&!q.order&&[2,3,4,5,7,13,21,23,29,37,38,41,42,46].includes(k)){let a=q.p.match(/\d+/g)?.map(Number)||[];let [x,y]=a;if(a.length>=2)q.opts=choices450(q.ans,[x+y,Math.abs(x-y),x*y,x,y,...q.opts.filter(v=>v!==q.ans)]);}return q;}
let a=r(2,5+g*2+l),b=r(2,6+l),c=r(1,4+l),p,v='',ans,ex,wrong=[],step=1;
switch(k){case 49:p='કુલ '+(a+b)+' તારા કરવા હજુ કેટલા તારા જોઈએ?';v='⭐ '.repeat(a);ans=b;ex=`${a+b} − ${a} = ${b}`;wrong=[a,a+b,b+1];break;
case 50:p=`${a+b} ફળ હતાં. ${b} આપ્યાં અને ${c} નવાં મળ્યાં. હવે કેટલાં?`;ans=a+c;ex=`${a+b} − ${b} + ${c} = ${ans}`;wrong=[a,a+b+c,a+b];break;
case 51:p=`${a} વસ્તુ, દરેક ₹${b}. ₹${a*b+c*5} આપ્યા. કેટલા રૂપિયા પાછા મળે?`;ans=c*5;ex=`ખર્ચ ${a} × ${b} = ${a*b}; બાકી ${a*b+c*5} − ${a*b} = ${ans}`;wrong=[a*b,a+b,c];break;
case 52:p=`${a} કલાક અને ${b*5} મિનિટ = કુલ કેટલી મિનિટ?`;ans=a*60+b*5;ex=`${a} × 60 + ${b*5} = ${ans}`;wrong=[a+b*5,a*60,a*100+b*5];break;
case 53:p=`ચોરસની બાજુ ${a} સેમી છે. ક્ષેત્રફળ કેટલા ચો.સેમી?`;ans=a*a;ex=`${a} × ${a} = ${ans}`;wrong=[4*a,2*a,a];break;
case 54:{let d=a+b+c; p=`${a}/${d} + ${b}/${d} = ? (છેદ બદલ્યા વગર)`;ans=`${a+b}/${d}`;ex=`સમાન છેદ રાખો: (${a} + ${b})/${d} = ${ans}`;return {p,v,ans,ex,opts:shuffle([ans,`${a+b}/${2*d}`,`${a}/${d}`,`${b+c+a}/${d}`])};}
case 55:p=`${(a/10).toFixed(1)} × ${b} = ?`;ans=a*b/10;step=.1;ex=`${a} × ${b} = ${a*b}; પછી 10 વડે ભાગો = ${ans}`;wrong=[a*b,(a+b)/10,a/10];break;
case 56:{let gcd=(x,y)=>y?gcd(y,x%y):x;ans=a*b/gcd(a,b);p=`${a} અને ${b} નો લ.સા.ગુ. કેટલો?`;ex=`બંને સંખ્યાથી નિઃશેષ ભાગી શકાય તેવી સૌથી નાની ધન સંખ્યા ${ans} છે.`;wrong=[a*b,a+b,Math.max(a,b)];break;}}
return {p,v,ans,ex,opts:choices450(ans,wrong,step)};};

const historyKey='math-v51-history';
let questionHistory={};try{questionHistory=JSON.parse(localStorage.getItem(historyKey)||'{}')||{}}catch(e){}
if(!questionHistory||typeof questionHistory!=="object"||Array.isArray(questionHistory))questionHistory={};
function signature(q,k){if(q.order)return q.p+'|'+q.order.join(',');let p=q.p;if(k===2||k===4){let a=p.match(/\d+/g);if(/^\d+\s*[+×]\s*\d+\s*=\s*\?$/.test(p)&&a&&a.length===2)p=a.map(Number).sort((a,b)=>a-b).join(k===2?'+':'×')}return p+'|'+q.v}
function fresh(k){let bucket=g+':'+k, old=Array.isArray(questionHistory[bucket])?questionHistory[bucket]:[], recent=new Set(old), candidates=new Map();for(let i=0;i<100;i++){let c=make(k),key=signature(c,k);candidates.set(key,c);if(!recent.has(key)&&!seen.has(key))break}let entries=[...candidates];let pick=entries.find(([key])=>!recent.has(key)&&!seen.has(key))||entries.find(([key])=>!seen.has(key));if(!pick){entries.sort((a,b)=>Number(seen.has(a[0]))-Number(seen.has(b[0]))||old.indexOf(a[0])-old.indexOf(b[0]));pick=entries[0]}let [key,c]=pick;seen.add(key);questionHistory[bucket]=[...old.filter(x=>x!==key),key].slice(-800);try{localStorage.setItem(historyKey,JSON.stringify(questionHistory))}catch(e){}return c}


// 4.6 generators: independent from existing 4.5 topics.
names.push('⚡ ચિત્ર ગણતરી','⚡ શબ્દમાંથી અંક','⚡ અંકમાંથી શબ્દ','🧩 આકૃતિ પેટર્ન','🧩 અંક પેટર્ન','🧩 મિશ્ર પેટર્ન','🕒 સમયગાળો','🕒 આગળ કે પાછળનો સમય');
const words460=['શૂન્ય','એક','બે','ત્રણ','ચાર','પાંચ','છ','સાત','આઠ','નવ','દસ','અગિયાર','બાર','તેર','ચૌદ','પંદર','સોળ','સત્તર','અઢાર','ઓગણીસ','વીસ','એકવીસ','બાવીસ','તેવીસ','ચોવીસ','પચ્ચીસ','છવ્વીસ','સત્તાવીસ','અઠ્ઠાવીસ','ઓગણત્રીસ','ત્રીસ','એકત્રીસ','બત્રીસ','તેત્રીસ','ચોત્રીસ','પાંત્રીસ','છત્રીસ','સાડત્રીસ','આડત્રીસ','ઓગણચાલીસ','ચાલીસ','એકતાલીસ','બેતાલીસ','ત્રેતાલીસ','ચુમ્માલીસ','પિસ્તાલીસ','છેતાલીસ','સુડતાલીસ','અડતાલીસ','ઓગણપચાસ','પચાસ'];
allowed.forEach((a,i)=>{for(const k of [8,10,60,61,62,...(i<=2?[57,58,59]:[]),...(i>=2?[63,64]:[])])if(!a.includes(k))a.push(k)});
const old460=make;
const fmt460=x=>`${Math.floor(x/60)%12||12}:${String(x%60).padStart(2,'0')}`;
function clockSvg460(x,legend=true){let h=Math.floor(x/60)%12,m=x%60, pt=(a,d)=>[170+Math.sin(a)*d,170-Math.cos(a)*d],line=(a,d,e,c,w)=>{let [x1,y1]=pt(a,d),[x2,y2]=pt(a,e);return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`};let s='<svg viewBox="0 0 340 340" role="img" aria-label="કાંટાવાળી ઘડિયાળ"><circle cx="170" cy="170" r="159" fill="white" stroke="#312e81" stroke-width="7"/>';for(let i=0;i<60;i++)s+=line(i*Math.PI/30,i%5?145:137,151,'#334155',i%5?1:3);for(let i=1;i<=12;i++){let [a,b]=pt(i*Math.PI/6,116);s+=`<text x="${a}" y="${b}" text-anchor="middle" dominant-baseline="central" font-size="30" font-weight="bold" fill="#172554">${gu(i)}</text>`}return s+line((h+m/60)*Math.PI/6,0,78,'#dc2626',12)+line(m*Math.PI/30,0,130,'#2563eb',8)+'<circle cx="170" cy="170" r="8" fill="#172554"/></svg>'+(legend?'<small>લાલ: કલાક • વાદળી: મિનિટ</small>':'')}
function opts460(a,pool){return shuffle([a,...shuffle([...new Set(pool)].filter(x=>x!==a)).slice(0,3)])}
make=function(k){let p,v='',ans,opts,ex,clock;const cap=[5,20,50,100,500,1000][g];if(k===57){ans=r(1,Math.min(cap,5+g*5+l*3));v=Array(ans).fill(['🍎','⭐','🐦','🌻','🦋'][r(0,4)]).join(' ');p='ચિત્રમાં દર્શાવેલી વસ્તુઓ ગણીને સાચી સંખ્યા પસંદ કરો.';opts=choices450(ans,[ans-1,ans+1,ans+2]);ex=`એક પછી એક ગણતાં ${ans} વસ્તુઓ મળે છે.`}
else if(k===58||k===59){let n=r(1,Math.min(50,[10,20,50][g]||50)),pool=Array.from({length:Math.min(50,[10,20,50][g]||50)},(_,i)=>i+1);p=k===58?'શબ્દનો સાચો અંક પસંદ કરો: '+words460[n]:'અંકનો સાચો શબ્દ પસંદ કરો: '+n;ans=k===58?n:words460[n];opts=opts460(ans,k===58?pool:pool.map(i=>words460[i]));ex=`${words460[n]} એટલે ${n}.`}
else if(k===10||k===60||k===62){let pool=k===10?['🔴','🔵','🟡','🟢']:k===60?['●','▲','■','◆']:['🔴','🟦','🔺','🟢'];let a=shuffle(pool),unit=l===0?[a[0],a[1]]:l===1?[a[0],a[0],a[1]]:[a[0],a[1],a[2]],seq=Array.from({length:unit.length*3},(_,i)=>unit[i%unit.length]),j=l?r(unit.length,seq.length-1):seq.length-1;ans=seq[j];seq[j]='?';p='પેટર્નમાં ખૂટતી વસ્તુ શોધો.';v=seq.join(' ');opts=shuffle(pool);ex='ફરી ફરી આવતો ક્રમ: '+unit.join(' ')}
else if(k===61){let step=r(1,g===0?2:2+g+l),dir=g>0&&l>0&&r(0,1)?-1:1,start=dir<0?r(0,cap)+step*5:r(0,Math.max(1,cap-step*4)),seq=Array.from({length:5},(_,i)=>start+dir*step*i),j=l?r(1,4):4;ans=seq[j];seq[j]='?';p='ખૂટતી સંખ્યા શોધો.';v=gu(seq.join(' → '));opts=choices450(ans,[ans-step,ans+step,ans+1]);ex=`દરેક વખતે ${step} ${dir===1?'ઉમેરો':'બાદ કરો'}.`}
else if(k===8||k===63||k===64){let steps=g===0?[60]:g===1?[60,30]:g===2?[60,30,15]:g===3?[15,10,5]:[5,2,1],step=steps[Math.min(l,steps.length-1)],x=r(0,720/step-1|0)*step;if(k===8){clock=x;p='ઘડિયાળમાં કેટલા વાગ્યા છે?';ans=fmt460(x);opts=opts460(ans,[fmt460((x+60)%720),fmt460((x+step)%720),fmt460((x+120)%720),fmt460((x+180)%720)]);ex=`કલાકનો કાંટો ${Math.floor(x/60)%12||12} પાસે અને મિનિટનો કાંટો ${x%60} મિનિટ બતાવે છે.`;v='clock:'+x}else{let delta=r(1,4+l)* (g===2?15:g===3?5:1),sign=k===64&&l>0&&r(0,1)?-1:1,y=(x+sign*delta+720)%720;if(k===63){p=`${fmt460(x)} થી ${fmt460(y)} સુધી (આગળ) કેટલી મિનિટ?`;ans=delta;opts=choices450(ans,[delta+5,delta-1,delta+15]);ex=`આગળ ગણતાં ${delta} મિનિટ થાય.`}else{p=`${fmt460(x)} થી ${delta} મિનિટ ${sign===1?'પછી':'પહેલાં'} કેટલા વાગશે?`;ans=fmt460(y);opts=opts460(ans,[fmt460((y+5)%720),fmt460((y+60)%720),fmt460((y+15)%720)]);ex=`${fmt460(x)} માં ${delta} મિનિટ ${sign===1?'ઉમેરતાં':'બાદ કરતાં'} ${ans} થાય.`}}}
else return old460(k);return {p,v,ans,opts,ex,clock};};
$('grade').innerHTML=['બાળવાટિકા',...Array.from({length:5},(_,i)=>'ધોરણ '+gu(i+1))].map((s,i)=>`<option value="${i}">${s}</option>`).join('');function topics(){$('topic').innerHTML='<option value="mix">મિશ્ર રમત</option>'+allowed[+$('grade').value].map(i=>`<option value="${i}">${names[i]}</option>`).join('')}$('grade').onchange=topics;topics();let count=0,score=0,locked=false,q,queue=[],seen=new Set(),g,l,t;
function show(){let k=queue[count%queue.length];q=fresh(k);locked=false;updateTeams();$('status').textContent=gu(count+1)+' / '+gu(total500)+'  •  ⭐ '+gu(score);$('bar').value=count;$('question').textContent=gu(q.p);$('visual').textContent=q.v;if(q.clock!==undefined)$('visual').innerHTML=clockSvg460(q.clock);if(q.twoClocks)$('visual').innerHTML=q.twoClocks.map((x,i)=>'<div class=clockpair><b>'+['શરૂઆત','અંત'][i]+'</b>'+clockSvg460(x,false)+'</div>').join('');$('feedback').textContent='';$('next').hidden=true;$('options').replaceChildren();if(q.setClock){renderSet461(q,k);return}if(q.order){renderOrder(q);return}q.opts.forEach(o=>{let btn=document.createElement('button');btn.textContent=gu(o);if(q.clockChoices){btn.dataset.answer=String(o);btn.innerHTML=clockSvg460(o,false);btn.setAttribute('aria-label','ઘડિયાળ વિકલ્પ '+gu(q.opts.indexOf(o)+1));}btn.onclick=()=>{if(locked)return;locked=true;recordAnswer(k,o===q.ans);if(o===q.ans){score++;awardTeam();}for(let x of $('options').children){x.disabled=true;if(q.clockChoices?x.dataset.answer===String(q.ans):x.textContent===gu(q.ans))x.classList.add('good')}if(o!==q.ans)btn.classList.add('bad');$('feedback').textContent=(o===q.ans?'🎉 શાબાશ! ':'સરસ પ્રયત્ન! સાચો જવાબ: '+gu(q.clockChoices?fmt460(q.ans):q.ans)+' • ')+gu(q.ex);$('next').hidden=false;$('status').textContent=gu(count+1)+' / '+gu(total500)+'  •  ⭐ '+gu(score);$('bar').value=count+1};$('options').append(btn)});if($('mode').value==='mix'&&!q.clockChoices&&!q.setClock&&typeof q.ans==='number'&&count%3===1){let buttons=[...$('options').children];$('options').replaceChildren();let input=document.createElement('input');input.type='text';input.inputMode='decimal';input.placeholder='જવાબ લખો';input.setAttribute('aria-label','જવાબ');let submit=document.createElement('button');submit.textContent='જવાબ તપાસો';submit.onclick=()=>{if(locked||!input.value.trim())return;let raw=input.value.trim().replace(/,/g,'').replace(/[૦-૯]/g,c=>'૦૧૨૩૪૫૬૭૮૯'.indexOf(c));if(!/^\d+(?:\.\d+)?$/.test(raw)){$('feedback').textContent='કૃપા કરીને સંખ્યા લખો.';return}let value=Number(raw);locked=true;recordAnswer(k,value===q.ans);if(value===q.ans){score++;awardTeam();}input.disabled=submit.disabled=true;$('feedback').textContent=(value===q.ans?'🎉 શાબાશ! ':'સાચો જવાબ: '+gu(q.ans)+' • ')+gu(q.ex);$('next').hidden=false;$('bar').value=count+1;$('status').textContent=gu(count+1)+' / '+gu(total500)+' • ⭐ '+gu(score)}; $('options').append(input,submit)}}
$('start').onclick=()=>{g=+$('grade').value;l=+$('level').value;t=$('topic').value;queue=t==='clockmix'?shuffle(clockGroups461[g]):t==='mix'?shuffle(allowed[g]):t.startsWith('world:')?shuffle(worldIds500(+t.split(':')[1],g)):[+t];queue=queue.filter(k=>k<74||types510(g,l).includes(k-74));if(!queue.length)queue=[74];count=score=0;resetTeams();seen.clear();$('result').hidden=true;$('play').hidden=false;show();$('play').scrollIntoView({behavior:'smooth'})};$('next').onclick=()=>{if(!locked)return;locked=false;if(++count<total500){show();return}$('play').hidden=true;$('result').hidden=false;let best=score;try{let key='math-v51-best-'+g+'-'+t+'-'+l+'-'+total500;best=Math.max(score,Number(localStorage.getItem(key)||0));localStorage.setItem(key,best)}catch(e){}$('result').innerHTML=`${teamResult()}<h2>🏆 રમત પૂર્ણ!</h2><p>સાચા જવાબ: ${gu(score)} / ${gu(total500)}</p><p>${score/total500>=.8?'⭐⭐⭐':score/total500>=.5?'⭐⭐':'⭐'} સરસ મહાવરો!</p><p>શ્રેષ્ઠ સ્કોર: ${gu(best)} / ${gu(total500)}</p><button onclick="document.getElementById('start').click()">ફરી રમો</button>`};
let teamScores=[0,0],sessionMode='home';
function resetTeams(){teamScores=[0,0];sessionMode=$('classmode').value;document.body.classList.toggle('classroom',sessionMode!=='home');}
function updateTeams(){ $('teams').hidden=sessionMode!=='team';$('teams').textContent='ટીમ A: '+gu(teamScores[0])+'  |  ટીમ B: '+gu(teamScores[1])+'  •  વારો: '+(count%2?'B':'A');}
function awardTeam(){if(sessionMode==='team'){teamScores[count%2]++;updateTeams();}}
function teamResult(){return sessionMode==='team'?`<h2>ટીમ A: ${gu(teamScores[0])} | ટીમ B: ${gu(teamScores[1])}</h2><p>${teamScores[0]===teamScores[1]?'બંને ટીમ સરખી!':'શાબાશ ટીમ '+(teamScores[0]>teamScores[1]?'A':'B')+'!'}</p>`:'';}
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else alert('બ્રાઉઝરમાં પૂર્ણ સ્ક્રીન ઉપલબ્ધ નથી.');}catch(e){alert('પૂર્ણ સ્ક્રીન ઉપલબ્ધ નથી.');}};


let reportData={};try{reportData=JSON.parse(localStorage.getItem('math-v51-report')||'{}')}catch(e){}
if(!reportData || typeof reportData!=='object' || Array.isArray(reportData))reportData={};
function renderReport(){let el=$('report');el.replaceChildren();let rows=Object.entries(reportData);if(!rows.length)el.textContent='હજુ મહાવરો નોંધાયો નથી.';for(let [key,v] of rows){if(!v || !Number.isFinite(v.correct)||!Number.isFinite(v.total))continue;let [grade,topic]=key.split(':').map(Number),p=document.createElement('p');p.textContent=(grade?'ધોરણ '+gu(grade):'બાળવાટિકા')+' • '+names[topic]+': '+gu(v.correct)+' / '+gu(v.total);el.append(p)}}
function recordAnswer(k,ok){let key=g+':'+k,v=reportData[key];if(!v||!Number.isFinite(v.total)||!Number.isFinite(v.correct))v={correct:0,total:0};v.total++;v.correct+=Number(ok);reportData[key]=v;try{localStorage.setItem('math-v51-report',JSON.stringify(reportData))}catch(e){}renderReport()}
renderReport();
function renderOrder(q){let chosen=[],box=$('options'),label=document.createElement('p');label.textContent='સંખ્યાઓને ક્રમમાં સ્પર્શ કરો';box.append(label);for(let n of shuffle(q.order)){let btn=document.createElement('button');btn.textContent=gu(n);btn.onclick=()=>{if(locked)return;chosen.push(n);btn.disabled=true;label.textContent=gu(chosen.join(' → '));if(chosen.length===q.order.length){locked=true;let ok=chosen.join(', ')===q.ans;recordAnswer(queue[count%queue.length],ok);if(ok){score++;awardTeam()}$('feedback').textContent=(ok?'🎉 શાબાશ! ':'સાચો ક્રમ: '+gu(q.ans)+' • ')+gu(q.ex);$('next').hidden=false;$('bar').value=count+1;$('status').textContent=gu(count+1)+' / '+gu(total500)+' • ⭐ '+gu(score)}};box.append(btn)}}

// Optional gentle timer: expiration does not lock answers or deduct points.
let timer460=null;const show450=show;show=function(){clearInterval(timer460);show450();let seconds=Number($('timer460').value),el=$('clock460');el.hidden=!seconds;if(!seconds)return;let end=Date.now()+seconds*1000;function tick(){if(locked||$('play').hidden){clearInterval(timer460);return}let left=Math.max(0,Math.ceil((end-Date.now())/1000));el.textContent=left?'⏱ '+gu(left)+' સેકન્ડ':'સમય પૂર્ણ — શાંતિથી જવાબ આપો.';if(!left)clearInterval(timer460)}tick();timer460=setInterval(tick,150)};

// 4.6.1: clock-only expansion; existing topics unchanged.
const clockOld461=make, wrap461=x=>(x%720+720)%720;
const timeTopics461=['ઘડિયાળ પસંદ કરો','કાંટા ગોઠવો','કાંટાની ઓળખ','શબ્દોમાં સમય','બે ઘડિયાળનો સમયગાળો','સમય રૂપાંતર','૨૪ કલાકનો સમય','જીવન આધારિત સમય','સમયપત્રક'];
names.push(...timeTopics461);names[8]='🕒 ઘડિયાળ વાંચો';
const clockGroups461=[[8,65,66,67],[8,65,66,67,68],[8,65,66,67,68,63,64,69],[8,65,66,68,63,64,69,70,72],[8,65,66,68,63,64,69,70,72,73],[8,65,66,68,63,64,69,70,71,72,73]];
clockGroups461.forEach((ks,i)=>ks.forEach(k=>{if(!allowed[i].includes(k))allowed[i].push(k)}));
const oldTopics461=topics;topics=function(){oldTopics461();let o=document.createElement('option');o.value='clockmix';o.textContent='🕒 સમયની દુનિયા – મિશ્ર પ્રશ્નો';$('topic').insertBefore(o,$('topic').children[1]||null)};$('grade').onchange=topics;topics();
make=function(k){if(![8,63,64,65,66,67,68,69,70,71,72,73].includes(k))return clockOld461(k);
let step=[[60,60,60],[60,30,30],[30,15,15],[15,5,5],[5,1,1],[5,1,1]][g][l],x=r(0,720/step-1)*step,delta=r(1,g<3?4:12)*(g<3?30:g===3?5:1),y=wrap461(x+delta),p='',v='',ans,opts,ex='',clock,clockChoices=false,setClock=false,twoClocks;
const uniqueTimes=z=>opts460(z,[wrap461(z+60),wrap461(z-60),wrap461(z+step),wrap461(z+180)]);const textOpts=z=>uniqueTimes(z).map(fmt460);const explain=z=>`${fmt460(z)} એટલે ${Math.floor(z/60)%12||12} કલાક અને ${z%60} મિનિટ.`;
if(k===8){clock=x;p='ઘડિયાળમાં કેટલા વાગ્યા છે?';ans=fmt460(x);opts=textOpts(x);ex=explain(x)}
else if(k===65){p=`${fmt460(x)} દર્શાવતી ઘડિયાળ પસંદ કરો.`;ans=x;opts=uniqueTimes(x);clockChoices=true;ex=explain(x)}
else if(k===66){p=`ઘડિયાળમાં ${fmt460(x)} ગોઠવો.`;ans=x;opts=uniqueTimes(x);setClock=true;ex=explain(x)}
else if(k===67){clock=x;let hour=!!r(0,1);p=hour?'કલાક દર્શાવતો કાંટો કયો?':'મિનિટ દર્શાવતો કાંટો કયો?';ans=hour?'લાલ ટૂંકો કાંટો':'વાદળી લાંબો કાંટો';opts=shuffle(['લાલ ટૂંકો કાંટો','વાદળી લાંબો કાંટો']);ex='ટૂંકો કાંટો કલાક અને લાંબો કાંટો મિનિટ દર્શાવે છે.'}
else if(k===68){let m=[0,30,...(g>=2?[15,45]:[])][r(0,g>=2?3:1)],hr=r(1,12);x=(hr%12)*60+m;let w=m===0?words460[hr]+' વાગ્યા':m===30?'સાડા '+words460[hr]:m===15?'સવા '+words460[hr]:'પોણા '+words460[hr%12+1];p=w+' એટલે કેટલા વાગ્યા?';ans=fmt460(x);opts=textOpts(x);ex=w+' એટલે '+ans+'.'}
else if(k===63||k===69){p=k===69?'બંને ઘડિયાળ વચ્ચે આગળ જતાં કેટલા મિનિટ?':`${fmt460(x)} થી ${fmt460(y)} સુધી આગળ જતાં કેટલી મિનિટ?`;if(k===69)twoClocks=[x,y];ans=delta;opts=choices450(ans,[ans+5,ans+15,ans-5]);ex=`${fmt460(x)} થી ${fmt460(y)} સુધી ${delta} મિનિટ.`}
else if(k===64||k===72){let sign=r(0,1)?1:-1;y=wrap461(x+sign*delta);p=k===72?`રમત ${fmt460(x)} વાગ્યે ${sign===1?'શરૂ':'પૂરી'} થાય છે. રમત ${delta} મિનિટ ચાલે તો ${sign===1?'પૂરી':'શરૂ'} ક્યારે થાય?`:`${fmt460(x)} થી ${delta} મિનિટ ${sign===1?'પછી':'પહેલાં'} કેટલા વાગશે?`;ans=fmt460(y);opts=textOpts(y);ex=`${delta} મિનિટ ${sign===1?'ઉમેરતાં':'બાદ કરતાં'} ${ans} થાય.`}
else if(k===70){let hr=r(1,5),m=r(0,11)*5;p=`${hr} કલાક ${m} મિનિટ એટલે કુલ કેટલી મિનિટ?`;ans=hr*60+m;opts=choices450(ans,[hr*100+m,hr+m,ans+60]);ex=`${hr} × 60 + ${m} = ${ans} મિનિટ.`}
else if(k===71){let hr=r(1,11),m=r(0,11)*5;p=`બપોર પછીના ${hr}:${String(m).padStart(2,'0')} ને 24 કલાકની પદ્ધતિમાં લખો.`;ans=`${hr+12}:${String(m).padStart(2,'0')}`;opts=shuffle([ans,`${hr}:${String(m).padStart(2,'0')}`,`${hr+11}:${String(m).padStart(2,'0')}`,`${hr+12}:${String((m+5)%60).padStart(2,'0')}`]);ex='બપોર પછીના કલાકમાં 12 ઉમેરો.'}
else {let a=r(7,10)*60+r(0,11)*5,b=a+delta;p=`બસ સવારે ${fmt460(a)} વાગ્યે ઉપડે અને ${fmt460(b)} વાગ્યે પહોંચે. મુસાફરી કેટલી મિનિટની?`;ans=delta;opts=choices450(ans,[ans+5,ans+15,ans-5]);ex=`પહોંચવાનો સમય − ઉપડવાનો સમય = ${delta} મિનિટ.`}
return {p,v:'',ans,opts,ex,clock,clockChoices,setClock,twoClocks,clockKey:[k,x,delta,p].join('|')};};
const sigOld461=signature;signature=function(q,k){return q.clockKey||sigOld461(q,k)};
function renderSet461(q,k){let box=$('options'),visual=$('visual'),hour=12,minute=0;function draw(){visual.innerHTML=clockSvg460((hour%12)*60+minute);label.textContent=gu(fmt460((hour%12)*60+minute))}let label=document.createElement('p');label.className='setlabel';for(let [name,max,initial,fn] of [['કલાક',12,12,v=>hour=v],['મિનિટ',59,0,v=>minute=v]]){let lab=document.createElement('label');lab.textContent=name;let input=document.createElement('input');input.type='range';input.min=name==='કલાક'?1:0;input.max=max;input.step=name==='કલાક'?1:([[60,60,60],[60,30,30],[30,15,15],[15,5,5],[5,1,1],[5,1,1]][g][l]);input.value=initial;input.oninput=()=>{fn(+input.value);draw()};lab.append(input);box.append(lab)}box.append(label);let btn=document.createElement('button');btn.textContent='સમય તપાસો';box.append(btn);btn.onclick=()=>{if(locked)return;locked=true;let ok=(hour%12)*60+minute===q.ans;recordAnswer(k,ok);if(ok){score++;awardTeam()}box.querySelectorAll('input,button').forEach(e=>e.disabled=true);$('feedback').textContent=(ok?'🎉 શાબાશ! ':'સાચો સમય: '+gu(fmt460(q.ans))+' • ')+gu(q.ex);$('next').hidden=false;$('bar').value=count+1;$('status').textContent=gu(count+1)+' / '+gu(total500)+' • ⭐ '+gu(score)};draw()}

// Version 5.0 presentation layer; original question generators retained.
let total500=10;
const palette500=['#fce7f3','#ffedd5','#dcfce7','#dbeafe','#ede9fe','#fef3c7'];
const worlds500=[['🔢','સંખ્યાની દુનિયા',[0,1,6,16,19,20,24,32,36,44,49]],['🧮','ગણતરીની દુનિયા',[2,3,4,5,21,22,23,29,30,33,34,35,37,40]],['🔺','આકારોની દુનિયા',[9,13,25,38,48,53]],['🧩','પેટર્નની દુનિયા',[10,17,47,60,61,62]],['🕒','સમયની દુનિયા',[8,26,43,52,63,64,65,66,67,68,69,70,71,72,73]],['⚡','ગણિત એક્સપ્રેસ',[57,58,59,2,3,4,5]],['💰','પૈસાની દુનિયા',[7,27,41,51]],['📏','માપનની દુનિયા',[12,28,46]],['🍕','અપૂર્ણાંકની દુનિયા',[11,14,31,39,42,45,54,55]],['🧠','બુદ્ધિની દુનિયા',[15,18,50,56]]];
function worldIds500(i,grade){return allowed[grade].filter(k=>worlds500[i][2].includes(k))}
function tile500(parent,icon,title,i,fn){let b=document.createElement('button');b.className='tile';b.style.background=palette500[i%6];let a=document.createElement('span');a.className='animal';a.textContent=icon;let s=document.createElement('span');s.textContent=title;b.append(a,s);b.onclick=fn;parent.append(b)}
function page500(id){for(let x of ['home500','world500','setup500','play','result'])$(x).hidden=x!==id;$(id).scrollIntoView({behavior:'smooth',block:'start'})}
function openWorld500(){let grade=+$('grade').value; $('worldTitle500').textContent=$('grade').selectedOptions[0].textContent+' • ગણિતની દુનિયા';let el=$('worlds500');el.replaceChildren();tile500(el,'🌈','તમામ વિષયોના મિશ્ર પ્રશ્નો',0,()=>setupWorld500(-1));worlds500.forEach((w,i)=>{if(worldIds500(i,grade).length)tile500(el,w[0],w[1],i,()=>setupWorld500(i))});page500('world500')}
function setupWorld500(i){topics();let el=$('topic');if(i>=0){el.replaceChildren();let ids=worldIds500(i,+$('grade').value);el.add(new Option('આ દુનિયાના મિશ્ર પ્રશ્નો','world:'+i));ids.forEach(k=>el.add(new Option(names[k],String(k))))}page500('setup500')}
['🐰','🐤','🦋','🐘','🐿️','🦚'].forEach((a,i)=>tile500($('grades500'),a,i?'ધોરણ '+gu(i):'બાળવાટિકા',i,()=>{$('grade').value=i;openWorld500()}));
$('grade').onchange=openWorld500;$('back500').onclick=()=>page500('home500');$('backWorld500').onclick=openWorld500;$('exit500').onclick=()=>{clearInterval(timer460);page500('home500')};
const start500=$('start').onclick;$('start').onclick=()=>{total500=Number($('count500').value);$('bar').max=total500;page500('play');start500()};
const next500=$('next').onclick;$('next').onclick=()=>{next500();if(!$('result').hidden){let garden=document.createElement('div');garden.id='garden500';garden.textContent='🌻'.repeat(score)+'🌱'.repeat(total500-score);$('result').prepend(garden);let b=document.createElement('button');b.textContent='મુખ્ય પેજ';b.onclick=()=>page500('home500');$('result').append(b);$('result').scrollIntoView({behavior:'smooth'})}};

// 5.1 number knowledge engine
const caps510=[[5,10,20],[20,50,100],[100,500,1000],[1000,5000,10000],[10000,50000,100000],[100000,1000000,10000000]];
const words510=[...words460,...'એકાવન બાવન ત્રેપન ચોપન પંચાવન છપ્પન સત્તાવન અઠ્ઠાવન ઓગણસાઠ સાઠ એકસઠ બાસઠ ત્રેસઠ ચોસઠ પાંસઠ છાસઠ સડસઠ અડસઠ ઓગણસિત્તેર સિત્તેર એકોતેર બોતેર ત્રોતેર ચુમોતેર પંચોતેર છોતેર સિત્યોતેર અઠ્યોતેર ઓગણાએંસી એંસી એક્યાસી બ્યાસી ત્ર્યાસી ચોર્યાસી પંચ્યાસી છ્યાસી સિત્યાસી અઠ્યાસી નેવ્યાસી નેવું એકાણું બાણું ત્રાણું ચોરાણું પંચાણું છન્નું સત્તાણું અઠ્ઠાણું નવ્વાણું'.split(' ')];
function word510(n){if(n<100)return words510[n];for(const [v,s] of [[10000000,'કરોડ'],[100000,'લાખ'],[1000,'હજાર'],[100,'સો']])if(n>=v)return word510(Math.floor(n/v))+' '+s+(n%v?' '+word510(n%v):'');}
const fmt510=n=>n.toLocaleString('en-IN');
const labels510=['અંક પરથી શબ્દ','શબ્દ પરથી અંક','ચિત્ર ગણતરી','ચિત્રનું જૂથ','પૂર્વગામી','અનુગામી','વચ્ચેની સંખ્યા','ચડતો ક્રમ','ઊતરતો ક્રમ','નાની સંખ્યા','મોટી સંખ્યા','સરખામણી','સમ કે વિષમ','મૂળ કિંમત','સ્થાનકિંમત','સ્થાન પરથી અંક','સ્થાનકિંમતનો તફાવત','વિસ્તૃત સ્વરૂપ','સંક્ષિપ્ત સ્વરૂપ','મોટી સંખ્યા રચના','નાની સંખ્યા રચના','શરત મુજબ સંખ્યા','અંકોની અદલાબદલી','અંદાજિત મૂલ્ય','સંખ્યા પદ્ધતિ'];
function types510(grade,level){let a=[0,1,4,5,6,9,10,11];if(grade<=2)a.push(2,3);if(level||grade>=1)a.push(7,8);if(grade>=1&&(level||grade>=2))a.push(13,14,15,17,18);if(grade>=2)a.push(12);if(grade>=1&&level===2||grade>=2&&level>=1||grade>=3)a.push(19,20);if(grade>=3&&level>=1)a.push(21,22,23);if(grade>=4&&level===2)a.push(16);if(grade===5&&level===2)a.push(24);return a;}
const old510=make, numberIds510=[0,1,6,16,19,20,24,32,36,44,49];
function gen510(type,grade,level){const cap=caps510[grade][level], min=grade>=2?Math.max(1,Math.floor(cap/10)):1;let n=r(min,cap),a=r(1,cap),p='',v='',ans,opts,ex='',order;const num=(x)=>fmt510(x), pick=(x,near=[])=>{let s=new Set([x,...near.filter(y=>Number.isInteger(y)&&y>=0&&y<=cap)]);for(let i=0;s.size<4;i++)s.add((x+i+1)%(cap+1));return shuffle([...s].slice(0,4));};const distinct=(k,lo=1,hi=cap)=>{let s=new Set();while(s.size<k)s.add(r(lo,hi));return [...s]};let ds=String(n).split('').map(Number), pos=r(0,ds.length-1), pow=10**(ds.length-1-pos), d=ds[pos];const places=['એકમ','દશક','સો','હજાર','દસ હજાર','લાખ','દસ લાખ','કરોડ'];
 switch(type){case 0:case 1:{let ns=pick(n,[n-1,n+1,n+10]);p=type===0?num(n)+'ને શબ્દોમાં કેવી રીતે લખાય?':word510(n)+'ને અંકોમાં કેવી રીતે લખાય?';ans=type===0?word510(n):n;opts=type===0?ns.map(word510):ns;ex=word510(n)+' એટલે '+num(n)+'.';break;}
 case 2:case 3:{n=r(1,Math.min(cap,grade===2?30:20));let icon=['🍎','🌸','⭐','🦋'][r(0,3)];ans=type===2?n:icon.repeat(n);p=type===2?'ચિત્રમાં દર્શાવેલી વસ્તુઓ ગણીને સાચી સંખ્યા પસંદ કરો.':num(n)+' વસ્તુઓ ધરાવતું જૂથ પસંદ કરો.';if(type===2)v=icon.repeat(n);opts=pick(n,[n-1,n+1,n+2]);if(type===3)opts=opts.map(x=>icon.repeat(x)||'ખાલી જૂથ');ex='એક પછી એક ગણતાં '+n+' વસ્તુઓ થાય છે.';break;}
 case 4:case 5:case 6:n=r(2,cap-1);ans=type===4?n-1:type===5?n+1:n;p=type===4?num(n)+' પહેલાં તરત કઈ સંખ્યા આવે?':type===5?num(n)+' પછી તરત કઈ સંખ્યા આવે?':num(n-1)+' અને '+num(n+1)+' વચ્ચે કઈ સંખ્યા આવે?';opts=pick(ans,[n,n-1,n+1]);ex=type===4?n+' − 1 = '+ans:type===5?n+' + 1 = '+ans:(n-1)+', '+n+', '+(n+1);break;
 case 7:case 8:order=distinct(Math.min(cap,3+level)).sort((a,b)=>type===7?a-b:b-a);ans=order.join(', ');p=type===7?'સૌથી નાનીથી સૌથી મોટી સંખ્યા સુધી ક્રમમાં ગોઠવો.':'સૌથી મોટીથી સૌથી નાની સંખ્યા સુધી ક્રમમાં ગોઠવો.';ex='યોગ્ય ક્રમ: '+ans;break;
 case 9:case 10:opts=shuffle(distinct(4));ans=(type===9?Math.min:Math.max)(...opts);p=type===9?'સૌથી નાની સંખ્યા કઈ?':'સૌથી મોટી સંખ્યા કઈ?';ex='આપેલા વિકલ્પોમાં '+num(ans)+(type===9?' સૌથી નાની છે.':' સૌથી મોટી છે.');break;
 case 11:if(r(0,3)===0)a=n;p=num(n)+' અને '+num(a)+' વચ્ચે યોગ્ય નિશાની પસંદ કરો.';ans=n<a?'<':n>a?'>':'=';opts=shuffle(['<','>','=']);ex=num(n)+' '+ans+' '+num(a);break;
 case 12:p=num(n)+' સમ સંખ્યા છે કે વિષમ સંખ્યા?';ans=n%2?'વિષમ':'સમ';opts=shuffle(['સમ','વિષમ']);ex='એકમનો અંક '+n%10+' છે. ૦, ૨, ૪, ૬, ૮ એકમના અંક હોય તો સંખ્યા સમ હોય છે; અન્યથા વિષમ. તેથી આ સંખ્યા '+ans+' છે.';break;
 case 13:case 14:case 15:{let place=places[ds.length-1-pos];p=num(n)+'માં '+place+'ના સ્થાને '+(type===15?'કયો અંક છે?':type===13?'રહેલા અંકની મૂળ કિંમત કેટલી છે?':'રહેલા અંકની સ્થાનકિંમત કેટલી છે?');ans=type===14?d*pow:d;if(type===15){opts=shuffle([...new Set([d,(d+1)%10,(d+9)%10,(d+2)%10])]);}else opts=pick(ans,[d,d*pow,d*pow*10,Math.floor(d*pow/10)]);ex=place+'ના સ્થાને '+d+' અંક છે. '+(type===14?'સ્થાનકિંમત = '+d+' × '+num(pow)+' = '+num(ans):type===13?'મૂળ કિંમત એટલે અંકનું પોતાનું મૂલ્ય. તેથી મૂળ કિંમત '+d+' છે.':'તેથી સાચો અંક '+d+' છે.');break;}
 case 16:{let j=(pos+1)%ds.length,b=ds[j]*10**(ds.length-1-j);ans=Math.abs(d*pow-b);p=num(n)+'માં '+places[ds.length-1-pos]+' અને '+places[ds.length-1-j]+'ની સ્થાનકિંમતનો તફાવત કેટલો?';opts=pick(ans,[d*pow,b,d*pow+b]);ex=Math.max(d*pow,b)+' − '+Math.min(d*pow,b)+' = '+ans;break;}
 case 17:case 18:{const expand=x=>String(x).split('').map((d,i,a)=>Number(d)*10**(a.length-i-1)).filter(Boolean).join(' + ');let ns=pick(n,[n+1,n-1,n+10]);if(type===17){p=num(n)+'નું વિસ્તૃત સ્વરૂપ કયું છે?';ans=expand(n);opts=ns.map(x=>expand(x)||'0');}else{p=expand(n)+' = ?';ans=n;opts=ns;}ex=expand(n)+' = '+num(n);break;}
 case 19:case 20:case 21:case 22:{let len=Math.min(String(cap).length-1,grade+1,level+2);len=Math.max(2,len);let top=Math.min(cap,10**len-1);n=r(10**(len-1),top);ds=String(n).split('').map(Number);let sorted=[...ds].sort((a,b)=>a-b), first=sorted.findIndex(x=>x!==0);[sorted[0],sorted[first]]=[sorted[first],sorted[0]];let small=Number(sorted.join('')),big=Number([...ds].sort((a,b)=>b-a).join(''));if(type===22){let x=[...ds];[x[0],x[x.length-1]]=[x[x.length-1],x[0]];ans=Number(x.join(''));p=num(n)+'ના પ્રથમ અને છેલ્લા અંકની અદલાબદલી કરતાં કઈ સંખ્યા મળે?';}else if(type===21){ans=big-small;p=ds.join(', ')+' વડે દરેક અંક એક વખત વાપરી બનેલી સૌથી મોટી અને નાની સંખ્યાનો તફાવત કેટલો?';}else{ans=type===19?big:small;p=ds.join(', ')+' વડે દરેક અંક એક વખત વાપરી '+(type===19?'સૌથી મોટી':'સૌથી નાની')+' '+len+' અંકની સંખ્યા બનાવો.';}opts=pick(ans,[small,big,n]);ex=type===21?big+' − '+small+' = '+ans:'યોગ્ય અંક ગોઠવણીથી '+num(ans)+' મળે છે.';break;}
 case 23:{let unit=10**r(1,Math.max(1,String(cap).length-2));ans=Math.round(n/unit)*unit;p=num(n)+'ને નજીકના '+num(unit)+'ના ગુણિત સુધી પૂર્ણાંકિત કરો.';opts=pick(ans,[ans-unit,ans+unit,n]);ex='નજીકનો '+unit+' નો ગુણિત '+num(ans)+' છે; બરાબર મધ્યે હોય તો ઉપરનો ગુણિત.';break;}
 case 24:n=r(1,10);ans=n*1000000;p=n+' મિલિયન એટલે કેટલી સંખ્યા?';opts=pick(ans,[n*100000,n*10000,n*1000]);ex='1 મિલિયન = 10 લાખ. '+n+' મિલિયન = '+num(ans);break;
 }const formatText=t=>t.replace(/(^|[^\d,])(\d{4,})(?![\d,])/g,(_,prefix,x)=>prefix+num(Number(x)));return {p:formatText(p),v,ans,opts,ex:formatText(ex),order};}
let mix510=false;const make510=make;make=function(k){if([57,58,59].includes(k))return gen510(k===57?2:k===58?1:0,g,l);if(k>=74&&k<99||numberIds510.includes(k)){let level=l,types=types510(g,level),type=k>=74?k-74:types[r(0,types.length-1)];if(!types.includes(type))type=types[r(0,types.length-1)];return gen510(type,g,level);}return make510(k);};

labels510.forEach(x=>names.push(x));
for(let grade=0;grade<6;grade++){allowed[grade]=allowed[grade].filter(k=>!numberIds510.includes(k));allowed[grade].push(...[...new Set([0,1,2].flatMap(level=>types510(grade,level)))].map(x=>74+x));}worlds500[0][2]=Array.from({length:25},(_,i)=>74+i);
const setup510=setupWorld500;setupWorld500=function(i){setup510(i);filter510();};
function filter510(){let el=$('topic'),level=+$('level').value,grade=+$('grade').value;for(let o of Array.from(el.options)){let k=Number(o.value);if(k>=74&&k<99)o.hidden=!types510(grade,level).includes(k-74);}if(el.selectedOptions[0]?.hidden)el.selectedIndex=0;}
$('level').onchange=filter510;
const start510=$('start').onclick;$('start').onclick=()=>{start510();};

// 5.2 calculation engine; independent of number knowledge.
const calcIds520=[2,3,4,5,21,22,23,29,30,33,34,35,37,40];
function calc520(k,grade,level){
 const cap=caps510[grade][level], round=level===0?Math.random()<.8:level===1?Math.random()<.4:Math.random()<.2;
 const unit=round?10**Math.max(0,Math.floor(Math.log10(cap/5))):1;
 const op=[3,34].includes(k)?1:[4,37].includes(k)?2:[5,23,30].includes(k)?3:0;
 let a,b,c,ans,p,ex,v='',opts, remainder=0;
 const f=fmt510, max=Math.max(2,Math.floor(cap/unit));
 if(op===0||op===1){a=r(1,Math.max(1,Math.floor(max/2)))*unit;b=r(0,Math.max(1,Math.floor(max/2)))*unit;if(op===1&&b>a)[a,b]=[b,a];ans=op===0?a+b:a-b;}
 else if(op===2){b=r(2,grade<=1?3:grade===2?9:grade===3?12:level===2?99:12);let u=round?10**Math.max(0,Math.floor(Math.log10(cap/b/2))):1;a=r(1,Math.max(1,Math.floor(cap/b/u)))*u;ans=a*b;}
 else {b=r(2,grade<=1?4:grade<=3?9:level===2?25:12);b=Math.min(b,cap);let u=round?10**Math.max(0,Math.floor(Math.log10(cap/b/2))):1;ans=r(1,Math.max(1,Math.floor(cap/b/u)))*u;a=ans*b;if(k===30&&level>0&&a<cap){remainder=r(1,Math.min(b-1,cap-a));a+=remainder;}}
 let sym=['+','−','×','÷'][op];p=`${f(a)} ${sym} ${f(b)} = ?`;ex=`${f(a)} ${sym} ${f(b)} = ${f(ans)}.`;
 if(op===3)ex=`${f(b)} × ${f(ans)} = ${f(a-remainder)}${remainder?' અને શેષ '+f(remainder):''}.`;
 if(k===21||k===37){let result=ans;ans=b;p=`${f(a)} ${sym} ? = ${f(result)}`;ex=`${f(result)} ${op===2?'÷':'−'} ${f(a)} = ${f(ans)}.`;}
 if(k===29){c=r(0,Math.max(0,Math.floor((cap-ans)/unit)))*unit;ans+=c;p=`${f(a)} + ${f(b)} + ${f(c)} = ?`;ex=`${f(a+b)} + ${f(c)} = ${f(ans)}.`;}
 if(k===30){p=`${f(a)}ને ${f(b)} વડે ભાગતાં ભાગફળ કેટલું મળે?`;ex+=` ભાગફળ ${f(ans)} અને શેષ ${f(remainder)} છે.`;}
 if(k===23||op===3&&grade<2){p=`${f(a)} ફળ ${f(b)} બાળકોમાં સરખાં વહેંચતાં દરેકને કેટલાં ફળ મળે?`;}
 if(k===33||k===34){if(a+b<=24){v='🍎'.repeat(a)+'  '+sym+'  '+'🍎'.repeat(b);p=op===0?'બંને જૂથમાં કુલ કેટલાં ફળ છે?':'પહેલા જૂથમાંથી બીજા જૂથ જેટલાં ફળ દૂર કરતાં કેટલાં બાકી રહે?';}else p=op===0?`એક પેટીમાં ${f(a)} અને બીજી પેટીમાં ${f(b)} ફળ છે. કુલ કેટલાં ફળ છે?`:`${f(a)} ફળમાંથી ${f(b)} ફળ વહેંચ્યાં. કેટલાં બાકી રહ્યાં?`;}
 if(k===22||k===35||k===40){p=`${f(a)} + ${f(b)} = ${f(ans)}. ખાલી જગ્યામાં કઈ સંખ્યા આવે: ${f(a)} + ? = ${f(ans)}?`;ex=`${f(ans)} − ${f(a)} = ${f(b)}.`;ans=b;}
 if(op===2&&grade<2){p=`${f(b)} સરખાં જૂથ છે. દરેકમાં ${f(a)} વસ્તુ છે. કુલ કેટલી વસ્તુ છે?`;if(a*b<=20)v=Array.from({length:b},()=> '🍎'.repeat(a)).join(' | ');}
 let candidates=[ans,ans+unit,ans-unit,ans+1,ans-1,a,b,Math.abs(a-b),a+b];let s=new Set(candidates.filter(x=>Number.isInteger(x)&&x>=0&&x<=cap));for(let i=0;s.size<4;i++)s.add(i);opts=shuffle([...s].slice(0,4));return {p,v,ans,opts,ex};
}
const prior520=make;make=function(k){return calcIds520.includes(k)?calc520(k,g,l):prior520(k)};
for(let grade=0;grade<6;grade++){for(let k of (grade<2?[2,3,4,23]:[2,3,4,5,23]))if(!allowed[grade].includes(k))allowed[grade].push(k);}
