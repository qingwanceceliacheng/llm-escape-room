export function normalizeRoomPages(s){
 if(s.page==='intro')s.page='entry';
 s.navigationHistory??=[];
 const pages=[];for(const original of s.navigationHistory){const item={...original,page:original.page==='intro'?'entry':original.page};const last=pages.at(-1);if(!last||last.page!==item.page||last.current!==item.current)pages.push(item);}s.navigationHistory=pages;return s;
}
export function pageLocation(s){return {page:s.page,current:s.current};}
export function recordNavigation(s,previous){s.navigationHistory??=[];if(previous.page!==s.page||previous.current!==s.current){const last=s.navigationHistory.at(-1);if(!last||last.page!==previous.page||last.current!==previous.current)s.navigationHistory.push(previous);}}
export function backInGame(s){normalizeRoomPages(s);while(s.navigationHistory.length){const prior=s.navigationHistory.pop();if(prior.page===s.page&&prior.current===s.current)continue;s.page=prior.page;s.current=prior.current;return true;}return false;}

export function remainingWork(s){
const i=s.current;if(s.complete.includes(i))return '';
if(i===0){const left=s.token.board.filter(id=>id===null).length;return left?`Place ${left} more card${left===1?'':'s'}, then check the report.`:'Check the report; change any cards that are not marked correct.';}
if(i===1)return `Match and check ${6-(s.vector.locked?.length||0)} remaining vector connections.`;
if(i===2)return `Still to verify: ${6-(s.map.locked?.length||0)} token placements and ${3-(s.map.lockedLinks?.length||0)} evidence connections. Check each section separately.`;
if(i===3){const q=s.attention.qkv;if(!q?.ready)return 'Place a Key and a Value in each clue panel, then click Check Answer.';const total=s.attention.points.reduce((a,b)=>a+b,0);if(total<10)return `Give out ${10-total} more attention points, then choose an interpretation and check it.`;if(!s.attention.allocationChecked)return 'Click Check Answer below the points to check your allocation.';if(!s.attention.interpretation)return 'Choose what mouse means, then check your points and interpretation.';return 'Choose the meaning that fits, then click Check Answer below the choices.';}
if(i===4)return `Check ${5-(s.nexus?.turn||0)} more predictions to finish the response.`;
if(i===5){const g=s.training;if(g.predictions.some(p=>!p))return 'Choose a prediction for both models.';if(!g.results)return 'Click Run Comparison to reveal both distributions and check your predictions.';return `${2-(g.locked||[]).filter(Boolean).length} predictions still need correcting; change them and click Run Comparison again.`;}
return 'Complete each reflection section and the comparison, then select Save My Reflection.';
}
