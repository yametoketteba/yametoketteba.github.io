const toggle=document.querySelector('.nav-toggle');
const menu=document.querySelector('.nav-menu');
toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));menu.classList.toggle('is-open',open);});
document.addEventListener('keydown',event=>{if(event.key==='Escape'){const open=document.querySelector('details[open]');if(open){open.open=false;open.querySelector('summary').focus();}else if(toggle.getAttribute('aria-expanded')==='true'){toggle.click();toggle.focus();}}});
document.addEventListener('click',event=>{for(const d of document.querySelectorAll('details[open]'))if(!d.contains(event.target))d.open=false;});
// 確認用URLでは、会話の候補番号を表示してページ移動時も保持する。
if(new URLSearchParams(location.search).get('review')==='1'){
 document.body.classList.add('review-mode');
 const notice=document.createElement('p');notice.className='review-notice';notice.textContent='確認用表示：候補番号は更新候補一覧の1〜24に対応しています。';
 document.querySelector('main').prepend(notice);
 for(const a of document.querySelectorAll('a[href]')){
  const url=new URL(a.href,location.href);
  if(url.origin===location.origin&&(/\.html$/.test(url.pathname)||url.pathname.endsWith('/'))){url.searchParams.set('review','1');a.href=url.href;}
 }
 for(const details of document.querySelectorAll('.news-archive'))details.open=true;
}
