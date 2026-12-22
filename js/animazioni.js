document.documentElement.classList.add('js');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.08});
document.querySelectorAll('.reveal').forEach(e=>io.observe(e));
const oggi=new Date(new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Rome'}).format(new Date()));
document.querySelectorAll('[data-date]').forEach(li=>{const g=Math.round((new Date(li.dataset.date)-oggi)/864e5);if(g<0){li.remove();return}li.querySelector('strong').textContent=g===0?'È oggi':g===1?'È domani':'Tra '+g+' giorni'});
