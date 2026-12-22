(function(){const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Rome',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
const d=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(p.weekday),n=+p.hour*60+ +p.minute;
document.querySelector('[data-d="'+d+'"]').className='today';
const s=d===1?[]:d===0?[[540,750]]:[[540,765],[1020,1200]];
$('status').textContent=s.some(r=>n>=r[0]&&n<r[1])?'Aperto adesso, secondo l’orario abituale':'Chiuso adesso, secondo l’orario abituale';$('status').hidden=false})();
