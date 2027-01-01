const $=i=>document.getElementById(i);
function msg(){const d=$('d').value,m=$('m').value.trim();
let t='Ciao! Vorrei ordinare dei fiori.\nOccasione: '+$('o').value;
if(d)t+='\nPer il: '+d.split('-').reverse().join('/');
if(m)t+='\nSul biglietto: «'+m+'»';
$('out').textContent=t;$('wa').href='https://wa.me/393404130494?text='+encodeURIComponent(t)}
$('f').addEventListener('input',msg);msg();
$('cp').onclick=async()=>{try{await navigator.clipboard.writeText($('out').textContent);$('cp').textContent='Testo copiato'}catch(e){$('cp').textContent='Seleziona il testo e copialo'}};
