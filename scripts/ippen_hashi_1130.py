#!/usr/bin/env python3
"""本文は端まで流して両端そろえ、カードの見出しは中央（2026-11-30 ちゃん）。
<wbr> のあるページの </head> の前に印を1つ入れる。2回かけても同じ。
ページを作り直す台本を流したら、最後にもう一度かける。"""
import pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent.parent
BLOCK = """<style id="hashi1130">.hj.hj.hj{text-align:justify!important;text-justify:inter-character;word-break:normal!important;overflow-wrap:anywhere!important;text-wrap:wrap!important;line-break:strict}.hj.hj wbr{display:none!important}.hj.hj :is(a,span,small,strong,b,label){word-break:normal!important}.hj.hj span.kn.kn:not(#brk){white-space:normal!important}.hj.hj.hj.hj-b{line-break:anywhere}.hj.hj.hj.hj-l{text-align:left!important}.hj-c.hj-c.hj-c{text-align:center!important;justify-content:center!important;align-self:stretch!important}body.kata .ncard span.nn.nn{text-align:center!important;justify-content:center!important;align-items:center!important;align-self:stretch!important;width:100%!important}</style>
<script id="hashi1130js">(function(){function f(){var skip='nav,header,footer,table,.toc,.crumb,.say,.kgp,.hero';document.querySelectorAll('p,li,dd,blockquote,.ncard span.tl').forEach(function(e){var s=getComputedStyle(e),a=s.textAlign,w=e.clientWidth;var card=e.matches('.ncard span.tl');if((card||a==='start'||a==='left'||a==='justify')&&e.textContent.replace(/\\s/g,'').length>(card?8:20)&&(card||!w||w>250)&&parseFloat(s.fontSize)<17.5&&!e.closest(skip)&&!e.querySelector('ul,ol,div,table,p'))e.classList.add('hj'),/\\d:\\d\\d:\\d\\d/.test(e.textContent)&&e.classList.add('hj-b')});document.querySelectorAll('h3,h4').forEach(function(h){var b=h.parentElement;if(!b||b.firstElementChild!==h||b.matches('section,main,article,body')||h.closest(skip))return;var s=getComputedStyle(b);if(parseFloat(s.borderTopLeftRadius)>=8&&(parseFloat(s.borderTopWidth)>0||s.backgroundColor!=='rgba(0, 0, 0, 0)'))h.classList.add('hj-c')})}function w(e){var s=getComputedStyle(e),fs=parseFloat(s.fontSize),u=fs+(parseFloat(s.letterSpacing)||0),t=document.createTreeWalker(e,4),n,p=null,L={},r=document.createRange();while(n=t.nextNode())for(var i=0;i<n.length;i++){var c=n.data.charAt(i);if(!/[\\u3001-\\u30f6\\u4e00-\\u9fa0]/.test(c)){p=null;continue}r.setStart(n,i);r.setEnd(n,i+1);var b=r.getClientRects()[0];if(!b){p=null;continue}if(p&&Math.abs(p.top-b.top)<fs*.5){var k=Math.round(p.top);(L[k]=L[k]||[]).push((b.left-p.left)/u)}p=b}for(var k in L){var a=L[k].sort(function(x,y){return x-y});if(a.length>=3&&a[a.length>>1]>1.2)return true}return false}function g(){var a=Array.prototype.slice.call(document.querySelectorAll('.hj'));a.forEach(function(e){e.classList.remove('hj-l')});a.filter(function(e){return e.getClientRects().length&&w(e)}).forEach(function(e){e.classList.add('hj-l')})}var q;function later(){clearTimeout(q);q=setTimeout(g,150)}function go(){f();g();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(later);addEventListener('load',later);addEventListener('resize',later);document.addEventListener('toggle',later,true)}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()})();</script><!--hashi1130-end-->
"""

n = 0
for f in ROOT.rglob("*.html"):
    s = f.read_text(encoding="utf-8")
    if "<wbr" not in s or "</head>" not in s:
        continue
    t = re.sub(r'<style id="hashi1130">.*?<!--hashi1130-end-->\n', "", s, flags=re.S)
    t = t.replace("</head>", BLOCK + "</head>", 1)
    if t != s:
        f.write_text(t, encoding="utf-8")
        n += 1
print("直したページ", n)
