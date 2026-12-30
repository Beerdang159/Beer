// BeerDang • Dalat at dusk — decorative background only. No external assets.
(() => {
  'use strict';
  const mount = () => {
    if (!document.body || document.getElementById('bd-dalat-sky')) return;
    const sky = document.createElement('div');
    sky.id = 'bd-dalat-sky';
    sky.setAttribute('aria-hidden','true');
    sky.style.cssText = 'position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden;display:block;user-select:none;background:#06091c';
    const root = sky.attachShadow({mode:'open'});
    root.innerHTML = `<style>
    .sky,.air{position:absolute;inset:0;width:100%;height:100%;display:block}
    .air{overflow:hidden}
    .toast{position:absolute;width:0;height:0;display:none}
    .toast.active{display:block}
    .pair{position:absolute;left:0;top:0}
    .pair:first-child{transform:scaleX(-1)}
    .glass{position:absolute;left:0;top:0;width:14em;height:17em;image-rendering:pixelated;
      transform-origin:0 4em;transform:translate(3em,0) rotate(-8deg);
      animation:cheers 3.2s ease-in-out infinite}
    @keyframes cheers{
      0%,12%,80%,100%{transform:translate(3em,0) rotate(-8deg)}
      20%{transform:translate(3.7em,.55em) rotate(-4deg)}
      33%,35%,52%,54%{transform:translate(0,-3em) rotate(-23deg)}
      43%{transform:translate(2.15em,-1.5em) rotate(-10deg)}
      68%{transform:translate(3.8em,.4em) rotate(-5deg)}
    }
    .spark{position:absolute;left:-.5em;top:-4.25em;width:1em;height:1em;
      background:#fffbe4;box-shadow:0 0 2em #ffbf4e,0 1em #ffe381,0 -1em #ffe381,1em 0 #ffe381,-1em 0 #ffe381;
      opacity:0;animation:chink 3.2s ease-out infinite}
    .spark:nth-of-type(2){left:-3em;top:-3em;--side:-3em}
    .spark:nth-of-type(3){left:2em;top:-3em;--side:3em}
    @keyframes chink{
      0%,32.9%,48%,51.9%,67%,100%{opacity:0;transform:scale(.3)}
      33%,52%{opacity:1;transform:scale(.7)}
      38%,57%{opacity:1;transform:translate(var(--side,0em),-3em) scale(1)}
      47.9%,66.9%{opacity:0;transform:translate(var(--side,0em),-5em) scale(.35)}
    }
    i{position:absolute;display:block;background:#fff8bc;width:2px;height:2px;box-shadow:0 0 6px 1px #ffc34b;animation:glimmer 5s ease-in-out infinite alternate}
    @keyframes glimmer{0%,100%{opacity:.08;transform:translate(0,0)}55%{opacity:.9;transform:translate(12px,-19px)}}
    @media(prefers-reduced-motion:reduce){i{animation:none;opacity:.54}.glass,.spark{animation:none}}
    </style><canvas class="sky"></canvas><div class="air"></div>
    <div class="toast"><div class="pair"></div><div class="pair"></div><b class="spark"></b><b class="spark"></b><b class="spark"></b></div>`;
    if (getComputedStyle(document.body).isolation === 'auto') document.body.style.isolation='isolate';
    document.body.prepend(sky);
    const canvas = root.querySelector('canvas'), air = root.querySelector('.air');
    const ctx = canvas.getContext('2d');
    if (!ctx) {sky.remove();return;}
    // Mirror a pixel-art stein around the meeting point of the two rims.
    const toast=root.querySelector('.toast');
    const mug=[
      '   oo   oo',
      '  ooooopooo',
      ' ooooooopooo',
      'oooopooooooo',
      'ooooooooooo',
      'owowwwwwdwf',
      'foohwwwwdwffff',
      'fwhhwawdawf  f',
      'fahwwawdawf  f',
      'fwwawawdawf  f',
      'fwhwwawdawf  f',
      'fwhawawdawffff',
      'fwwwwwwwwdf',
      'faaaaaaaaaf',
      'fwwwwwwwwwf',
      'fffffffffff',
      ' fffffffff'
    ];
    const colors={o:'#fffdeb',p:'#ffe5a8',f:'#ffe9b0',h:'#fff4a4',w:'#ffb222',a:'#ea7517',d:'#b34b1a'};
    for(const side of toast.querySelectorAll('.pair')){
      const glass=document.createElement('canvas');
      glass.className='glass';glass.width=14;glass.height=mug.length;
      const ink=glass.getContext('2d');
      if(ink)mug.forEach((row,y)=>[...row].forEach((ch,x)=>{
        if(colors[ch]){ink.fillStyle=colors[ch];ink.fillRect(x,y,1,1);}
      }));
      side.append(glass);
    }
    const alphabet = {
      D:['11110','11001','11001','11001','11001','11001','11110'],
      A:['01110','11011','11011','11111','11011','11011','11011'],
      L:['11000','11000','11000','11000','11000','11000','11111'],
      T:['11111','11111','00100','00100','00100','00100','00100']
    };
    function draw(){
      const width=sky.clientWidth, height=sky.clientHeight;
      if(!width||!height)return;
      const w=canvas.width=Math.min(1200,Math.round(width*.82)),
            h=canvas.height=Math.min(960,Math.round(height*w/width));
      const c=ctx, horizon=Math.round(.684*h), wide=width>=1050;
      const cx=Math.round(w*(wide ? .782:.746)),cy=Math.round(h*.481);
      const r=Math.floor(Math.min(w*(wide ? .132:.212),h*.212));
      let seed=8427;
      function rand(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;}
      function rect(x,y,a,b,col){c.fillStyle=col;c.fillRect(Math.floor(x),Math.floor(y),Math.ceil(a),Math.ceil(b));}
      function grad(y,z,...colors){
        let g=c.createLinearGradient(0,y,0,z);
        for(const [i,col] of colors.entries())g.addColorStop(i/(colors.length-1),col);
        return g;
      }
      function glow(x,y,rad,color){
        let g=c.createRadialGradient(x,y,0,x,y,rad);
        g.addColorStop(0,color);g.addColorStop(1,'transparent');
        rect(x-rad,y-rad,rad*2,rad*2,g);
      }
      rect(0,0,w,h,grad(0,horizon,'#090b25','#20153f','#582364','#d34c79','#ff9c62'));
      glow(cx,cy,r*2.25,'#ff926e99');
      for(let i=0;i<w*h/2300;i++){
        const x=rand()*w,y=rand()*h*.49,s=rand()>.92?2:1;
        rect(x,y,s,s,'#ffebcead');
        if(s===2){rect(x-2,y,6,1,'#ffeacbb0');rect(x,y-2,1,6,'#ffeacbb0');}
      }
      const sun=grad(cy-r,cy+r,'#fff4ad','#ffc369','#ff784b','#ff367b');
      for(let y=-r;y<=r;y++){
        let a=Math.sqrt(r*r-y*y);
        if(y>0 && y%Math.max(5,Math.round(r*.094))<1+y/r*3)continue;
        rect(cx-a,cy+y,a*2,1,sun);
      }
      for(let i=0;i<42;i++){
        let x=rand()*w,y=(.38+rand()*.21)*h;
        rect(x,y,w*(.02+rand()*.15),1+rand()*2,'#ffc8a034');
      }
      function pine(x,y,size,color){
        const t=Math.max(1,Math.round(size/112));
        rect(x-t,y-size,2*t,size,color);
        for(let j=0;j<9;j++){
          const a=size*(.04+j*.017), top=y-size+j*size*.093, depth=size*(.19+j*.008);
          for(let k=0;k<24;k++){
            const span=a*(k+1)/24;
            rect(x-span*(.83+.31*rand()),top+k*depth/24,span*(1.78+.38*rand()),depth/24,color);
          }
        }
      }
      function ridge(level,amp,color,trees,tilt){
        const heights=[];
        for(let x=0;x<w;x+=3){
          const v=x/w;
          const y=Math.round(h*(level+amp*(.6*Math.sin(v*14+tilt)+.22*Math.sin(v*29+tilt)+.13*Math.cos(v*43)))+rand()*2);
          heights.push(y);
          rect(x,y,3,horizon-y+1,color);
        }
        if(trees)for(let x=0;x<w;x+=3+Math.floor(rand()*4))pine(x,heights[Math.floor(x/3)]+2,trees*(.3+rand()*.82),color);
      }
      ridge(.565,.062,'#944163',0,1.4);
      ridge(.609,.043,'#54235b',h*.031,.35);
      ridge(.652,.022,'#24163e',h*.052,1.1);
      for(let i=0;i<25;i++) {
        const x=w*rand(),y=h*(.634+rand()*.047);
        rect(x,y,w*(.02+.12*rand()),rand()*3+1,'#f394ac19');
      }
      // Warm cabin windows on the far shore.
      const dot=Math.max(1,Math.floor(Math.min(h/255,w/155)));
      const lodge=Math.round(cx-r*.39);
      const cabin=[
        '     ##          # ',
        '     ##     ##   # ',
        '    ###########  # ',
        '   ######### ### # ',
        '  #########   ###  ',
        ' #########  +  ### ',
        '  #######       #  ',
        '  #++#++##++#++##  ',
        '  #++#++##++#++##  ',
        '  ###############  '];
      cabin.forEach((line,j)=>[...line].forEach((v,i)=>{
        if(v!==' ')rect(lodge+i*dot,horizon+(j-10)*dot,dot,dot,v==='+'?'#ffd079':'#100d28');
      }));
      glow(lodge+9*dot,horizon-3*dot,13*dot,'#ff8f5038');
      rect(0,horizon,w,h-horizon,grad(horizon,h,'#ad5079','#42275d','#19133b','#080d22'));
      for(let i=0;i<w*1.5;i++){
        const p=rand(), y=horizon+p*(h-horizon), x=rand()*w;
        if(Math.abs(x-lodge-9*dot)<9*dot && p<.2)rect(x,y,rand()*dot*4,1,'#ffc061ab');
        const lit=Math.abs(x-cx)<r*(.25+rand()*.75+p*.48);
        rect(x,y,2+rand()*w*.039,1+p,lit?'rgba(255,176,103,'+(.81*(1-p)*rand())+')':'#130f354d');
      }
      for(let side of [-1,1]){
        const end=side===1?.132:.52;
        for(let i=0;i<105;i++){
          const u=rand(), x=side===1?w-u*w*end:u*w*end;
          const y=h*(.742-u*.069);
          pine(x,y,h*(.04+.15*rand())*(1-u*.73),'#11122e');
          rect(x-4,y-3,10,5,'#11122e');
        }
      }
      function bank(side,base,scale,color){
        for(let x=0;x<w;x+=3){
          const f=side===1?x/w:1-x/w;
          const y=h*(base+f*scale+.023*Math.sin(f*12+base*8));
          if(y<h)rect(x,y,4,h-y,color);
        }
      }
      bank(1,.68,.42,'#0d122a');bank(-1,.745,.59,'#0b1027');
      for(let side of [-1,1])for(let i=0;i<18;i++){
        const u=rand(), x=side===1?w*(1-u*.119):w*u*.43;
        pine(x,h*(.82+.24*u),h*(.26+.37*rand())*(1-u*.77),'#070d21');
      }
      pine(w*.973,h*.865,h*.69,'#050918');
      pine(w*.899,h*.91,h*.404,'#050918');
      bank(-1,.853,.34,'#050918');bank(1,.823,.32,'#050918');
      // Keep the terminal side quiet, including when the viewport narrows.
      const shade=c.createLinearGradient(0,0,w,0);
      shade.addColorStop(0,'#030714f7');
      shade.addColorStop(wide?Math.min(.64,640/width):.5,'#040921dd');
      shade.addColorStop(wide ? .69:.92,wide?'#08051c07':'#04081986');
      shade.addColorStop(1,'#04051c1a');
      rect(0,0,w,h,shade);
      const unit=Math.floor(Math.min(w*.41/29,h*.068/7));
      toast.classList.toggle("active",wide && unit>=3);
      if(wide && unit>=3){
        const drawType=(dx,dy,ink)=>{
          [...'DALAT'].forEach((ch,j)=>alphabet[ch].forEach((row,y)=>[...row].forEach((bit,x)=>{
            if(bit==='1')rect(cx-14.5*unit+(j*6+x)*unit+dx,h*.15+y*unit+dy,unit,unit,ink);
          })));
        };
        drawType(0,unit,'#531850');drawType(0,.55*unit,'#ff5364');drawType(0,0,'#fff0b2');
        c.textAlign='center';
        c.font='bold '+Math.max(11,unit*1.65)+'px monospace';
        c.fillStyle='#73ffdf';c.fillText('B E E R D A N G',cx,h*.124);
        c.fillStyle='#ffd991';c.fillText('C H E E R S !',cx,h*.15+unit*10.7);
        // Keep motion independent from the static landscape.
        toast.style.left=(100*cx/w)+'%';
        toast.style.top='84.8%';
        toast.style.fontSize=Math.min(width*.0036,height*.004) + 'px';
        c.fillStyle='#ffdca4';c.fillText('COLD BEER  /  WARM HEARTS',cx,h*.936);
      }
      air.replaceChildren();
      for(let i=0;i<42;i++){
        const spark=document.createElement('i');
        spark.style.cssText='left:'+rand()*99+'%;top:'+(6+rand()*93)+'%;animation-delay:-'+rand()*9+'s;animation-duration:'+(4+rand()*5)+'s';
        air.append(spark);
      }
    }
    draw();
    if('ResizeObserver' in window) new ResizeObserver(draw).observe(sky);
  };
  if(document.body)mount();else document.addEventListener('DOMContentLoaded',mount,{once:true});
})();
