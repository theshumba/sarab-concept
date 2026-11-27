(function(){
  HTMLElement.prototype._initPreferredSizing=HTMLElement.prototype._initPreferredSizing||function(){};
  var S=window.Shopify=window.Shopify||{};
  S.routes=S.routes||{root:"/"};
  S.analytics=S.analytics||{publish:function(){}};
  var NOTE=document.documentElement.getAttribute("data-shop-note")||"The shop opens at launch.";
  var real=window.fetch?window.fetch.bind(window):null;
  function reply(body,type){return Promise.resolve(new Response(body,{status:200,headers:{"Content-Type":type}}))}
  function page(inner){return reply("<!doctype html><html><body>"+inner+"</body></html>","text/html")}
  function json(o){return reply(JSON.stringify(o),"application/json")}
  window.fetch=function(input,init){
    var url=typeof input==="string"?input:(input&&input.url)||"",u;
    try{u=new URL(url,location.href)}catch(e){return real(input,init)}
    if(u.origin!==location.origin)return json({});
    var p=u.pathname,q=u.search;
    if(/^\/cart(\.js)?$/.test(p)&&!q)return json({token:"static",items:[],item_count:0,total_price:0,currency:"GBP"});
    if(/^\/cart\//.test(p))return json({status:422,message:"Cart",description:NOTE});
    if(/^\/products\/.+\.js$/.test(p))return json({status:404,description:NOTE});
    if(/^\/search\/suggest/.test(p)||/section_id=predictive-search/.test(q))
      return page('<div id="shopify-section-predictive-search"><p style="padding:16px 0">'+NOTE+'</p></div>');
    if(/section_id=|sections=|[?&]view=/.test(q)||/^\/recommendations\//.test(p))
      return page('<div js-lookbook-content></div><cart-items></cart-items><product-recommendations></product-recommendations>');
    return real(input,init);
  };
  document.addEventListener("submit",function(e){
    var a=e.target.getAttribute("action")||"";
    if(/^\/(search|localization|cart|account|contact)/.test(a))e.preventDefault();
  },true);
})();
