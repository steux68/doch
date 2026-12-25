try{if(localStorage.getItem("doch_sw"))document.documentElement.classList.add("gseen")}catch(e){}
document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("#dsw4")){try{localStorage.setItem("doch_sw","1")}catch(x){}document.documentElement.classList.add("gseen")}},true);
