/* ═══════════════════════════════════════════════════════
   FORGE share.js  —  Shareable Workout Card Generator
   Canvas-based, no external deps, download + copy
   ═══════════════════════════════════════════════════════ */

var SHARE = (function(){

  /* ── Open the share modal for a given workout entry ── */
  function openCard(workoutOrId){
    var user=FORGE.getUser();
    var workout=workoutOrId;
    if(typeof workoutOrId==='string'||typeof workoutOrId==='number'){
      workout=(user.workouts||[]).find(function(w){return String(w.id)===String(workoutOrId);});
    }
    if(!workout) workout=getLastWorkout(user);
    if(!workout){FORGE.toast('No workout to share yet','err');return;}

    /* Remove any existing modal */
    var existing=document.getElementById('share-modal-wrap');
    if(existing) existing.remove();

    var wrap=document.createElement('div');
    wrap.id='share-modal-wrap';
    wrap.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.9);z-index:400;display:flex;align-items:flex-start;justify-content:center;backdrop-filter:blur(12px);padding:20px;overflow-y:auto;';

    wrap.innerHTML=
      '<div class="share-modal-inner">'+
        '<div class="share-modal-head">'+
          '<div>'+
            '<div style="font-family:\'Bebas Neue\';font-size:24px;letter-spacing:2px;">SHARE WORKOUT</div>'+
            '<div style="font-size:11px;color:var(--accent);letter-spacing:2px;font-family:\'Space Mono\';">WORKOUT CARD</div>'+
          '</div>'+
          '<button onclick="SHARE.close()" style="background:var(--bg);border:1px solid var(--border);border-radius:8px;padding:6px 12px;color:var(--muted);cursor:pointer;font-size:14px;">✕</button>'+ 
        '</div>'+ 

        /* Style selector */
        '<div class="share-theme-row">'+
          '<button class="share-style-btn active" id="sty-dark" onclick="SHARE.setStyle(\'dark\',this)">Dark</button>'+ 
          '<button class="share-style-btn" id="sty-fire" onclick="SHARE.setStyle(\'fire\',this)">Fire</button>'+ 
          '<button class="share-style-btn" id="sty-minimal" onclick="SHARE.setStyle(\'minimal\',this)">Minimal</button>'+ 
        '</div>'+ 

        /* Canvas preview */
        '<div class="share-canvas-wrap">'+
          '<canvas id="share-canvas"></canvas>'+ 
        '</div>'+ 

        /* Action buttons */
        '<div class="share-actions">'+
          '<button class="share-card-btn" onclick="SHARE.download()">⬇ Download Image</button>'+ 
          '<button class="share-native-btn" onclick="SHARE.copyImage()">📋 Copy to Clipboard</button>'+ 
        '</div>'+ 
      '</div>';

    document.body.appendChild(wrap);
    wrap.onclick=function(e){if(e.target===wrap) SHARE.close();};

    /* Render with default style */
    currentWorkout=workout;
    currentStyle='dark';
    renderCard(workout,'dark');
  }

  var currentWorkout=null;
  var currentStyle='dark';

  function getLastWorkout(user){
    var wk=(user.workouts||[]).filter(function(w){return !w.isRevive;});
    return wk.length?wk[wk.length-1]:null;
  }

  function setStyle(style,btn){
    currentStyle=style;
    document.querySelectorAll('.share-style-btn').forEach(function(b){b.classList.remove('active');});
    if(btn) btn.classList.add('active');
    renderCard(currentWorkout,style);
  }

  function close(){
    var wrap=document.getElementById('share-modal-wrap');
    if(wrap) wrap.remove();
  }

  /* ══════════════════════════════════════
     CARD RENDERER — pure canvas
  ══════════════════════════════════════ */
  function renderCard(workout,style){
    var canvas=document.getElementById('share-canvas');
    if(!canvas) return;

    /* Card dimensions: width fixed 1080, height grows to fit all exercises */
    var W=1080;
    var ROW_H=72, ROW_STEP=82;
    var exsAll=workout.exercises||[];
    var exStartY=728; /* y-position where exercise rows begin (after label) */
    var H=Math.max(1350, exStartY+exsAll.length*ROW_STEP+170);
    canvas.width=W; canvas.height=H;
    var ctx=canvas.getContext('2d');

    var styles={
      dark:{
        bg:'#0A0A0B', card:'#111113', accent:'#FF6B2B', accent2:'#FF9A5C',
        text:'#F5F5F5', muted:'#6B6B6F', border:'rgba(255,255,255,0.08)',
        grad1:'#FF6B2B', grad2:'#FF9A5C'
      },
      fire:{
        bg:'#1A0800', card:'#2A1000', accent:'#FF6B2B', accent2:'#FFD166',
        text:'#FFF8F0', muted:'#CC8855', border:'rgba(255,107,43,0.2)',
        grad1:'#FF3300', grad2:'#FF9900'
      },
      minimal:{
        bg:'#F5F5F0', card:'#FFFFFF', accent:'#111113', accent2:'#444448',
        text:'#111113', muted:'#888888', border:'rgba(0,0,0,0.1)',
        grad1:'#111113', grad2:'#444448'
      }
    };
    var s=styles[style]||styles.dark;

    /* ── Background ── */
    ctx.fillStyle=s.bg;
    ctx.fillRect(0,0,W,H);

    /* Noise texture overlay */
    var imageData=ctx.getImageData(0,0,W,H);
    var data=imageData.data;
    for(var i=0;i<data.length;i+=4){
      var noise=(Math.random()-.5)*12;
      data[i]=Math.max(0,Math.min(255,data[i]+noise));
      data[i+1]=Math.max(0,Math.min(255,data[i+1]+noise));
      data[i+2]=Math.max(0,Math.min(255,data[i+2]+noise));
    }
    ctx.putImageData(imageData,0,0);

    /* Gradient orb top-right */
    var orb=ctx.createRadialGradient(W*0.85,H*0.1,0,W*0.85,H*0.1,W*0.55);
    orb.addColorStop(0,hexToRGBA(s.grad1,.18));
    orb.addColorStop(1,'transparent');
    ctx.fillStyle=orb;
    ctx.fillRect(0,0,W,H);

    /* Gradient orb bottom-left */
    var orb2=ctx.createRadialGradient(W*0.1,H*0.9,0,W*0.1,H*0.9,W*0.45);
    orb2.addColorStop(0,hexToRGBA(s.grad1,.1));
    orb2.addColorStop(1,'transparent');
    ctx.fillStyle=orb2;
    ctx.fillRect(0,0,W,H);

    var pad=64;

    /* ── FORGE logo badge ── */
    roundRect(ctx,pad,pad,180,68,14);
    ctx.fillStyle=s.card;
    ctx.fill();
    ctx.strokeStyle=s.border;
    ctx.lineWidth=2;
    ctx.stroke();

    ctx.fillStyle=s.accent;
    ctx.font='bold 28px "Bebas Neue", sans-serif';
    ctx.letterSpacing='4px';
    ctx.fillText('FORGE',pad+20,pad+44);

    /* ── Date ── */
    var d=new Date(workout.date||Date.now());
    var dateStr=d.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'}).toUpperCase();
    ctx.fillStyle=s.muted;
    ctx.font='28px "Space Mono", monospace';
    ctx.fillText(dateStr,pad,pad+130);

    /* ── Workout name ── */
    ctx.fillStyle=s.text;
    ctx.font='bold 120px "Bebas Neue", sans-serif';
    var nameStr=workout.name.toUpperCase();
    /* Wrap if too long */
    var maxW=W-pad*2;
    var words=nameStr.split(' ');
    var lines=[]; var cur='';
    words.forEach(function(word){
      var test=cur?(cur+' '+word):word;
      if(ctx.measureText(test).width>maxW&&cur){lines.push(cur);cur=word;}
      else cur=test;
    });
    if(cur) lines.push(cur);
    lines.slice(0,2).forEach(function(line,li){
      ctx.fillText(line,pad,pad+240+li*120);
    });

    /* ── Accent underline ── */
    var gradLine=ctx.createLinearGradient(pad,0,pad+400,0);
    gradLine.addColorStop(0,s.grad1);
    gradLine.addColorStop(1,s.grad2);
    ctx.fillStyle=gradLine;
    ctx.fillRect(pad,pad+280+(lines.length-1)*120,220,6);

    /* ── Stats row ── */
    var dur=Math.round((workout.duration||0)/60);
    var vol=workout.totalVolume||0;
    var sets=((workout.exercises||[]).reduce(function(s,e){return s+(e.sets&&e.sets.length||0);},0));
    var exCount=(workout.exercises||[]).length;

    var stats=[
      {val:dur+'m',     label:'DURATION'},
      {val:vol>=1000?(vol/1000).toFixed(1)+'K':String(vol), label:'KG VOLUME'},
      {val:String(sets),  label:'SETS'},
      {val:String(exCount),label:'EXERCISES'},
    ];

    var statsY=pad+420;
    var statW=(W-pad*2)/4;

    /* Stats card bg */
    roundRect(ctx,pad,statsY,W-pad*2,160,20);
    ctx.fillStyle=s.card;
    ctx.fill();
    ctx.strokeStyle=s.border;
    ctx.lineWidth=2; ctx.stroke();

    stats.forEach(function(stat,i){
      var x=pad+statW*i;
      var midX=x+statW/2;

      /* Value */
      ctx.fillStyle=s.accent;
      ctx.font='bold 60px "Bebas Neue", sans-serif';
      ctx.textAlign='center';
      ctx.fillText(stat.val,midX,statsY+88);

      /* Label */
      ctx.fillStyle=s.muted;
      ctx.font='22px "Space Mono", monospace';
      ctx.fillText(stat.label,midX,statsY+130);

      /* Divider */
      if(i<stats.length-1){
        ctx.strokeStyle=s.border;
        ctx.lineWidth=1.5;
        ctx.beginPath();
        ctx.moveTo(x+statW,statsY+30);
        ctx.lineTo(x+statW,statsY+130);
        ctx.stroke();
      }
    });
    ctx.textAlign='left';

    /* ── Exercises list ── */
    var exY=statsY+200;

    ctx.fillStyle=s.muted;
    ctx.font='24px "Space Mono", monospace';
    ctx.fillText('EXERCISES',pad,exY);
    exY+=44;

    exsAll.forEach(function(ex,i){
      var rowY=exY+i*ROW_STEP;
      var setCount=ex.sets&&ex.sets.length||0;

      /* Row bg */
      roundRect(ctx,pad,rowY,W-pad*2,ROW_H,12);
      ctx.fillStyle=i%2===0?s.card:hexToRGBA(s.grad1,.04);
      ctx.fill();

      /* Exercise name */
      ctx.fillStyle=s.text;
      ctx.font='bold 34px "DM Sans", sans-serif';
      var truncName=ex.name.length>24?ex.name.slice(0,22)+'…':ex.name;
      ctx.fillText(truncName,pad+20,rowY+44);

      /* Set count badge */
      var badgeX=W-pad-120;
      roundRect(ctx,badgeX,rowY+14,110,38,10);
      ctx.fillStyle=hexToRGBA(s.grad1,.15);
      ctx.fill();
      ctx.fillStyle=s.accent;
      ctx.font='bold 26px "Space Mono", monospace';
      ctx.textAlign='right';
      ctx.fillText(setCount+' sets',W-pad-16,rowY+44);
      ctx.textAlign='left';

      /* Muscle tag */
      if(ex.muscle){
        ctx.fillStyle=s.muted;
        ctx.font='20px "DM Sans", sans-serif';
        ctx.fillText(ex.muscle.toUpperCase(),pad+20,rowY+62);
      }
    });

    var afterExY=exY+exsAll.length*ROW_STEP+10;

    /* ── Notes ── */
    var noteSpaceNeeded=160;
    var noteY=afterExY+16;
    if(workout.notes&&workout.notes.trim()&&(noteY+noteSpaceNeeded)<(H-120)){
      roundRect(ctx,pad,noteY,W-pad*2,130,14);
      ctx.fillStyle=hexToRGBA(s.grad1,.06);
      ctx.fill();
      ctx.strokeStyle=hexToRGBA(s.grad1,.25);
      ctx.lineWidth=1.5; ctx.stroke();

      ctx.fillStyle=s.muted;
      ctx.font='22px "Space Mono", monospace';
      ctx.fillText('NOTES',pad+20,noteY+38);

      ctx.fillStyle=s.text;
      ctx.font='28px "DM Sans", sans-serif';
      var note=workout.notes.length>80?workout.notes.slice(0,78)+'…':workout.notes;
      ctx.fillText(note,pad+20,noteY+96);
    }

    /* ── Bottom branding bar ── */
    var barY=H-110;
    ctx.fillStyle=s.card;
    ctx.fillRect(0,barY,W,110);
    ctx.strokeStyle=s.border;
    ctx.lineWidth=1.5;
    ctx.beginPath(); ctx.moveTo(0,barY); ctx.lineTo(W,barY); ctx.stroke();

    /* Logo mark */
    ctx.fillStyle=s.accent;
    ctx.font='bold 36px "Bebas Neue", sans-serif';
    ctx.fillText('FORGE',pad,barY+70);

    /* Tagline */
    ctx.fillStyle=s.muted;
    ctx.font='26px "DM Sans", sans-serif';
    ctx.fillText('Build Your Best Self',pad+150,barY+70);

    /* PR badge if applicable */
    var user=FORGE.getUser();
    var prs=countPRs(workout,user);
    if(prs>0){
      var prX=W-pad-200;
      roundRect(ctx,prX,barY+16,190,70,12);
      var prGrad=ctx.createLinearGradient(prX,0,prX+190,0);
      prGrad.addColorStop(0,s.grad1);
      prGrad.addColorStop(1,s.grad2);
      ctx.fillStyle=prGrad;
      ctx.fill();
      ctx.fillStyle='#fff';
      ctx.font='bold 36px "Bebas Neue", sans-serif';
      ctx.textAlign='center';
      ctx.fillText('🏆 '+prs+' PR'+(prs>1?'s':''),prX+95,barY+62);
      ctx.textAlign='left';
    }
  }

  function countPRs(workout,user){
    var prevWk=(user.workouts||[]).filter(function(w){return !w.isRevive&&w.id!==workout.id;});
    var prevMap={};
    prevWk.forEach(function(w){
      (w.exercises||[]).forEach(function(ex){
        var done=(ex.sets||[]).filter(function(s){return s.weight&&s.reps;});
        if(done.length){
          var best=done.reduce(function(b,s){return parseFloat(s.weight||0)>parseFloat(b.weight||0)?s:b;});
          if(!prevMap[ex.id]||parseFloat(best.weight)>parseFloat(prevMap[ex.id].weight)) prevMap[ex.id]=best;
        }
      });
    });
    var prs=0;
    (workout.exercises||[]).forEach(function(ex){
      var done=(ex.sets||[]).filter(function(s){return s.weight&&s.reps;});
      if(!done.length) return;
      var best=done.reduce(function(b,s){return parseFloat(s.weight||0)>parseFloat(b.weight||0)?s:b;});
      if(prevMap[ex.id]&&parseFloat(best.weight)>parseFloat(prevMap[ex.id].weight)) prs++;
    });
    return prs;
  }

  /* ── Helpers ── */
  function roundRect(ctx,x,y,w,h,r){
    ctx.beginPath();
    ctx.moveTo(x+r,y);
    ctx.lineTo(x+w-r,y);
    ctx.quadraticCurveTo(x+w,y,x+w,y+r);
    ctx.lineTo(x+w,y+h-r);
    ctx.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
    ctx.lineTo(x+r,y+h);
    ctx.quadraticCurveTo(x,y+h,x,y+h-r);
    ctx.lineTo(x,y+r);
    ctx.quadraticCurveTo(x,y,x+r,y);
    ctx.closePath();
  }

  function hexToRGBA(hex,alpha){
    if(hex.startsWith('rgba')||hex.startsWith('rgb')) return hex;
    var r=parseInt(hex.slice(1,3),16);
    var g=parseInt(hex.slice(3,5),16);
    var b=parseInt(hex.slice(5,7),16);
    return 'rgba('+r+','+g+','+b+','+alpha+')';
  }

  /* ── Download ── */
  function download(){
    var canvas=document.getElementById('share-canvas');
    if(!canvas){FORGE.toast('No card to download','err');return;}
    var name=(currentWorkout&&currentWorkout.name||'workout').toLowerCase().replace(/\s+/g,'-');
    var link=document.createElement('a');
    link.download='forge-'+name+'-'+Date.now()+'.png';
    link.href=canvas.toDataURL('image/png');
    link.click();
    FORGE.toast('Card downloaded! 🏋️');
  }

  /* ── Copy to clipboard ── */
  function copyImage(){
    var canvas=document.getElementById('share-canvas');
    if(!canvas){FORGE.toast('No card to copy','err');return;}
    canvas.toBlob(function(blob){
      if(!navigator.clipboard||!navigator.clipboard.write){
        FORGE.toast('Copy not supported — use Download instead','err');
        return;
      }
      navigator.clipboard.write([new ClipboardItem({'image/png':blob})])
        .then(function(){FORGE.toast('Card copied to clipboard! 📋');})
        .catch(function(){FORGE.toast('Copy failed — use Download instead','err');});
    },'image/png');
  }

  /* ── Quick share from workout complete modal ── */
  function shareLastWorkout(){
    var user=FORGE.getUser();
    var last=getLastWorkout(user);
    if(!last){FORGE.toast('No workout to share yet','err');return;}
    openCard(last);
  }

  return {openCard:openCard, setStyle:setStyle, close:close, download:download, copyImage:copyImage, shareLastWorkout:shareLastWorkout};
})();