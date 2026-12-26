(function(){
  var link=document.querySelector('link[rel="icon"]');
  if(!link)return;
  if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var src=link.href,S=64,c=document.createElement('canvas');
  c.width=c.height=S;
  var x=c.getContext('2d'),img=new Image(),a=0,t=null;
  img.onload=function(){start();document.addEventListener('visibilitychange',function(){document.hidden?stop():start()})};
  img.onerror=function(){link.href=src};
  img.src=src;
  function frame(){
    a+=Math.PI/18;
    var w=Math.max(Math.abs(Math.cos(a)),0.08)*S;
    x.clearRect(0,0,S,S);
    x.drawImage(img,(S-w)/2,0,w,S);
    link.type='image/png';
    link.removeAttribute('sizes');
    link.href=c.toDataURL('image/png');
  }
  function start(){if(!t)t=setInterval(frame,80)}
  function stop(){clearInterval(t);t=null;link.href=src}
})();
