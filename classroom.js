let teamScores=[0,0],sessionMode='home';
function resetTeams(){teamScores=[0,0];sessionMode=$('classmode').value;document.body.classList.toggle('classroom',sessionMode!=='home');}
function updateTeams(){ $('teams').hidden=sessionMode!=='team';$('teams').textContent='ટીમ A: '+gu(teamScores[0])+'  |  ટીમ B: '+gu(teamScores[1])+'  •  વારો: '+(count%2?'B':'A');}
function awardTeam(){if(sessionMode==='team'){teamScores[count%2]++;updateTeams();}}
function teamResult(){return sessionMode==='team'?`<h2>ટીમ A: ${gu(teamScores[0])} | ટીમ B: ${gu(teamScores[1])}</h2><p>${teamScores[0]===teamScores[1]?'બંને ટીમ સરખી!':'શાબાશ ટીમ '+(teamScores[0]>teamScores[1]?'A':'B')+'!'}</p>`:'';}
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else alert('બ્રાઉઝરમાં પૂર્ણ સ્ક્રીન ઉપલબ્ધ નથી.');}catch(e){alert('પૂર્ણ સ્ક્રીન ઉપલબ્ધ નથી.');}};
if('serviceWorker' in navigator && location.protocol==='https:')navigator.serviceWorker.register('./sw.js').catch(()=>{});
