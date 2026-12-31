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
}
var hp0=document.getElementById('hp');if(hp0)tb.classList.toggle('on',scrollY>=.96*hp0.offsetTop);
if(0){

}
var els=document.elementsFromPoint(innerWidth/2,28),th='dark';
for(var i=0;i<els.length;i++){var n=els[i].closest&&els[i].closest('[data-nav]');if(n&&n!==tb){th=n.getAttribute('data-nav');break}}
tb.setAttribute('data-nav',th);
}
function req(){if(!tick){tick=true;requestAnimationFrame(upd)}}
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);upd();
var lg=document.getElementById('lg0'),hp=document.getElementById('hp'),gL=document.getElementById('lgL'),gR=document.getElementById('lgR'),gB=document.getElementById('lgB'),world=document.getElementById('world'),hv=document.getElementById('hv'),m1=document.getElementById('hm1'),m2=document.getElementById('hm2'),heroEl=document.getElementById('hero');
var curS=-1,heroRun=false,vdur=0,lastT=-1;
function bez(x1,y1,x2,y2){return function(t){if(t<=0)return 0;if(t>=1)return 1;var a=0,b=1,m,x;for(var i=0;i<28;i++){m=(a+b)/2;x=3*(1-m)*(1-m)*m*x1+3*(1-m)*m*m*x2+m*m*m;if(x<t)a=m;else b=m}m=(a+b)/2;return 3*(1-m)*(1-m)*m*y1+3*(1-m)*m*m*y2+m*m*m}}
var ez=bez(.5,0,.5,1),eo=bez(0,0,.2,1);
var XS=(function(){var lo=0,hi=1;for(var i=0;i<30;i++){var m=(lo+hi)/2;if(ez(m)<.2)lo=m;else hi=m}return lo})();
var BX0=604.624,BX1=855.384,BY0=4.7749,BY1=363.958,BTIP=434.399,IX0=631.739,IX1=828.228,IY0=37.3804,IY1=331.33,TAIL=45.6128;
function bub(d){var x0=BX0-d,x1=BX1+d;return 'M'+x1+' '+BY0+'H'+x0+'V'+BTIP+'L'+(x0+TAIL)+' '+BY1+'H'+x1+'V'+BY0+'ZM'+(IX1+d)+' '+IY1+'H'+(IX0-d)+'V'+IY0+'H'+(IX1+d)+'V'+IY1+'Z'}
function geo(){var w=innerWidth,vh=innerHeight,T=hp.offsetTop,E=1.7*vh;return {w:w,vh:vh,T:T,E:E,tot:T+E}}
function heroDraw(S,g){
var w=g.w,f=w/1440,T=g.T,Sw=Math.min(S,T),K=2.92;
var a=ez(cl(Sw/(.72*T),0,1)),b=ez(cl((Sw-XS*.72*T)/(.28*T),0,1)),v=ez(cl((Sw-.64*T)/(.36*T),0,1));
var ty=1250.273*f*a,k=1+(K-1)*a;
var Cx=f*(24+690.5),Cy=f*(36+217.2);
world.style.transform='translate3d(0,'+(-Sw)+'px,0)';
lg.style.transform='translate3d(0,'+ty+'px,0) scale('+k+')';
var gx1=((-10-Cx)/k+Cx)/f-24,gx2=(((w+10)-Cx)/k+Cx)/f-24;
var dEnd=Math.max(IX0-gx1,gx2-IX1,0),d=dEnd*b;
gL.setAttribute('transform','translate('+(-d)+' 0)');gR.setAttribute('transform','translate('+d+' 0)');gB.setAttribute('d',bub(d));gB.style.opacity=1-v;
var hx0=Cx+(f*(24+IX0-d)-Cx)*k,hx1=Cx+(f*(24+IX1+d)-Cx)*k,hy0=Cy+(f*(36+IY0)-Cy)*k+ty,hy1=Cy+(f*(36+IY1)-Cy)*k+ty;
var pt=T,ph=hp.offsetHeight;
var Tm=Math.max(0,hy0-pt)*(1-v),Bm=Math.max(0,pt+ph-hy1)*(1-v),Lm=Math.max(0,hx0)*(1-b>0?1:1),Rm=Math.max(0,w-hx1);
hp.style.clipPath='inset('+Tm+'px '+Rm+'px '+Bm+'px '+Lm+'px)';hp.style.opacity=a;
var q=cl((S-T)/g.E,0,1);
var e1=eo(cl(q/.3,0,1)),x1=ez(cl((q-.5)/.3,0,1)),e2=eo(cl((q-.55)/.3,0,1));
m1.style.opacity=(1-x1)*(q>0?1:0);m1.style.transform='translate3d(0,'+((1-e1)*g.vh-x1*g.vh*.08)+'px,0)';
m2.style.opacity=q>.55?1:0;m2.style.transform='translate3d(0,'+((1-e2)*g.vh)+'px,0)';
if(vdur&&hv){var t=cl(S/g.tot,0,1)*vdur;if(Math.abs(t-lastT)>.02){lastT=t;try{hv.currentTime=t}catch(e){}}}
}
function heroLoop(){var g=geo(),tgt=cl(scrollY,0,g.tot);
if(curS<0)curS=tgt;else curS+=(tgt-curS)*.14;
if(Math.abs(tgt-curS)<.4)curS=tgt;
heroDraw(curS,g);
if(curS!==tgt)requestAnimationFrame(heroLoop);else heroRun=false}
function heroKick(){if(!heroRun){heroRun=true;requestAnimationFrame(heroLoop)}}
if(lg&&hp){
hv.addEventListener('loadedmetadata',function(){vdur=hv.duration||0;try{var p=hv.play();if(p&&p.then)p.then(function(){hv.pause()}).catch(function(){});else hv.pause()}catch(e){}heroKick()});
if(hv.readyState>=1){vdur=hv.duration||0}
addEventListener('scroll',heroKick,{passive:true});addEventListener('resize',function(){curS=-1;lastT=-1;heroKick()});heroKick()}

})();
