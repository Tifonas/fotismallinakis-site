(function(){
var tb=document.getElementById('tb'),band=document.getElementById('band');
function cl(v,a,b){return Math.min(b,Math.max(a,v))}
function ease(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2}
var L=[].slice.call(document.querySelectorAll('.sq.l')),Rr=[].slice.call(document.querySelectorAll('.sq.r')),B=[].slice.call(document.querySelectorAll('.bgp'));
var tick=false;
function upd(){
tick=false;
var vh=innerHeight;
if(band){
var r=band.getBoundingClientRect(),N=L.length,pos=cl(-r.top/vh,0,N-1),sqL=L[0].offsetHeight,sqR=Rr[0].offsetHeight;
for(var k=0;k<N;k++){
var t=k?cl(pos-(k-1),0,1):1,e=ease(t),half=document.querySelector('.half').offsetHeight;
var yL=(1-e)*(half/2+sqL/2+4),yR=(1-e)*(half/2+sqR/2+4);
L[k].style.transform='translate3d(0,'+yL+'px,0)';Rr[k].style.transform='translate3d(0,'+yR+'px,0)';
var vis=t>0||k===0;L[k].style.visibility=Rr[k].style.visibility=vis?'visible':'hidden';
B[k].style.opacity=k?e:1;
}
var pinned=r.top<=0&&r.bottom>vh*1.25,hh=document.getElementById('hero').getBoundingClientRect();tb.classList.toggle('on',hh.bottom<vh*.6&&!pinned);
}
var els=document.elementsFromPoint(innerWidth/2,28),th='dark';
for(var i=0;i<els.length;i++){var n=els[i].closest&&els[i].closest('[data-nav]');if(n&&n!==tb){th=n.getAttribute('data-nav');break}}
tb.setAttribute('data-nav',th);
}
function req(){if(!tick){tick=true;requestAnimationFrame(upd)}}
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);upd();
})();
