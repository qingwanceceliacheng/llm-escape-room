import {teachingEmbeddings,teachingReferences} from './embedding-data.mjs';
import {setupReflection,reflectionAction} from './reflection.mjs';
import {setupTraining,trainingAction} from './training-experiment.mjs';
import {preparePrediction,predictionAction} from './prediction.mjs';
import {prepareAttention,qkvAction} from './attention-panel.mjs';
import {setupMap,mapAction} from './evidence-map.mjs';
import {setupVault,vaultAction} from './vault.mjs';
export const report='The mouse beside the keyboard stopped working.';
export const tokens=['The','mouse','be','side','the','key','board','stop','ped','work','ing','.'];
export const codebook=teachingEmbeddings;
export const missing=['mouse','keyboard','working'];
export const references=teachingReferences;
export const records=[report,'I clicked the mouse to open the file.','The wireless mouse needs a new battery.','The mouse beside the cage stopped eating.','The small mouse nibbled a seed.','The mouse ran into its nest.'];
export const roomNames=['Token Town','Vector Vault','Embedding Explorer','Attention Arena','Next-Word Nexus','Training Library','Reflection Room'];
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
export const playableTokenWords=['key','board','be','side','mouse','.'];
function deal(){const student=shuffle(playableTokenWords.map(word=>tokens.indexOf(word))),prefilled=tokens.map((_,i)=>i).filter(id=>!student.includes(id));return {layout:'fixed-evidence-pieces-v1',order:[...student,...shuffle([...prefilled])],student,prefilled,board:tokens.map((_,i)=>prefilled.includes(i)?i:null),revealed:[],hints:3,failed:false};}

export function fresh(){return {version:4,page:'title',current:0,complete:[],navigationHistory:[],entrySeen:[],dismissed:[],evidence:{},token:deal(),vector:{order:shuffle([0,1,2,3,4,5]),slots:[null,null,null],locked:[]},map:{placed:[],selected:null,location:null,inspect:null},attention:{points:[0,0,0],interpretation:null},prediction:[],training:{order:shuffle(records.map((_,i)=>i)),sorted:[]},reflection:{choice:null,reason:''},feedback:''};}
export function isOpen(s,i){return i===0||s.complete.includes(i-1);}
function finish(s,i){if(!s.complete.includes(i))s.complete.push(i);s.page='transition';s.feedback='';}
export function options(s){return s.prediction.length===0?[['connection',60],['battery',40]]:s.prediction.length===1?[['first',70],['carefully',30]]:[['.',90],['!',10]];}
export function response(s){return 'Check the mouse'+s.prediction.map(t=>/[.!]/.test(t)?t:' '+t).join('');}
export const vectorCards=['mouse','key','work'].map(t=>teachingEmbeddings[t]).concat([[2,3],[8,3],[2,2.5]]);
export function act(s,op,v,t){if(op==='allocation-hint'&&s.current===3&&s.page==='activity'){prepareAttention(s);s.attention.showAllocationHint=!s.attention.showAllocationHint;return;}s.feedback='';const i=s.current;if(op==='continue'){if(!s.complete.includes(i))return;if(i===6){s.page='final';return;}s.current=i+1;s.entrySeen??=[];if(!s.entrySeen.includes(s.current))s.entrySeen.push(s.current);s.page='entry';return;}if(op==='room'){const n=Number(v);if(isOpen(s,n)){s.entrySeen??=[...s.complete];const visited=s.entrySeen.includes(n);s.current=n;if(!visited){s.entrySeen.push(n);s.page='entry';}else s.page=s.complete.includes(n)&&![3,4,5,6].includes(n)?'transition':'activity';}return;}if(op==='enter'){if(s.page==='entry'||s.page==='intro')s.page='activity';return;}if(op==='dismiss'){s.dismissed.push(`${s.page}-${i}`);return;}if(i===6&&op==='edit'){setupReflection(s);reflectionAction(s,op,v,t);return;}if(s.page!=='activity'||s.complete.includes(i)&&![3,4,5,6].includes(i))return;
if(i===0){const g=s.token;if(op==='retry'){s.token=deal();return;}g.locked??=[];g.failed=false;if(op==='remove'){const id=Number(v),slot=g.board.indexOf(id);if(g.student.includes(id)&&slot>=0&&!g.locked.includes(slot))g.board[slot]=null;return;}if(op==='hint'&&g.hints){const ids=g.prefilled.filter(id=>!g.revealed.includes(id));g.revealed.push(ids[Math.floor(Math.random()*ids.length)]);g.hints--;}
if(op==='move'){const id=Number(v),slot=Number(t);if(!g.student.includes(id)||!Number.isInteger(slot)||slot<0||slot>=tokens.length||g.prefilled.includes(g.board[slot])||g.locked.includes(slot)||g.locked.includes(g.board.indexOf(id)))return;g.board=g.board.map(x=>x===id?null:x);g.board[slot]=id;}
if(op==='check'&&g.board.every(x=>x!==null)){g.board.forEach((id,j)=>{if(g.student.includes(id)&&tokens[id].toLowerCase()===tokens[j].toLowerCase()&&!g.locked.includes(j))g.locked.push(j);});if(g.student.every(id=>g.locked.includes(g.board.indexOf(id)))){s.evidence.report=report;s.evidence.tokens=g.board.map(id=>tokens[id]);finish(s,0);}else{s.feedback='Correct cards are locked with a check mark. Move or replace the other cards, then check again.';}}}

if(i===1){setupVault(s);vaultAction(s,op==='vector'?'move':op==='check'?'test':op,v,t);return;}
if(i===2){setupMap(s);mapAction(s,op,v,t);return;}
if(i===3){prepareAttention(s);const g=s.attention;if(op.startsWith('qkv:')){qkvAction(s,op.slice(4),v,t);return;}if(!g.qkv.ready)return;if(op==='point'){const j=Number(v),d=Number(t);if(j>=0&&j<3&&[1,-1].includes(d)&&g.points[j]+d>=0&&g.points.reduce((a,b)=>a+b,0)+d<=10){g.points[j]+=d;g.allocationChecked=false;g.allocationFeedback='';}}
if(op==='check-allocation'){const total=g.points.reduce((a,b)=>a+b,0);g.allocationChecked=false;if(total!==10)g.allocationFeedback=`Give out all 10 points. You have ${10-total} points left.`;else if(g.points[0]<3||g.points[1]<3)g.allocationFeedback='Keyboard and stopped working help tell a device from an animal. Give each at least 3 points, then check again.';else{g.allocationChecked=true;g.allocationFeedback='✓ Attention allocation checked. Choose the meaning below.';}return;}
if(op==='interpret'&&g.allocationChecked&&['Computer device','Animal'].includes(v))g.interpretation=v;
if(op==='check'){if(!g.allocationChecked||g.points.reduce((a,b)=>a+b,0)!==10||g.points[0]<3||g.points[1]<3)s.feedback='Check your attention allocation before choosing the meaning.';else if(g.interpretation!=='Computer device')s.feedback='Look at keyboard and stopped working. Which meaning fits both clues?';else{s.evidence.attention={points:[...g.points],interpretation:g.interpretation,conclusion:'Correct! Here, ‘mouse’ means a computer device.'};finish(s,3);}}}

if(i===4){preparePrediction(s);predictionAction(s,op,v,t);return;}
if(i===5){setupTraining(s);trainingAction(s,op,v,t);return;}
if(i===6){setupReflection(s);reflectionAction(s,op,v,t);return;}}


export function updateTokenLayout(s){const desired=playableTokenWords.map(word=>tokens.indexOf(word));if(s.complete.includes(0)||s.token.board.length===tokens.length&&s.token.student.length===desired.length&&desired.every(id=>s.token.student.includes(id)))return s;const old=s.token;s.previousTokenLayout=old;const g=deal();g.hints=Math.max(0,Math.min(3,old.hints??3));for(const id of g.student){const slot=old.student.includes(id)?old.board.indexOf(id):-1;if(old.board.length===tokens.length&&slot>=0&&g.board[slot]===null)g.board[slot]=id;}const visible=(old.revealed||[]).filter(id=>g.prefilled.includes(id));for(const id of g.prefilled)if(visible.length<3-g.hints&&!visible.includes(id))visible.push(id);g.revealed=visible;s.token=g;return s;}
