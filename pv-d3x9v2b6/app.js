(function(){
var tb=document.getElementById('tb'),band=document.getElementById('band');
function cl(v,a,b){return Math.min(b,Math.max(a,v))}
function ease(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2}
var L=[].slice.call(document.querySelectorAll('.sq.l')),Rr=[].slice.call(document.querySelectorAll('.sq.r')),B=[].slice.call(document.querySelectorAll('.bgp'));
var pg=document.getElementById('prog'),PC=[].slice.call(document.querySelectorAll('.pc')),fill=document.getElementById('s3fill');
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
var pinned=r.top<=0&&r.bottom>vh*1.25;
if(pg){var q=pg.getBoundingClientRect(),n=PC.length,w=innerWidth,m=w<900,pp=cl(-q.top/vh,0,n-1),x0=m?16:.03*w,st=m?28:80/1440*w;
for(var j=0;j<n;j++){var u=j?cl(pp-(j-1),0,1):1,ee=ease(u),fx=x0+j*st;PC[j].style.transform='translate3d('+(w*1.05+(fx-w*1.05)*ee)+'px,0,0)'}
fill.style.transform='scaleX('+(.2+.8*pp/(n-1))+')';
if(q.top<=0&&q.bottom>vh*1.02)pinned=true}
var hh=document.getElementById('hero').getBoundingClientRect();tb.classList.toggle('on',hh.bottom<vh*.6&&!pinned);
}
var els=document.elementsFromPoint(innerWidth/2,28),th='dark';
for(var i=0;i<els.length;i++){var n=els[i].closest&&els[i].closest('[data-nav]');if(n&&n!==tb){th=n.getAttribute('data-nav');break}}
tb.setAttribute('data-nav',th);
}
function req(){if(!tick){tick=true;requestAnimationFrame(upd)}}
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);upd();
})();
