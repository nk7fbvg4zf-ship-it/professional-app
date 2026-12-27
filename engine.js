'use strict';
window.ProEngine={ratio:(n,d)=>n>0&&d>0?'1/'+(d/n).toFixed(1):'—',pct:(n,d)=>d>0&&n<=d?(100*n/d).toFixed(1)+'%':'—',delta:(g,cap)=>Math.max(0,cap-g)};
