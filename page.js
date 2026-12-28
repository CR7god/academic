const byId=id=>document.getElementById(id);
let chinese=false;
const translations=[...document.querySelectorAll('[data-cn]')].map(el=>[el,el.innerHTML]);
byId('language').onclick=()=>{
  chinese=!chinese;
  document.documentElement.lang=chinese?'zh-CN':'en';
  for(const [el,english] of translations){
    if(chinese) el.textContent=el.dataset.cn;
    else el.innerHTML=english;
  }
  byId('language').textContent=chinese?'EN':'中文';
  byId('language').lang=chinese?'en':'zh-CN';
  byId('copy').ariaLabel=chinese?'复制邮箱':'Copy email';
};
byId('copy').onclick=async()=>{
  const link=document.querySelector('.contact a');
  try{
    await navigator.clipboard.writeText(link.textContent);
    byId('status').textContent=chinese?'邮箱已复制':'Email copied';
  }catch{
    const range=document.createRange();
    range.selectNodeContents(link);
    const selection=getSelection();
    selection.removeAllRanges();selection.addRange(range);
    byId('status').textContent=chinese?'邮箱已选中，请复制':'Email selected · Copy to clipboard';
  }
  setTimeout(()=>byId('status').textContent='',2400);
};
