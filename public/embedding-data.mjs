// One source for invented initial embeddings. These are not contextual states or Q/K/V vectors.
export const embeddingVersion='grouped-map-v3';
export const embeddingTokens=['mouse','key','board','stop','work','ing'];
export const teachingEmbeddings={the:[4,9],mouse:[2,2],be:[4,1],side:[6,9],key:[2,8],board:[3,8],stop:[8,2],ped:[8,5],work:[7,7],ing:[7,5],'.':[10,5],cat:[2,3],keyboard:[1,8],working:[5,7]};
export const teachingReferences={cursor:[1,2],button:[1,8],panel:[9,9],pause:[9,2],task:[8,7]};
export const evidenceLinks={mouse:'cursor',key:'button',stop:'pause'};
export const initialTokenVectors=()=>Object.fromEntries(embeddingTokens.map(t=>[t,[...teachingEmbeddings[t]]]));
export function migrateEmbeddingData(s){
 if(s.embeddingVersion===embeddingVersion)return;
 const e=s.evidence??={};
 const affected=s.vector?.version||s.map?.version||e.tokenVectors||e.map;
 if(affected){s.previousEmbeddingData={version:s.embeddingVersion||'legacy',vector:structuredClone(s.vector),map:structuredClone(s.map),evidence:structuredClone({tokenVectors:e.tokenVectors,vectors:e.vectors,map:e.map,mapConnections:e.mapConnections,mapReferences:e.mapReferences})};}
 if(['spread-map-v1','grouped-map-v2'].includes(s.embeddingVersion)){
  const vectors=initialTokenVectors();
  if(s.vector?.version===3){s.vector.codebook=structuredClone(teachingEmbeddings);s.vector.cards=[...embeddingTokens.map(t=>[...vectors[t]]),...s.vector.cards.slice(embeddingTokens.length)];s.vector.feedback='';s.vector.warnings=[];}
  if(s.map?.version===3){const g=s.map;for(const t of embeddingTokens){const old=g.vectors[t],p=g.positions[t];if(p&&old&&p.every((n,i)=>n===old[i]))g.positions[t]=[...vectors[t]];}g.vectors=structuredClone(vectors);g.numbers=structuredClone(vectors);g.refs=structuredClone(teachingReferences);g.placementFeedback='';g.linkFeedback='';g.feedback='';if(g.selected&&g.positions[g.selected])g.location=[...g.positions[g.selected]];}
  if(s.complete.includes(1)||e.tokenVectors||e.vectors){e.tokenVectors=structuredClone(vectors);e.vectors=structuredClone(vectors);e.embeddingVersion=embeddingVersion;}
  if(s.complete.includes(2)){e.map=structuredClone(vectors);e.mapConnections={...evidenceLinks};e.mapReferences=structuredClone(teachingReferences);}
  s.embeddingVersion=embeddingVersion;s.embeddingUpdateNotice='The teaching map now groups related token pieces more closely. Your cards, verified work, and unlocked rooms have been carried forward.';return;
 }
 s.embeddingVersion=embeddingVersion;s.vector={};s.map={};
 if(s.complete.includes(1)||e.tokenVectors||e.vectors){e.tokenVectors=initialTokenVectors();e.vectors=structuredClone(e.tokenVectors);e.embeddingVersion=embeddingVersion;}
 if(s.complete.includes(2)){e.map=initialTokenVectors();e.mapConnections={...evidenceLinks};e.mapReferences=structuredClone(teachingReferences);}
 else{delete e.map;delete e.mapConnections;delete e.mapReferences;}
 if(affected&&!s.complete.includes(2))s.embeddingUpdateNotice='The teaching map now uses more spread-out coordinates. Unfinished vector and map attempts were reset; completed rooms and other progress are preserved.';
}
