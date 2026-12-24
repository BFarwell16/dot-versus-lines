// Balance check: node sim.js  (plays the game's own rules with a simple bot)
const fs=require('fs');const core=fs.readFileSync(__dirname+'/index.html','utf8').split('/*CORE*/')[1].split('/*END*/')[0];
eval(core+`

const P=+process.argv[2]||0,LIM=(+process.argv[4]||14)*3600;
for(let z=0;z<(+process.argv[3]||2);z++){const S=fresh();S.pres=P;S.dim=+process.env.DIM||1;if(process.env.LT){const v=+process.env.LT;for(const k in LT)S.lt[k]=Math.min(LT[k].max,v);S.dots=[0,1,2,3,5].slice(0,+process.env.DOTS||3);for(const k in DU)S.dl[k]=v}S.best=P?9:0;S.arcs=+process.argv[5]||0;S.slots=fillSlots(S,(process.argv[6]||'').split(',').filter(x=>x).map(Number));S.kc=S.kc.map((_,i)=>P*Math.max(10,60-5*i));if(process.env.CU){let n=+process.env.CU;for(const c of S.slots)for(const i of[0,1,2]){const m=Math.min(CMAX[i],n);S.cu[c][i]=m;n-=m}}
newRun(S);const shop=()=>{for(;;){const o=[...Object.keys(TR).filter(k=>treeOpen(S,k)&&lv(S,k)<TR[k].max).map(k=>[treeCost(S,k),()=>buyTree(S,k)]),...S.slots.flatMap(c=>[0,1,2].filter(i=>cbOpen(S,c,i)&&S.cu[c][i]<CMAX[i]).map(i=>[cbCost(S,c,i),()=>buyColor(S,c,i)]))].sort((a,b)=>a[0]-b[0])[0];if(!o||!o[1]())break}};shop();S.run.hp=derive(S).health;let t=0,log=[],next=1800;
while(t<LIM&&!S.clears&&!(P>=END&&S.canP)){
 step(S,STEP,()=>{});t+=STEP;
 if(S.run.mt>=derive(S).mcd)cast(S,true,()=>{});
 if(process.env.TAP){const h=S.run.es.find(e=>e.role>=0);if(h)target(S,h)}
 if(S.run.e)for(const k in SK)if(S.run.cd[k]<=0)useSkill(S,k,()=>{});
 if(!S.run.over&&Math.round(t/STEP)%8===0){for(let i=0;i<9;i++){const k=Object.keys(ST).filter(k=>canStat(S,k)).sort((a,b)=>cost(S,a)-cost(S,b))[0];if(!k||!buy(S,k))break}}
 if(S.run.over&&!S.run.seen){S.run.seen=1;if(P>=END&&P?t>next:S.runs<7){next*=2;log.push((t/3600).toFixed(1)+'h:'+S.run.time.toFixed(0)+'s/'+sides(S)+'.'+S.run.k+'/'+S.run.arcs.toFixed(0)+(P>=END?'/L'+S.ltotal+'d'+S.dots.length:''))}
  shop();for(;;){const o=[['dot',DOTCOST[S.dots.length]??1/0],...Object.keys(DU).filter(k=>S.dots.length&&S.dl[k]<DU[k].max).map(k=>[k,dcost(S,k)]),...Object.keys(LT).filter(k=>ltOpen(S,k)&&ll(S,k)<LT[k].max).map(k=>['L'+k,ltCost(S,k)])].sort((a,b)=>a[1]-b[1])[0];if(!(o&&S.light>=o[1]&&(o[0]==='dot'?buyDot(S):o[0][0]==='L'?buyLight(S,o[0].slice(1)):upDot(S,o[0]))))break}
  if(!lv(S,'loop'))newRun(S)}
}
console.log('P'+P,S.clears||S.canP?'clear':'----',(t/3600).toFixed(2)+'h runs',S.runs,'earned',Math.round(earned(S)),'last',S.run.time.toFixed(0)+'s ebest',S.ebest,'light',S.ltotal,'dots',S.dots.length,Object.values(S.dl).join('/'),'lt',Object.values(S.lt).join(''),log.join(' '))}
`);
