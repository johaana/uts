import { NextResponse } from 'next/server';

/**
 * @fileOverview Utsavs Widget Loader API v1.1
 * Returns hardened JS for secure iframe injection.
 */
export async function GET() {
  const site = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.utsavs.com';
  const js = `(function(){
var s=document.currentScript,c=document.getElementById('utsavs-date-widget');
if(!s||!c)return;
var w=s.getAttribute('data-widget')||'';
if(!/^[0-9a-f]{16}$/.test(w))return;
var co=(s.getAttribute('data-country')||'IN').toUpperCase();
if(!/^[A-Z]{2}$/.test(co))co='IN';
var th=s.getAttribute('data-theme')==='light'?'light':'dark';
var col=s.getAttribute('data-color')||'';
if(!/^#[0-9a-fA-F]{6}$/.test(col))col='';
var u=${JSON.stringify(site)}+'/widgets/date-intel?widget='+encodeURIComponent(w)+'&country='+encodeURIComponent(co)+'&theme='+th+(col?'&color='+encodeURIComponent(col):'');
var f=document.createElement('iframe');
f.src=u;
f.referrerPolicy='origin';
f.loading='lazy';
f.style.cssText='width:100%;height:420px;border:0;border-radius:24px';
c.innerHTML='';
c.appendChild(f);
window.addEventListener('message',function(e){
if(e.origin!==${JSON.stringify(site)}||e.source!==f.contentWindow)return;
var d=e.data;
if(d&&d.type==='utsavs-resize'&&typeof d.height==='number'){
f.style.height=Math.min(Math.max(d.height,200),1200)+'px';
}
});})();`;

  return new NextResponse(js, { 
    headers: { 
      'Content-Type': 'application/javascript; charset=utf-8', 
      'Cache-Control': 'public, max-age=3600' 
    } 
  });
}
