// TaoScope Local — Bittensor subnet incentive simulator & anomaly detector
// Pure functions, no API key, runs in browser and Node.
function normalize(xs){const s=xs.reduce((a,b)=>a+b,0);return s?xs.map(x=>x/s):xs.map(()=>0)}
function cosine(a,b){let d=0,na=0,nb=0;for(let i=0;i<a.length;i++){d+=a[i]*b[i];na+=a[i]*a[i];nb+=b[i]*b[i]}return na&&nb?d/Math.sqrt(na*nb):0}
function simulate({miners,validators,rounds=20,copycat=false,sybil=0}){
  // miners: [{id,quality,latency}] validators: [{id,weights:[per miner]}]
  const ids=miners.map(m=>m.id);
  let trust=miners.map(m=>Math.max(0,Math.min(1,m.quality)));
  const history=[];
  for(let r=0;r<rounds;r++){
    let w=validators.map(v=>normalize(v.weights.slice()));
    if(copycat&&w.length>1)w[w.length-1]=w[0].slice(); // weight-copying validator
    const agg=ids.map((_,i)=>w.reduce((a,v)=>a+v[i],0)/w.length);
    const emission=normalize(agg.map((a,i)=>a*(0.5+trust[i])));
    // trust drifts toward observed quality, penalize latency
    trust=trust.map((t,i)=>Math.max(0,Math.min(1,t+0.05*(miners[i].quality-t)-0.01*Math.max(0,miners[i].latency-200)/100)));
    history.push({round:r+1,emission:Object.fromEntries(ids.map((id,i)=>[id,+emission[i].toFixed(6)])),trust:Object.fromEntries(ids.map((id,i)=>[id,+trust[i].toFixed(4)]))});
  }
  const alerts=[];
  const w=validators.map(v=>normalize(v.weights.slice()));
  if(copycat&&w.length>1)w[w.length-1]=w[0].slice();
  for(let i=0;i<w.length;i++)for(let j=i+1;j<w.length;j++){
    const c=cosine(w[i],w[j]);
    if(c>0.995)alerts.push({type:'weight-copying',validators:[validators[i].id,validators[j].id],cosine:+c.toFixed(4),severity:'high'});
  }
  if(sybil>0)alerts.push({type:'sybil-cluster',count:sybil,severity:'medium',note:'identical quality/latency fingerprints injected'});
  const last=history[history.length-1];
  const top=Object.entries(last.emission).sort((a,b)=>b[1]-a[1])[0];
  const gini=(()=>{const xs=Object.values(last.emission).sort((a,b)=>a-b);const n=xs.length;const s=xs.reduce((a,b)=>a+b,0);return s?+(xs.reduce((a,x,i)=>a+(2*(i+1)-n-1)*x,0)/(n*s)).toFixed(4):0})();
  return {history,alerts,summary:{topMiner:top[0],topShare:top[1],gini,rounds}};
}
const DEMO={
  miners:[{id:'miner-alpha',quality:.92,latency:120},{id:'miner-beta',quality:.78,latency:180},{id:'miner-gamma',quality:.61,latency:260},{id:'miner-delta',quality:.44,latency:340},{id:'miner-epsilon',quality:.85,latency:150}],
  validators:[{id:'val-1',weights:[.35,.25,.15,.05,.20]},{id:'val-2',weights:[.30,.28,.12,.08,.22]},{id:'val-3',weights:[.10,.10,.10,.60,.10]}]
};
if(typeof module!=='undefined')module.exports={simulate,cosine,normalize,DEMO};
