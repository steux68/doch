/* Muster Tab-Leiste: alle Inhalte werden gebaut (wie im Staunen-Modus), die Tab-Leiste ordnet sie zu einem Durchlauf */
try{sessionStorage.setItem("dochMode","s")}catch(e){}
document.documentElement.classList.add("tabs");
addEventListener("DOMContentLoaded",function(){try{sessionStorage.removeItem("dochMode")}catch(e){}});
