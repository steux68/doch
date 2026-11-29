const norm=s=>String(s).replace(/\s+/g," ").trim().toLowerCase();
const add=(arr,list)=>{const seen=new Set(arr.map(q=>norm(q.s)));list.forEach(q=>{const k=norm(q.s);if(!seen.has(k)){seen.add(k);arr.push(q)}})};
for(const t in N){
 if(t==="pron")add(PRON_Q,N[t]);
 else if(t==="gen")add(GEN_Q,N[t]);
 else if(t==="prep")add(PQ,N[t]);
 else if(GT[t]&&GT[t].q)add(GT[t].q,N[t]);
}
}catch(e){console.error("more-q",e)}})();
