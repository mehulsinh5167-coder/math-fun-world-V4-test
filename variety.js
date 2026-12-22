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
