/* 74LS90 八/九进制计数器 5421 接法连接图 */
(function(){
  var B64 = {"ls90_5421_8":"H4sIAAAAAAAAE8WZW2sbRxSA3/MrhiktLcjSmdteWq/Algl96IPl/AJFWknbyrtG2lpyn+xAGifEDrQ1vTgU8uASCC2BgmOM3EB+SiNt7Sf9hbJX+aKbY3n0dLSj1Zwz3zmac+bMfGO9glqrNbth4Krrrn2eyTSbzXSTpZ16JUMBINNYr2C0bpnNRadlYECACKGAVAUwalolt2pgfwCjqmlVqq6B/W+yd+brZtFNXgD4uP9C+FS2ajUDN6uWa+JM9s68a7Zc1DKw8CfeMDAHjPyxuYJdrDp1A69apVLNxKjs2O5cubBq1TYMvGzZlbsFu4Lu5VLoS7O2brpWsZBCC3WrUIvebVjfmQamWvTYjMy479RKsRkfkbtMUzjOqvyrezqg7sNXp2/3u9uHp3+98PZed3992WtvC04JWswt9dqP5zO+aQOsVumUrYZLVttOfTV4J7SbqZwIgrPdZztnf2x7Rw/P9g+9v/d67d+854+9ve3/nhx6m1sIAKB38jsQgPebWwRiQQJBoNfeJ0AI6hwdn7595B298Da3kjUGnmwZmGnhGonou56q5zzPfWvrLd/DiYHlchmjhlt3vjF9zITET3PxDGnlov+JCLQwJiZBeROfExI7/Ko/YyuUiayY3KH+vKMcyu8LoTCc7bYfeH8edI6fznWOf5rr7myF8ZgYuubUNmqWbaI1x7Ldhs8LUpQAYlog4wltxzbHOYAnQ/6MXzuWbeC6861dujBeLKzFw+f9xXQakKJEvUSq4Rbq7nXcRfTRbAKH5ZbJGAhKBEGZAQRFFgQ6GgKLILAZQGCSIKzAp+SzMRj0CIM+Awy6NAx0DAauhhi4Kh8DVyVh0MdGg4AQgwD5GARIwzAqGhQRZgkV5GYJhWlDsoTpTzBlCPmlMQSUiIDE3TEhcGV3vBUCC6MJsCgG2AxigMmJgcUxBKIYkJkhEwJyYiA3nADhUaHE5P4LdDHkT/ABxT2dqFAakRIgyoxMTmYcaECQk5icnDScAMzQgICAL9kMDKBaoBgxek0D2BTVK5F6ZSbqOQ3Vc3rL6pOSCMI+glCnfbZWJ2uWeLsH3eevh28MUXHk97gSSQCQSERw0GYjS6gSN0va1bDVbkKO8KgDo11ujg0qJq8Bblw6CReTzS+hf7//AZ0/gsfNIU2L23b95pB+rjdE/EbK5D0hjjPZftKgIh3NrkP65m0hNqapFmSOTwqra19Ey7waIhqHFGeANC2Qt7xxDdGvilC/KmaiX9Bw/YLKX7+uQoprNC2Q374MP8rPHvFZQqN9GUQFlxEVIwpbDfoyCBMuI0xGnTW0vgzihsuIm0GFbxIuiAC/8FEFQBT6kqkiKEzYUHClIlWoMqVNfmBxxKIaXcYpZbABemSAhA7acAIgt4UXROaGgRV92pdQZHTmiQIqu4IMlF949yafe/fm3EH2ym0Tn/J1E7l8YTKkgjr958fuo+OzV790TnY7Jzsov4DySyifQ/nFXns/t0yN3HKv/TS3TIz8Uq+9vwLI2z3oHO2e/fwy/K0/qKOwEnu/+SBZon/fmP0fhi3q+pccAAA=","ls90_5421_9":"H4sIAAAAAAAAE8WZS28jRRCA7/srWo1AIPlR/ZgXylhKbK04cLCzv8Brj+0BZyayh9jhlKwEm0WbIAERDy9IewhaCYFWQgohcliJn8LaQ3LyX0DztBM/wzrtU3k6k67qr2q6qqvXmjtV1N6qW00d1xxn+/10utVqpVosZTeqaQoA6eZOFaMd02ht2G0dAwJECAWkyIBRyyw7NR17AxjVDLNac3Ts/SVzb61hlJz4BYC3hy8ETxWzXtdxq2Y6Bk5n7q05RttBbR1L3sS7OuaAkTeWLFqlmt3Q8ZZZLtcNjCq25SQrxS2zvqvjvGlV7xetKnqQTaAPjPqO4ZilYgKtN8xiPXy3aX5q6Jiq4WMrNOOhXS9HZrxF7jNV5jij8A8faIB6f/54+arTPzi9/O25e/yy//2LQfdA4pSgjWxu0H2ylvZMm2C1QpdsNdyw2rIbW/47gd1M4UQiONP/8vDq5wP37LOrzqn7+/Gg+4P77Il7fPDvF6fu3j4CABhc/AQE4PXePoFIEF+Q4ImQQbdDCADqnZ1fvnrsnj139/bjpfoObeuYqcFSiTSMAKqMBAD3jG60PUfHdlYqFYyaTsP+2PBoExI9JaMZUvL1MCCSr4UxaRGib+J6QiK/j7s1skJeyIrF/erNO8uv/KEkyQxn+t1H7q8nvfOnyd75N8n+4X4QlrGh23Z9t25aBtq2TctperwgQQkgpvoymtCyLWOeA3g85M34kW1aOm7Yn1jla+Ol4nY0POovplGfFCXKDVJNp9hwbuMuos1m4zssmydzIMghBHkFEGRREOhsCCyEwFYAgQmCsAnvkvfmYNBCDNoKMGjCMNA5GLgSYOCKeAxcEYRBmxsNEgQYJBCPQQJhGGZFgywFWUIBsVlCZuqULGF4EywZQiE3h4AcEhC4O8YExnbHOyGwPpsAC2OArSAGmJgY2JhDIIwBkRkyJiAmBrLTCRAeFkpM7FegSVM+gv9R3NOFCqUZKQHCzMjEZMaJBvg5iYnJSdMJwAoN8Al4kq3AAKr6ihGjtzSALVG9HKqXV6Ke00A9p3esPi6JIOgjSMqyz9bKYj0T9+ik/+zl9I0hLI68Vlcsve6IFAv/oM1mllBlbpTV8bBV34Qc4WEHRr3ZI5tUTN4C3Lx0EiwmU8ihfz7/Co0ewaPmkKpG3bthc0gb6Q35ncLFe0IcpzPDpEGlVDi7rKYWag/OXC6b01vzM8c74RLHw0PlkOAMkKr68o43rSn6FSnQ731DgvVrCiS4DClAXgcx+Cl+547qeJUOpe8VLsIrM45WKgyl7yYuwk2TarzYO4gAv/ZTAUAUhpIpkp+D2VQ7yyUqU3lJ+9nEOoCF5aiIgnyyAVpogIBm0XQCILZbJdFgZ5W1ZV+7kNmbbBhQmU2ko8L633+MnNnH7lb4ki9XyM17gSmFwuVfX/cfn1/98l3v4qh3cYgK66iQQ4UsKmwMup1snurZ/KD7NJsneiE36HY2AblHJ72zo6tvXwT/6w1qKCg4Xu89ipfo3a5l/gPdTDyChRsAAA=="};
  var FIG = null;
  function apply(){
    if(!FIG) return;
    var keys = Object.keys(FIG);
    for(var k=0;k<keys.length;k++){
      var els = document.querySelectorAll('[data-defig="'+keys[k]+'"]');
      for(var i=0;i<els.length;i++){
        var el=els[i];
        if(el.getAttribute('data-loaded')) continue;
        el.innerHTML = FIG[keys[k]];
        var s=el.querySelector('svg');
        if(s){ s.removeAttribute('width'); s.removeAttribute('height'); s.style.width='100%'; s.style.height='auto'; s.style.display='block'; s.style.margin='0 auto'; }
        el.setAttribute('data-loaded','1');
      }
    }
  }
  try{
    var bin=Uint8Array.from(atob(B64.ls90_5421_8), function(c){return c.charCodeAt(0);});
    var bin2=Uint8Array.from(atob(B64.ls90_5421_9), function(c){return c.charCodeAt(0);});
    Promise.all([
      new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream('gzip'))).text(),
      new Response(new Blob([bin2]).stream().pipeThrough(new DecompressionStream('gzip'))).text()
    ]).then(function(arr){
      FIG = { ls90_5421_8: arr[0], ls90_5421_9: arr[1] };
      apply();
      var mo=new MutationObserver(apply);
      mo.observe(document.body,{childList:true,subtree:true});
    }).catch(function(e){ console.error('ls90 5421 fig failed', e); });
  }catch(e){ console.error('ls90 5421 fig unavailable', e); }
})();
