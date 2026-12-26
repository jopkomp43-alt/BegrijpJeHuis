(function(){
  var link=document.querySelector('link[rel="icon"]');
  if(!link)return;
  if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var SPIN_MS=5000,IDLE_MS=30000,S=64;
  var src=link.href,c=document.createElement('canvas');
  c.width=c.height=S;
  var x=c.getContext('2d'),img=new Image(),a=0,t=null,stopT=null,idleT=null,ready=false;
  function frame(){
    a+=Math.PI/18;
    var w=Math.max(Math.abs(Math.cos(a)),0.08)*S;
    x.clearRect(0,0,S,S);
    x.drawImage(img,(S-w)/2,0,w,S);
    link.type='image/png';
    link.removeAttribute('sizes');
    link.href=c.toDataURL('image/png');
  }
  function stop(){clearInterval(t);t=null;clearTimeout(stopT);link.href=src}
  function spin(){
    if(!ready||t)return;
    t=setInterval(frame,80);
    stopT=setTimeout(stop,SPIN_MS);
  }
  function armIdle(){
    clearTimeout(idleT);
    idleT=setTimeout(function(){spin();armIdle()},IDLE_MS);
  }
  function activity(){
    if(t)stop();
    armIdle();
  }
  img.onload=function(){
    ready=true;
    spin();
    armIdle();
    ['mousemove','keydown','scroll','touchstart','click'].forEach(function(e){
      window.addEventListener(e,activity,{passive:true});
    });
  };
  img.onerror=function(){link.href=src};
  img.src=src;
})();
