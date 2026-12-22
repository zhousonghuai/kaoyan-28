/* 74LS90 八进制计数器 8421 接法连接图 */
(function(){
  var B64 = 'H4sIAAAAAAAAE8WY3WobRxTH7/MUw5RCC5Z15mO/ildgy4Re9EJynkCRVtK2612z2lpyr+xAGqfYLiQ1tHUo5MKlEFoCBWOM3LxLI23tK71C2d3R2rGllZwoo6thR8PMf37n6JwzZ6m12UCddcdtmbgZBBtf5PPtdnuxzRY9v5GnAJBvbTYw2rSt9orXMTEgQIRQQJoKGLXtWtA0cTSBUdOyG83AxNEvhXtLvlUN0gUAn14tSL7qtuOYuN20AwvnC/eWAqsToI6JlWjjLRNzwCiay1XcatPzTbxu12qOhVHdc4NcvbJuO1smLtlu437FbaAHxQX0peVsWoFdrSygZd+uOGJty/7OMjHVxWdbyHjoObWhjE/IfaarHBc0/tUDA1D/8auLN0f93ZOLv16Gh6/7v/wx6O7qnBK0UlwddJ8u5SNpI1RrdMaq4YZq1/PX4zWJbqZxohBc6P+4f/n7bnj6+PLoJPz7cND9NXzxNDzc/e+Hk3B7BwEADM5/A0LIoLtHAAD1Ts8u3jwJT1+G2zvpdWKjdUzM9OQ6RLmyMtWuGZlHwvxOZMxUS71ex6gV+N43VkSUkOFXbrjDovquqYkSn8KYMg21DzEvIUPb3jbdUIU6lYrpbRftm2U7/lBRVIYL/e6j8M/j3tlernf2U66/v5O4Xip0w3O2HNu10IZnu0Er4gULlABiejwON3Q915pkAJ5ORTt+7dmuiX3vW7f2zny1sjGcvm4vZtCYFCXaDVKtoOIHdzEXMbLZxAYrlsgECKqAoM4BgioLAs2GwAQENgcITBKENfiMfD4BgyEwGHPAYEjDQCdg4FqCgWvyMXBNEgZjojcokGBQQD4GBaRhyPIGVUmyhAZys4TK9DFZwoo2mDGE8vIEAqogIDE6pgRuRcePQmAlmwATPsDm4ANMjg8UJxAQPiAzQ6YE5PjA6ngChItqkcmNA4YyJgy8R3FPpyqUMlICiMzI5GTGkQLinMTk5KTxBGCOAmIC0cjmIIDq8cGI0TsKYDM8XhXHq3M5ntPkeE4/8vFpSQRJH0HRZv221qbri4QHx/0Xr8cHBlEcRe2sdCQASEmH+I3JMguIGrdq+m231T+EHOGiA6Pf7IONKibvAG5SOkkuUygvo3+/f4YyX58ip8bQhqNKAVG4GpmmxH95FnnASHy1KlWpOiN8I8MOEyaUkf9HCzCEAAlv0/EEQO7jWKGJB6vGrDu5JNuFhUMV1pCJrhVGt1q1fMa9WnKzBTkmJl3887z/5Ozy1c+984Pe+T4qr6JyEZVXUHl50D0qlohZLA26e8USNeOZ8ioKD45R3AN5u70TNwEG3aM1AyXR7e32o/SSUbu+8D9Hx5Iw1hcAAA==';
  var SVG = null;
  function apply(){
    if(!SVG) return;
    var els = document.querySelectorAll('[data-defig="ls90_8421_8"]');
    for(var i=0;i<els.length;i++){
      var el=els[i];
      if(el.getAttribute('data-loaded')) continue;
      el.innerHTML = SVG;
      var s=el.querySelector('svg');
      if(s){ s.removeAttribute('width'); s.removeAttribute('height'); s.style.width='100%'; s.style.height='auto'; s.style.display='block'; s.style.margin='0 auto'; }
      el.setAttribute('data-loaded','1');
    }
  }
  try{
    var bin=Uint8Array.from(atob(B64), function(c){return c.charCodeAt(0);});
    var ds=new DecompressionStream('gzip');
    new Response(new Blob([bin]).stream().pipeThrough(ds)).text().then(function(text){
      SVG=text;
      apply();
      var mo=new MutationObserver(apply);
      mo.observe(document.body,{childList:true,subtree:true});
    }).catch(function(e){ console.error('ls90 8 fig failed', e); });
  }catch(e){ console.error('ls90 8 fig unavailable', e); }
})();
