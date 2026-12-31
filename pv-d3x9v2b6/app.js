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
var lg=document.getElementById('lg0'),hp=document.getElementById('hp'),gL=document.getElementById('lgL'),gR=document.getElementById('lgR'),gB=document.getElementById('lgB'),heroEl=document.getElementById('hero');
var curA=-1,curB=-1;
function bez(x1,y1,x2,y2){return function(t){if(t<=0)return 0;if(t>=1)return 1;var a=0,b=1,m,x;for(var i=0;i<28;i++){m=(a+b)/2;x=3*(1-m)*(1-m)*m*x1+3*(1-m)*m*m*x2+m*m*m;if(x<t)a=m;else b=m}m=(a+b)/2;return 3*(1-m)*(1-m)*m*y1+3*(1-m)*m*m*y2+m*m*m}}
var ez=bez(.5,0,.5,1);
var BX0=604.624,BX1=855.384,BY0=4.7749,BY1=363.958,BTIP=434.399,IX0=631.739,IX1=828.228,IY0=37.3804,IY1=331.33,TAIL=45.6128;
function bub(d){var x0=BX0-d,x1=BX1+d;return 'M'+x1+' '+BY0+'H'+x0+'V'+BTIP+'L'+(x0+TAIL)+' '+BY1+'H'+x1+'V'+BY0+'ZM'+(IX1+d)+' '+IY1+'H'+(IX0-d)+'V'+IY0+'H'+(IX1+d)+'V'+IY1+'Z'}
function heroDraw(a,b){
var w=innerWidth,f=w/1440,K=2.92,ty=1250.273*f*a,k=1+(K-1)*a;
var Cx=f*(24+690.5),Cy=f*(36+217.2);
lg.style.transform='translate3d(0,'+ty+'px,0) scale('+k+')';
var gx1=(( -10-Cx)/K+Cx)/f-24,gx2=(((w+10)-Cx)/K+Cx)/f-24;
var dEnd=Math.max(IX0-gx1,gx2-IX1,0),d=dEnd*b;
gL.setAttribute('transform','translate('+(-d)+' 0)');gR.setAttribute('transform','translate('+d+' 0)');gB.setAttribute('d',bub(d));
var hx0=Cx+(f*(24+IX0-d)-Cx)*k,hx1=Cx+(f*(24+IX1+d)-Cx)*k,hy0=Cy+(f*(36+IY0)-Cy)*k+ty,hy1=Cy+(f*(36+IY1)-Cy)*k+ty;
var pt=hp.offsetTop,ph=hp.offsetHeight;
var T=Math.max(0,hy0-pt),Bm=Math.max(0,pt+ph-hy1),Lm=Math.max(0,hx0),Rm=Math.max(0,w-hx1);
hp.style.clipPath='inset('+T+'px '+Rm+'px '+Bm+'px '+Lm+'px)';hp.style.opacity=a;
}
function heroTarget(){var T=hp.offsetTop,S=Math.max(0,scrollY),s1=.72*T;return [cl(S/s1,0,1),cl((S-s1)/(T-s1),0,1)]}
function heroLoop(){var t=heroTarget(),ta=ez(t[0]),tb2=ez(t[1]);
if(curA<0){curA=ta;curB=tb2}else{curA+=(ta-curA)*.14;curB+=(tb2-curB)*.14}
if(Math.abs(ta-curA)<.0005)curA=ta;if(Math.abs(tb2-curB)<.0005)curB=tb2;
heroDraw(curA,curB);
if(curA!==ta||curB!==tb2)requestAnimationFrame(heroLoop);else heroRun=false}
var heroRun=false;
function heroKick(){if(!heroRun){heroRun=true;requestAnimationFrame(heroLoop)}}
if(lg&&hp){addEventListener('scroll',heroKick,{passive:true});addEventListener('resize',function(){curA=-1;heroKick()});heroKick()}

})();
