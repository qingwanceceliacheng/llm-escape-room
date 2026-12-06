export function pageLocation(s){return {page:s.page,current:s.current};}
export function recordNavigation(s,previous){s.navigationHistory??=[];if(previous.page!==s.page||previous.current!==s.current){const last=s.navigationHistory.at(-1);if(!last||last.page!==previous.page||last.current!==previous.current)s.navigationHistory.push(previous);}}
export function backInGame(s){s.navigationHistory??=[];while(s.navigationHistory.length){const prior=s.navigationHistory.pop();if(prior.page===s.page&&prior.current===s.current)continue;s.page=prior.page;s.current=prior.current;return true;}return false;}

export function remainingWork(s){
const i=s.current;if(s.complete.includes(i))return '';
if(i===0){const left=s.token.board.filter(id=>id===null).length;return left?`Place ${left} more card${left===1?'':'s'}, then check the report.`:'Check the report; change any cards that are not marked correct.';}
if(i===1)return `Match and check ${6-(s.vector.locked?.length||0)} remaining vector connections.`;
if(i===2)return `Still to verify: ${6-(s.map.locked?.length||0)} token placements and ${3-(s.map.lockedLinks?.length||0)} evidence connections. Check each section separately.`;
if(i===3){const q=s.attention.qkv;if(!q?.ready)return 'Choose the Query, fill the Key and Value slots, then check Q / K / V.';const total=s.attention.points.reduce((a,b)=>a+b,0);if(total<10)return `Give out ${10-total} more attention points, then choose an interpretation and check it.`;if(!s.attention.interpretation)return 'Choose what mouse means, then check your points and interpretation.';return 'Check your points and interpretation; give keyboard and stopped working at least 3 points each.';}
if(i===4)return `Check ${5-(s.nexus?.turn||0)} more predictions to finish the response.`;
if(i===5)return `Check each model’s prediction: ${3-(s.training.locked||[]).filter(Boolean).length} models still need a correct answer.`;
return 'Complete each reflection section and the comparison, then select Save My Reflection.';
}
