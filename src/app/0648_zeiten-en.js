/* ---------- 29.12. (Steuart): Sehen · Zeiten auch auf Englisch, Schalter DE | EN im Kopf [zeiten-en] ----------
   Person, Verb, Zeit & Satzart bleiben beim Umschalten gleich, damit man vergleichen kann. VE hat dieselbe Reihenfolge wie VZ (0650).
   [Grundform, Past, Partizip, -ing (leer = Zustandsverb, kein Continuous), he/she-Form, Ergänzung, Grund im Nebensatz, Notiz]
   Grund: be = Adjektiv, have = Nomen, want = to …, pp = have + Partizip */
const ZEN=(function(){
const VE=[
 ["learn","learned","learned","learning","learns","","want:to pass the exam","[also: learnt]"],
 ["play","played","played","playing","plays","football","have:time"],
 ["tell","told","told","telling","tells","the truth","be:brave"],
 ["do","did","done","doing","does","homework","want:to pass the exam"],
 ["believe","believed","believed","","believes","the child","be:good-natured"],
 ["show","showed","shown","showing","shows","the photo","be:proud"],
 ["run","ran","run","running","runs","a café","want:to be successful"],
 ["live","lived","lived","living","lives","in Vienna","have:a job"],
 ["mean","meant","meant","","means","it","be:honest"],
 ["ask","asked","asked","asking","asks","the teacher","be:curious"],
 ["give","gave","given","giving","gives","him the book","want:to help him"],
 ["know","knew","known","","knows","the answer","be:clever"],
 ["see","saw","seen","","sees","the film","be:curious"],
 ["leave","left","left","leaving","leaves","the dog at home","be:ill"],
 ["find","found","found","finding","finds","the way","have:a map"],
 ["be","","been","","","called Müller","be:married"],
 ["think","thought","thought","thinking","thinks","about tomorrow","be:tired"],
 ["take","took","taken","taking","takes","the train","want:to go home"],
 ["do","did","done","doing","does","a lot","be:ambitious"],
 ["hold","held","held","holding","holds","the ball","be:strong"],
 ["say","said","said","saying","says","the name","be:polite"],
 ["speak","spoke","spoken","speaking","speaks","German","be:in Vienna"],
 ["bring","brought","brought","bringing","brings","flowers","be:kind"],
 ["come","came","come","coming","comes","","have:time"],
 ["go","went","gone","going","goes","","be:tired"],
 ["stay","stayed","stayed","staying","stays","","be:ill"],
 ["drive","drove","driven","driving","drives","home","be:tired"],
 ["stand","stood","stood","standing","stands","here","want:to wait for the bus"],
 ["lie","lay","lain","lying","lies","in bed","be:ill"],
 ["be","","been","","","tired","pp:worked for a long time"],
 ["have","had","had","","has","time","be:free"],
 ["get","got","got","getting","gets","tired","pp:worked for a long time","[US: gotten]"]
].map(a=>({b:a[0],p:a[1],pp:a[2],ing:a[3],s:a[4],o:a[5],ns:a[6].split(":"),n:a[7]||""}));
const PR=["I","you","he","we","you","they"],PO=["I","you","he","we","you (ihr)","they"];
const AM=["am","are","is","are","are","are"],WAS=["was","were","was","were","were","were"],HV=["have","have","has","have","have","have"];
const NAME=["Past perfect","Past","Present perfect","Present","Future","Future perfect"],CHIP=["Past perf.","Past","Pres. perf.","Present","Future","Fut. perf."];
const RULE=[["had + past participle","had been + -ing"],["past form","was / were + -ing"],["have / has + past participle","have / has been + -ing"],["base form (he / she: + -s)","am / is / are + -ing"],["will + base form","will be + -ing"],["will have + past participle","will have been + -ing"]];
/* Use, Signals, Watch out, Deutsch (Vergleich) */
const INFO=[
[["Before another moment in the past.","before, after, already, by then","Needs a second past event. Alone: past simple.","Same build. hatte or war, English always had."],["Going on for a time before a past moment.","for, since, before, all day","It answers: how long up to then?","No such form. Präteritum + schon."]],
[["Finished, at a finished time.","yesterday, last week, in 2020, ago","With yesterday or ago never the present perfect.","Mostly in writing. English uses it in speech too."],["In the middle of something in the past.","while, when, at six o’clock","The short event that interrupts: past simple.","No such form. Präteritum + gerade."]],
[["The past with a link to now.","ever, never, just, already, yet","Not with yesterday: I went yesterday.","Looks the same, but goes with gestern too."],["Began in the past and is still going on.","for, since, all day, how long","Not with a finished time.","No such form. Präsens + seit."]],
[["Habits, facts & timetables.","always, usually, every day, never","he, she, it: the -s must fit.","One form for both: ich gehe = I go, I am going."],["Right now, or already arranged.","now, at the moment, tonight","Not with know, like, want.","No such form. Präsens + gerade."]],
[["Predictions, promises, quick decisions.","tomorrow, soon, probably","A plan you already have: going to.","Often just Präsens + morgen."],["In the middle of something in the future.","this time tomorrow, at six","Also polite: Will you be using the car?","No such form. Futur I or Präsens."]],
[["Finished by a moment in the future.","by Friday, by then, by the time","By = not later than.","Same build. haben or sein, English always have."],["How long it will have lasted by then.","for two hours by then","Rare. Nearly always with for.","No such form. Präsens + seit."]]];
/* f = erstes (gebeugtes) Wort, r = die übrigen, one = nur eine Form */
function parts(v,t,c,p,q){const be=v.b==="be";
 if(c)return[{f:"had",r:["been",v.ing]},{f:WAS[p],r:[v.ing]},{f:HV[p],r:["been",v.ing]},{f:AM[p],r:[v.ing]},{f:"will",r:["be",v.ing]},{f:"will",r:["have been",v.ing]}][t];
 if(t===1||t===3){if(q&&!be)return{f:t===1?"did":p===2?"does":"do",r:[v.b],sup:1};
  return{f:be?(t===1?WAS:AM)[p]:t===1?v.p:p===2?v.s:v.b,r:[],one:1};}
 return[{f:"had",r:[v.pp]},0,{f:HV[p],r:[v.pp]},0,{f:"will",r:[v.b]},{f:"will",r:["have",v.pp]}][t];}
const words=(x,q)=>x.f+(q&&x.r.length?" … ":x.r.length?" ":"")+x.r.join(" ");
/* Stamm + Endung, wenn das Wort mit der Grundform beginnt */
function split(w,b){let i=0;while(i<w.length&&i<b.length&&w[i]===b[i])i++;const e=w.slice(i);return i>1&&w!==b&&/^(s|es|d|ed|n|ing|ning|ting)$/.test(e)?[w.slice(0,i),e]:null;}
/* Nebensatz mit because: In den Vergangenheiten steht auch der Grund in der Vergangenheit */
function clause(v,t,p){const [k,x]=v.ns,past=t<2;
 const w=k==="be"?(past?WAS:AM)[p]:k==="have"?(past?"had":HV[p]):k==="want"?(past?"wanted":p===2?"wants":"want"):(past?"had":HV[p]);
 return"because "+PR[p]+' <span class="vf">'+w+"</span> "+x+".";}
return{VE,PR,PO,NAME,CHIP,RULE,INFO,parts,words,split,clause};})();
