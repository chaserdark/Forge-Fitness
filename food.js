/* ═══════════════════════════════════════════════════════
   FORGE food.js  —  Food Tracker + Real Claude Vision AI Scanner
   ═══════════════════════════════════════════════════════ */

var FOOD = (function () {
  function $(id){return document.getElementById(id);}

  var MEALS=['Breakfast','Lunch','Dinner','Snacks'];
  var MEAL_ICONS={Breakfast:'☀️',Lunch:'🌤️',Dinner:'🌙',Snacks:'🍎'};
  var scanStream=null, liveRaf=null;
  var addingTo='Snacks';
  var pendingScannedItems=[];
  var barcodeStream=null, barcodeReader=null, flashTrack=null, flashOn=false;
  var bcProduct=null;
  var swipeListenerAdded=false;

  var FOOD_DB=[
    {name:'Chicken Breast (100g)',cal:165,p:31,c:0,f:3.6},
    {name:'White Rice (100g)',cal:130,p:2.7,c:28,f:0.3},
    {name:'Brown Rice (100g)',cal:111,p:2.6,c:23,f:0.9},
    {name:'Eggs (1 large)',cal:70,p:6,c:0.6,f:5},
    {name:'Banana (1 medium)',cal:89,p:1.1,c:23,f:0.3},
    {name:'Oats (100g)',cal:389,p:17,c:66,f:7},
    {name:'Whey Protein (1 scoop)',cal:120,p:24,c:3,f:2},
    {name:'Sweet Potato (100g)',cal:86,p:1.6,c:20,f:0.1},
    {name:'Broccoli (100g)',cal:34,p:2.8,c:7,f:0.4},
    {name:'Salmon (100g)',cal:208,p:20,c:0,f:13},
    {name:'Greek Yogurt (170g)',cal:100,p:17,c:6,f:0.7},
    {name:'Almonds (30g)',cal:174,p:6,c:6,f:15},
    {name:'Avocado (100g)',cal:160,p:2,c:9,f:15},
    {name:'Beef (100g)',cal:250,p:26,c:0,f:17},
    {name:'Tuna (100g)',cal:109,p:24,c:0,f:1},
    {name:'Milk (240ml)',cal:150,p:8,c:12,f:8},
    {name:'Pasta (100g dry)',cal:371,p:13,c:74,f:1.5},
    {name:'Bread (1 slice)',cal:79,p:3,c:15,f:1},
    {name:'Peanut Butter (2 tbsp)',cal:188,p:8,c:6,f:16},
    {name:'Orange (1 medium)',cal:62,p:1.2,c:15,f:0.2},
    {name:'Apple (1 medium)',cal:95,p:0.5,c:25,f:0.3},
    {name:'Banana Oats Bowl',cal:350,p:14,c:60,f:7},
    {name:'Chicken Rice Bowl',cal:520,p:42,c:58,f:12},
    {name:'Protein Shake',cal:130,p:25,c:3,f:2},
    {name:'Salmon Plate',cal:610,p:44,c:46,f:26},
  ];

  /* ═══ PANEL ═══ */
  function renderPanel(user){
    if(!user) user=FORGE.getUser();
    var el=$('food-panel-inner'); if(!el)return;
    var p=user.profile||{}, fl=user.foodLog||[];
    var todayKey=new Date().toISOString().slice(0,10);
    var todayFoods=fl.filter(function(f){return f.date&&f.date.slice(0,10)===todayKey;});
    var totalCal=todayFoods.reduce(function(s,f){return s+(f.calories||0);},0);
    var totalP=Math.round(todayFoods.reduce(function(s,f){return s+(f.protein||0);},0)*10)/10;
    var totalC=Math.round(todayFoods.reduce(function(s,f){return s+(f.carbs||0);},0)*10)/10;
    var totalF=Math.round(todayFoods.reduce(function(s,f){return s+(f.fat||0);},0)*10)/10;
    var calTarget=parseInt(p.calories)||2000;
    var calPct=Math.min(100,Math.round(totalCal/calTarget*100));
    var pTarget=Math.round(calTarget*0.3/4);
    var cTarget=Math.round(calTarget*0.45/4);
    var fTarget=Math.round(calTarget*0.25/9);

    el.innerHTML=
      '<div class="food-cal-card">'+
        '<div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px;">'+
          '<div class="card-label">CALORIES</div>'+
          '<div style="font-family:\'Space Mono\';font-size:10px;color:var(--muted);">'+new Date().toLocaleDateString('en-US',{month:'short',day:'numeric'})+'</div>'+
        '</div>'+
        '<div style="display:flex;justify-content:space-between;align-items:flex-end;">'+
          '<div class="cal-number">'+totalCal.toLocaleString()+'</div>'+
          '<div style="text-align:right;">'+
            '<div style="font-size:11px;color:var(--muted);">'+calTarget.toLocaleString()+' target</div>'+
            '<div style="font-size:14px;font-weight:700;color:'+(calPct>=95?'var(--red)':calPct>=80?'var(--yellow)':'var(--accent)')+';">'+(calTarget-totalCal>=0?'+'+(calTarget-totalCal)+' remaining':'Over by '+(totalCal-calTarget))+'</div>'+
          '</div>'+
        '</div>'+
        '<div class="cal-bar-wrap"><div class="cal-bar-fill" style="width:'+calPct+'%;background:'+(calPct>=100?'var(--red)':'linear-gradient(90deg,var(--accent),var(--accent2))')+'"></div></div>'+
      '</div>'+
      '<div class="macro-grid mb-2">'+
        '<div class="macro-box"><div class="macro-ring-wrap"><canvas id="ring-p" width="64" height="64"></canvas><div class="macro-ring-val">'+totalP+'g</div></div><div class="macro-label">Protein</div><div class="macro-sub">'+pTarget+'g goal</div></div>'+
        '<div class="macro-box"><div class="macro-ring-wrap"><canvas id="ring-c" width="64" height="64"></canvas><div class="macro-ring-val">'+totalC+'g</div></div><div class="macro-label">Carbs</div><div class="macro-sub">'+cTarget+'g goal</div></div>'+
        '<div class="macro-box"><div class="macro-ring-wrap"><canvas id="ring-f" width="64" height="64"></canvas><div class="macro-ring-val">'+totalF+'g</div></div><div class="macro-label">Fat</div><div class="macro-sub">'+fTarget+'g goal</div></div>'+
      '</div>'+
      '<div class="ai-scan-cta" onclick="FOOD.openScan()">'+
        '<div style="display:flex;align-items:center;gap:12px;">'+
          '<div class="ai-scan-badge">✦ AI</div>'+
          '<div>'+
            '<div style="font-size:14px;font-weight:700;">Scan Meal with Claude Vision</div>'+
            '<div style="font-size:11px;color:var(--muted);margin-top:2px;">Photo → AI identifies food &amp; calculates macros instantly</div>'+
          '</div>'+
        '</div>'+
        '<div style="font-size:22px;">📸</div>'+
      '</div>'+
      '<div class="barcode-scan-cta" onclick="FOOD.openBarcodeScan()">'+
        '<div style="display:flex;align-items:center;gap:12px;">'+
          '<div class="barcode-scan-badge">📊</div>'+
          '<div>'+
            '<div style="font-size:14px;font-weight:700;">Scan Barcode</div>'+
            '<div style="font-size:11px;color:var(--muted);margin-top:2px;">Point at product barcode → instant nutrition data</div>'+
          '</div>'+
        '</div>'+
        '<div style="font-size:22px;">🔍</div>'+
      '</div>'+
      MEALS.map(function(meal){
        var mealFoods=todayFoods.filter(function(f){return f.meal===meal;});
        var mealCal=mealFoods.reduce(function(s,f){return s+(f.calories||0);},0);
        return '<div class="meal-section">'+
          '<div class="meal-head">'+
            '<div onclick="FOOD.toggleMeal(\'mbody-'+meal.toLowerCase()+'\')">'+
              '<div class="meal-head-name">'+MEAL_ICONS[meal]+' '+meal+'</div>'+
              '<div class="meal-head-sub">'+mealCal+' cal · P'+(Math.round(mealFoods.reduce(function(s,f){return s+(f.protein||0);},0)*10)/10)+'g · C'+(Math.round(mealFoods.reduce(function(s,f){return s+(f.carbs||0);},0)*10)/10)+'g · F'+(Math.round(mealFoods.reduce(function(s,f){return s+(f.fat||0);},0)*10)/10)+'g</div>'+
            '</div>'+
            '<div style="display:flex;gap:7px;align-items:center;">'+
              '<button style="width:28px;height:28px;background:rgba(255,107,43,.12);border:1px solid rgba(255,107,43,.25);border-radius:8px;color:var(--accent);font-size:13px;cursor:pointer;" onclick="FOOD.openScanForMeal(\''+meal+'\')" title="AI Scan">📸</button>'+
              '<button style="width:28px;height:28px;background:rgba(255,107,43,.12);border:1px solid rgba(255,107,43,.25);border-radius:8px;color:var(--accent);font-size:13px;cursor:pointer;" onclick="FOOD.openBarcodeScan(\''+meal+'\')" title="Barcode Scan">📊</button>'+
              '<button class="meal-add-btn" onclick="FOOD.openAdd(\''+meal+'\')" title="Add food">+</button>'+
            '</div>'+
          '</div>'+
          '<div class="meal-items" id="mbody-'+meal.toLowerCase()+'">'+
            (mealFoods.length?mealFoods.map(function(f){
              var realIdx=fl.findIndex(function(x){return x===f;});
              var aiTag=f.ai_detected?'<span style="font-size:9px;background:rgba(255,107,43,.15);color:var(--accent);border-radius:4px;padding:1px 6px;margin-left:6px;letter-spacing:1px;font-family:Space Mono;">✦AI</span>':'';
              return '<div class="swipe-wrap" data-fi-idx="'+realIdx+'">'+
                '<div class="swipe-item food-item">'+
                  '<div><div class="fi-name">'+f.name+aiTag+'</div><div class="fi-meta">'+f.qty+' · '+f.calories+' cal</div></div>'+
                  '<div style="text-align:right;display:flex;align-items:center;gap:6px;">'+
                    '<div><div class="fi-cal">'+f.calories+' cal</div><div class="fi-macro">P'+f.protein+'g C'+f.carbs+'g F'+f.fat+'g</div></div>'+
                  '</div>'+
                '</div>'+
                '<button class="swipe-del-btn" onclick="FOOD.deleteFood('+realIdx+')">Delete</button>'+
              '</div>';
            }).join(''):'<div style="font-size:12px;color:var(--muted);text-align:center;padding:12px 0;">Nothing logged yet</div>')+
          '</div>'+
        '</div>';
      }).join('');

    setTimeout(function(){
      drawRing('ring-p',totalP,pTarget,'#22C55E');
      drawRing('ring-c',totalC,cTarget,'#F59E0B');
      drawRing('ring-f',totalF,fTarget,'#EF4444');
      initSwipeToDelete();
    },50);
  }

  function drawRing(id,val,target,color){
    var canvas=$(id); if(!canvas) return;
    var ctx=canvas.getContext('2d');
    var pct=target>0?Math.min(1,val/target):0;
    ctx.clearRect(0,0,64,64);
    ctx.beginPath(); ctx.arc(32,32,26,0,Math.PI*2);
    ctx.strokeStyle='rgba(255,255,255,0.06)'; ctx.lineWidth=6; ctx.stroke();
    if(pct>0){
      ctx.beginPath(); ctx.arc(32,32,26,-Math.PI/2,-Math.PI/2+Math.PI*2*pct);
      ctx.strokeStyle=color; ctx.lineWidth=6; ctx.lineCap='round'; ctx.stroke();
    }
  }

  function toggleMeal(id){
    var el=$(id); if(!el) return;
    el.style.display=el.style.display==='none'?'':'none';
  }

  /* ═══ ADD FOOD ═══ */
  function openAdd(meal){
    addingTo=meal||'Snacks';
    var existing=$('food-add-modal'); if(existing) existing.remove();
    var modal=document.createElement('div');
    modal.id='food-add-modal'; modal.className='food-add-modal';
    modal.innerHTML=
      '<div class="food-add-sheet">'+
        '<div class="modal-head"><div class="modal-title">ADD TO '+meal.toUpperCase()+'</div><button class="modal-close" onclick="FOOD.closeAdd()">✕</button></div>'+
        '<div class="field"><label>Search Food</label><input type="text" id="food-search-inp" placeholder="e.g. Chicken, Rice, Banana…" oninput="FOOD.searchFood(this.value)" /></div>'+
        '<div id="food-search-res" class="food-search-list"></div>'+
        '<div style="background:var(--bg);border:1px solid var(--border);border-radius:14px;padding:14px;margin-top:12px;">'+
          '<div style="font-family:\'Bebas Neue\';font-size:18px;letter-spacing:2px;margin-bottom:12px;">OR LOG CUSTOM</div>'+
          '<div class="field"><label>Food Name</label><input type="text" id="fca-name" placeholder="e.g. Homemade Adobo" /></div>'+
          '<div class="grid-2-fields"><div class="field"><label>Calories</label><input type="number" id="fca-cal" placeholder="400" /></div><div class="field"><label>Qty/Serving</label><input type="text" id="fca-qty" placeholder="1 plate" /></div></div>'+
          '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;">'+
            '<div class="field"><label>Protein (g)</label><input type="number" id="fca-p" placeholder="30" /></div>'+
            '<div class="field"><label>Carbs (g)</label><input type="number" id="fca-c" placeholder="50" /></div>'+
            '<div class="field"><label>Fat (g)</label><input type="number" id="fca-f" placeholder="15" /></div>'+
          '</div>'+
          '<button class="btn-primary" onclick="FOOD.addCustom()">Log Food ✓</button>'+
        '</div>'+
      '</div>';
    document.body.appendChild(modal);
    modal.onclick=function(e){if(e.target===modal) FOOD.closeAdd();};
    searchFood('');
  }

  function openScanForMeal(meal){ addingTo=meal; openScan(); }
  function closeAdd(){ var m=$('food-add-modal'); if(m) m.remove(); }

  function searchFood(q){
    var el=$('food-search-res'); if(!el) return;
    var results=q?FOOD_DB.filter(function(f){return f.name.toLowerCase().includes(q.toLowerCase());}):FOOD_DB.slice(0,8);
    if(!results.length){el.innerHTML='<div style="text-align:center;padding:14px;color:var(--muted);font-size:13px;">No results.</div>';return;}
    el.innerHTML=results.map(function(f){
      return '<div class="fsl-item" onclick="FOOD.addFromDB(\''+f.name+'\')"><div><div class="fsl-name">'+f.name+'</div><div style="font-size:11px;color:var(--muted);">P'+f.p+'g · C'+f.c+'g · F'+f.f+'g</div></div><div class="fsl-cal">'+f.cal+' cal</div></div>';
    }).join('');
  }

  function addFromDB(name){
    var item=FOOD_DB.find(function(f){return f.name===name;}); if(!item) return;
    logFood({name:item.name,qty:'1 serving',calories:item.cal,protein:item.p,carbs:item.c,fat:item.f,meal:addingTo||'Snacks'});
  }

  function addCustom(){
    var name=$('fca-name').value.trim(), cal=parseInt($('fca-cal').value)||0;
    if(!name){FORGE.toast('Enter a food name','err');return;}
    if(!cal){FORGE.toast('Enter calories','err');return;}
    logFood({name:name,qty:$('fca-qty').value||'1 serving',calories:cal,protein:parseFloat($('fca-p').value)||0,carbs:parseFloat($('fca-c').value)||0,fat:parseFloat($('fca-f').value)||0,meal:addingTo||'Snacks'});
  }

  function logFood(entry){
    entry.date=new Date().toISOString();
    entry.calories=Math.round(entry.calories||0);
    entry.protein=Math.round((entry.protein||0)*10)/10;
    entry.carbs=Math.round((entry.carbs||0)*10)/10;
    entry.fat=Math.round((entry.fat||0)*10)/10;
    var user=FORGE.getUser();
    if(!user.foodLog) user.foodLog=[];
    user.foodLog.push(entry);
    FORGE.saveUser(user);
    GAMIFY.onFoodLog(user);
    closeAdd();
    FORGE.toast(entry.name+' logged! 🍽️');
    renderPanel(user);
  }

  function deleteFood(idx){
    var user=FORGE.getUser();
    user.foodLog.splice(idx,1);
    FORGE.saveUser(user);
    renderPanel(user);
    FORGE.toast('Removed.','err');
  }

  /* ═══════════════════════════════════════════════════
     REAL CLAUDE VISION AI SCANNER
  ═══════════════════════════════════════════════════ */
  var AI_STEPS=[
    {text:'Capturing your meal…',      icon:'📸'},
    {text:'Sending to Claude Vision…', icon:'🧠'},
    {text:'Identifying ingredients…',  icon:'🔍'},
    {text:'Estimating portions…',      icon:'⚖️'},
    {text:'Calculating nutrition…',    icon:'⚡'},
    {text:'Finalizing results…',       icon:'✅'},
  ];

  function openScan(){
    var existing=$('scan-modal-wrap'); if(existing) existing.remove();
    var wrap=document.createElement('div');
    wrap.id='scan-modal-wrap';
    wrap.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,0.88);z-index:300;display:flex;align-items:flex-end;justify-content:center;backdrop-filter:blur(12px);';
    wrap.innerHTML=
      '<div class="scan-card" id="scan-card-inner">'+
        '<div class="scan-header">'+
          '<div>'+
            '<div class="modal-title">AI MEAL SCANNER</div>'+
            '<div style="font-size:9px;font-family:\'Space Mono\';letter-spacing:2px;color:var(--accent);margin-top:2px;">✦ CLAUDE VISION AI</div>'+
          '</div>'+
          '<button class="modal-close" onclick="FOOD.closeScan()">✕</button>'+
        '</div>'+
        '<div style="display:flex;gap:6px;margin-bottom:12px;overflow-x:auto;padding-bottom:4px;scrollbar-width:none;">'+
          MEALS.map(function(m){return '<button class="scan-meal-chip'+(m===addingTo?' active':'')+'" onclick="FOOD.setScanMeal(\''+m+'\',this)">'+MEAL_ICONS[m]+' '+m+'</button>';}).join('')+
        '</div>'+
        '<div class="scan-view-wrap" id="scan-view-wrap">'+
          '<video id="scan-video" autoplay playsinline muted style="position:absolute;width:1px;height:1px;opacity:0;pointer-events:none;"></video>'+
          '<canvas id="scan-live-canvas" class="scan-live-canvas"></canvas>'+
          '<img id="scan-preview-img" class="scan-preview-img hidden" alt="preview" />'+
          '<canvas id="scan-canvas" class="hidden"></canvas>'+
          '<div class="scan-corners"><div class="sc sc-tl"></div><div class="sc sc-tr"></div><div class="sc sc-bl"></div><div class="sc sc-br"></div></div>'+
          '<div class="scan-hint-pill" id="scan-hint">Point camera at your meal</div>'+
        '</div>'+
        '<div id="scan-actions">'+
          '<button class="btn-primary" style="gap:8px;display:flex;align-items:center;justify-content:center;" id="scan-btn" onclick="FOOD.captureAndAnalyze()">'+
            '<span style="font-size:18px;">📸</span> Analyze with Claude AI'+
          '</button>'+
          '<div style="display:flex;align-items:center;gap:10px;margin:10px 0;"><div style="flex:1;height:1px;background:var(--border);"></div><span style="font-size:11px;color:var(--muted);">or</span><div style="flex:1;height:1px;background:var(--border);"></div></div>'+
          '<button class="scan-upload-btn" onclick="FOOD.triggerUpload()">📁 Upload from Gallery</button>'+
          '<input type="file" id="scan-file-input" accept="image/*" class="hidden" onchange="FOOD.handleFileUpload(event)" />'+
        '</div>'+
        '<div id="scan-loading" class="scan-loading hidden">'+
          '<div class="scan-ai-orb">'+
            '<div class="scan-ai-emoji" id="scan-ai-emoji">📸</div>'+
            '<div class="scan-ai-ring r1"></div><div class="scan-ai-ring r2"></div><div class="scan-ai-ring r3"></div>'+
          '</div>'+
          '<div id="scan-step-text" style="font-size:13px;color:var(--muted);margin-top:14px;text-align:center;font-weight:600;">Analyzing…</div>'+
          '<div style="margin-top:12px;height:3px;background:var(--border);border-radius:3px;overflow:hidden;">'+
            '<div id="scan-prog-fill" style="height:100%;background:linear-gradient(90deg,var(--accent),var(--accent2));border-radius:3px;transition:width .5s ease;width:0%;"></div>'+
          '</div>'+
        '</div>'+
        '<div id="scan-results" class="hidden"></div>'+
      '</div>';
    document.body.appendChild(wrap);
    wrap.onclick=function(e){if(e.target===wrap) FOOD.closeScan();};
    startCamera();
  }

  function setScanMeal(meal,btn){
    addingTo=meal;
    document.querySelectorAll('.scan-meal-chip').forEach(function(c){c.classList.remove('active');});
    if(btn) btn.classList.add('active');
  }

  function triggerUpload(){ var inp=$('scan-file-input'); if(inp) inp.click(); }

  function handleFileUpload(e){
    var file=e.target.files[0]; if(!file) return;
    var reader=new FileReader();
    reader.onload=function(ev){
      var dataURL=ev.target.result;
      var preview=$('scan-preview-img'), liveCanvas=$('scan-live-canvas');
      if(preview){preview.src=dataURL; preview.classList.remove('hidden');}
      if(liveCanvas) liveCanvas.classList.add('hidden');
      if(liveRaf){cancelAnimationFrame(liveRaf); liveRaf=null;}
      var hint=$('scan-hint'); if(hint) hint.classList.add('hidden');
      runAIAnalysis(dataURL.split(',')[1], file.type||'image/jpeg');
    };
    reader.readAsDataURL(file);
  }

  function closeScan(){
    stopCamera();
    var wrap=$('scan-modal-wrap'); if(wrap) wrap.remove();
    pendingScannedItems=[];
  }

  function closeScanOpenManual(){
    var meal=addingTo||'Snacks';
    closeScan();
    setTimeout(function(){FOOD.openAdd(meal);},150);
  }

  function startCamera(){
    if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){
      var hint=$('scan-hint'); if(hint) hint.textContent='Camera unavailable — use Upload below'; return;
    }
    navigator.mediaDevices.getUserMedia({video:{facingMode:'environment',width:{ideal:1920},height:{ideal:1080}}})
      .then(function(stream){
        scanStream=stream;
        var v=$('scan-video');
        if(v){
          v.srcObject=stream;
          v.playsInline=true;
          v.muted=true;
          v.onloadedmetadata=function(){ v.play().catch(function(){}); startLiveDraw(); };
          v.play().catch(function(){});
        }
      })
      .catch(function(){
        var hint=$('scan-hint'); if(hint) hint.textContent='Camera access denied — use Upload below';
      });
  }

  function startLiveDraw(){
    if(liveRaf){cancelAnimationFrame(liveRaf); liveRaf=null;}
    var video=$('scan-video'), canvas=$('scan-live-canvas');
    if(!video||!canvas) return;
    var ctx=canvas.getContext('2d'), w=0, h=0;
    function draw(){
      var cw=canvas.parentElement?canvas.parentElement.offsetWidth:320;
      var ch=canvas.parentElement?canvas.parentElement.offsetHeight:220;
      if(cw!==w||ch!==h){w=canvas.width=cw; h=canvas.height=ch;}
      if(video.readyState>=2&&video.videoWidth>0){
        var vw=video.videoWidth, vh=video.videoHeight;
        var scale=Math.max(w/vw,h/vh);
        var sw=w/scale, sh=h/scale;
        ctx.drawImage(video,(vw-sw)/2,(vh-sh)/2,sw,sh,0,0,w,h);
      }
      liveRaf=requestAnimationFrame(draw);
    }
    draw();
  }

  function stopCamera(){
    if(liveRaf){cancelAnimationFrame(liveRaf); liveRaf=null;}
    if(scanStream){scanStream.getTracks().forEach(function(t){t.stop();}); scanStream=null;}
  }

  function captureAndAnalyze(){
    var video=$('scan-video'), canvas=$('scan-canvas');
    if(!video||!video.videoWidth){FORGE.toast('No camera — use Upload from Gallery','err');return;}
    if(liveRaf){cancelAnimationFrame(liveRaf); liveRaf=null;}
    canvas.width=video.videoWidth; canvas.height=video.videoHeight;
    canvas.getContext('2d').drawImage(video,0,0);
    var dataURL=canvas.toDataURL('image/jpeg',0.9);
    var preview=$('scan-preview-img'), liveCanvas=$('scan-live-canvas');
    if(preview){preview.src=dataURL; preview.classList.remove('hidden');}
    if(liveCanvas) liveCanvas.classList.add('hidden');
    var hint=$('scan-hint'); if(hint) hint.classList.add('hidden');
    runAIAnalysis(dataURL.split(',')[1],'image/jpeg');
  }

  function runAIAnalysis(base64Data, mediaType){
    if(!mediaType) mediaType='image/jpeg';
    var actions=$('scan-actions'); if(actions) actions.classList.add('hidden');
    var results=$('scan-results'); if(results){results.classList.add('hidden');results.innerHTML='';}
    var loading=$('scan-loading'); if(loading) loading.classList.remove('hidden');

    var stepIdx=0;
    var fill=$('scan-prog-fill'), stepText=$('scan-step-text'), emojiEl=$('scan-ai-emoji');
    if(fill) fill.style.width='5%';

    var stepInterval=setInterval(function(){
      stepIdx++;
      var step=AI_STEPS[Math.min(stepIdx,AI_STEPS.length-1)];
      if(stepText) stepText.textContent=step.text;
      if(emojiEl) emojiEl.textContent=step.icon;
      var pct=Math.min(88,Math.round((stepIdx/AI_STEPS.length)*100));
      if(fill) fill.style.width=pct+'%';
      if(stepIdx>=AI_STEPS.length) clearInterval(stepInterval);
    },800);

    fetch('https://api.anthropic.com/v1/messages',{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({
        model:'claude-sonnet-4-20250514',
        max_tokens:1500,
        system:'You are a professional nutritionist and food recognition AI. Analyze the food image and return ONLY a valid JSON array — no markdown fences, no explanation, raw JSON only.\n\nEach element: {"name":"string","qty":"string","calories":number,"protein":number,"carbs":number,"fat":number,"confidence":"high|medium|low","notes":"string"}\n\nBe specific (e.g. "Steamed White Rice" not "Rice"), realistic with portions, include all visible items including sauces. If no food visible, return [].',
        messages:[{
          role:'user',
          content:[
            {type:'image',source:{type:'base64',media_type:mediaType,data:base64Data}},
            {type:'text',text:'Identify all food items visible and return ONLY the JSON array with nutritional data.'}
          ]
        }]
      })
    })
    .then(function(res){if(!res.ok) throw new Error('HTTP '+res.status); return res.json();})
    .then(function(data){
      clearInterval(stepInterval);
      if(fill) fill.style.width='100%';
      setTimeout(function(){
        if(loading) loading.classList.add('hidden');
        if(data.error){
          var em=data.error.message||'API error';
          showScanError(em.toLowerCase().includes('key')||em.toLowerCase().includes('auth')
            ?'API key not configured.\n\nTo enable real AI scanning, an Anthropic API key is required.\n\nUse manual logging below for now.'
            :'API error: '+em);
          return;
        }
        var text='';
        if(data.content&&data.content[0]&&data.content[0].text) text=data.content[0].text.trim();
        text=text.replace(/^```(?:json)?\s*/,'').replace(/\s*```\s*$/,'').trim();
        var items;
        try{items=JSON.parse(text);}
        catch(e){showScanError('Could not parse AI response. Try a clearer, well-lit photo.');return;}
        if(!Array.isArray(items)||!items.length){
          showScanError('No food detected.\n\nTips:\n• Ensure good lighting\n• Point camera directly at food\n• Make sure food fills most of the frame');
          return;
        }
        items=items.map(function(item){
          return {
            name:String(item.name||'Unknown Food'),
            qty:String(item.qty||'1 serving'),
            calories:Math.max(0,Math.round(Number(item.calories)||0)),
            protein:Math.max(0,parseFloat((Number(item.protein)||0).toFixed(1))),
            carbs:Math.max(0,parseFloat((Number(item.carbs)||0).toFixed(1))),
            fat:Math.max(0,parseFloat((Number(item.fat)||0).toFixed(1))),
            confidence:['high','medium','low'].includes(item.confidence)?item.confidence:'medium',
            notes:String(item.notes||''),
            ai_detected:true
          };
        });
        pendingScannedItems=items;
        showScanResults(items);
      },300);
    })
    .catch(function(err){
      clearInterval(stepInterval);
      if(loading) loading.classList.add('hidden');
      showScanError('Network error. Check connection and try again.\n\nOr use manual food logging below.');
    });
  }

  function showScanError(msg){
    var results=$('scan-results'); if(!results) return;
    results.classList.remove('hidden');
    results.innerHTML=
      '<div style="background:rgba(239,68,68,.08);border:1px solid rgba(239,68,68,.22);border-radius:16px;padding:22px;text-align:center;">'+
        '<div style="font-size:40px;margin-bottom:10px;">⚠️</div>'+
        '<div style="font-size:13px;color:rgba(255,255,255,.8);line-height:1.65;margin-bottom:18px;white-space:pre-line;">'+msg+'</div>'+
        '<button class="btn-ghost" style="width:100%;margin-bottom:8px;" onclick="FOOD.retakeScan()">↩ Try Again</button>'+
        '<button class="btn-primary" onclick="FOOD.closeScanOpenManual()">📝 Log Manually</button>'+
      '</div>';
  }

  function retakeScan(){
    var results=$('scan-results'); if(results){results.classList.add('hidden');results.innerHTML='';}
    var actions=$('scan-actions'); if(actions) actions.classList.remove('hidden');
    var preview=$('scan-preview-img'); if(preview) preview.classList.add('hidden');
    var liveCanvas=$('scan-live-canvas'); if(liveCanvas) liveCanvas.classList.remove('hidden');
    var hint=$('scan-hint'); if(hint){hint.textContent='Point camera at your meal';hint.classList.remove('hidden');}
    var loading=$('scan-loading'); if(loading) loading.classList.add('hidden');
    var fill=$('scan-prog-fill'); if(fill) fill.style.width='0%';
    pendingScannedItems=[];
    if(scanStream) startLiveDraw();
  }

  function showScanResults(items){
    var results=$('scan-results'); if(!results) return;
    results.classList.remove('hidden');
    var totalCal=items.reduce(function(s,i){return s+i.calories;},0);
    var totalP=items.reduce(function(s,i){return s+i.protein;},0);
    var totalC=items.reduce(function(s,i){return s+i.carbs;},0);
    var totalF=items.reduce(function(s,i){return s+i.fat;},0);
    var confColor={high:'var(--green)',medium:'var(--yellow)',low:'var(--red)'};

    results.innerHTML=
      '<div style="background:rgba(255,107,43,.08);border:1px solid rgba(255,107,43,.22);border-radius:14px;padding:14px;margin-bottom:12px;">'+
        '<div style="font-size:9px;font-family:\'Space Mono\';letter-spacing:2px;color:var(--accent);margin-bottom:6px;">✦ CLAUDE AI DETECTED '+items.length+' ITEM'+(items.length!==1?'S':'')+'</div>'+
        '<div style="display:flex;align-items:baseline;gap:6px;">'+
          '<div style="font-family:\'Space Mono\';font-size:28px;font-weight:700;">'+totalCal+'</div>'+
          '<div style="font-size:12px;color:var(--muted);">kcal total</div>'+
        '</div>'+
        '<div style="font-size:11px;color:var(--muted);margin-top:2px;">P'+Math.round(totalP)+'g · C'+Math.round(totalC)+'g · F'+Math.round(totalF)+'g</div>'+
      '</div>'+
      items.map(function(item,i){
        var cc=confColor[item.confidence]||'var(--muted)';
        return '<div class="scan-item-row" id="sri-'+i+'">'+
          '<button class="sri-chk active" id="sri-chk-'+i+'" onclick="FOOD.toggleScanItem('+i+',this)">✓</button>'+
          '<div style="flex:1;min-width:0;">'+
            '<div style="font-size:14px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">'+item.name+'</div>'+
            '<div style="font-size:11px;color:var(--muted);margin-top:1px;">'+item.qty+'</div>'+
            '<div style="font-size:11px;margin-top:2px;color:rgba(255,255,255,.6);">P'+item.protein+'g · C'+item.carbs+'g · F'+item.fat+'g</div>'+
            (item.notes?'<div style="font-size:10px;color:var(--muted);margin-top:2px;font-style:italic;">'+item.notes+'</div>':'')+
          '</div>'+
          '<div style="text-align:right;flex-shrink:0;">'+
            '<div style="font-family:\'Space Mono\';font-size:14px;font-weight:700;">'+item.calories+'</div>'+
            '<div style="font-size:10px;color:var(--muted);">kcal</div>'+
            '<div style="width:7px;height:7px;border-radius:50%;background:'+cc+';margin:4px 0 0 auto;" title="'+item.confidence+' confidence"></div>'+
          '</div>'+
        '</div>';
      }).join('')+
      '<div style="margin-top:14px;">'+
        '<div style="font-size:11px;color:var(--muted);text-align:center;margin-bottom:8px;">✓ = will be logged · tap to uncheck items to skip</div>'+
        '<button class="btn-primary" onclick="FOOD.logAllScanned()">Log Selected → '+addingTo+' ✓</button>'+
        '<button style="display:block;width:100%;padding:10px;background:none;border:none;color:var(--muted);font-size:13px;cursor:pointer;margin-top:6px;" onclick="FOOD.retakeScan()">↩ Retake Photo</button>'+
      '</div>';
  }

  function toggleScanItem(idx,btn){
    var row=$('sri-'+idx); if(!row) return;
    var isActive=btn.classList.contains('active');
    btn.classList.toggle('active',!isActive);
    btn.textContent=isActive?'':'✓';
    row.style.opacity=isActive?'0.28':'1';
  }

  function logAllScanned(){
    if(!pendingScannedItems.length) return;
    var logged=0;
    pendingScannedItems.forEach(function(item,i){
      var chk=$('sri-chk-'+i);
      if(!chk||!chk.classList.contains('active')) return;
      logFood({name:item.name,qty:item.qty,calories:item.calories,protein:item.protein,carbs:item.carbs,fat:item.fat,meal:addingTo||'Snacks',ai_detected:true});
      logged++;
    });
    if(logged>0) FORGE.toast('✦ '+logged+' AI item'+(logged>1?'s':'')+' logged!');
    else FORGE.toast('No items selected','err');
    closeScan();
    renderPanel(FORGE.getUser());
  }

  /* ═══════════════════════════════════════════════════
     BARCODE SCANNER  (ZXing + Open Food Facts)
  ═══════════════════════════════════════════════════ */
  var bcLiveRaf=null;

  function openBarcodeScan(meal){
    if(meal) addingTo=meal;
    var existing=$('barcode-scanner-modal'); if(existing) existing.remove();
    var wrap=document.createElement('div');
    wrap.id='barcode-scanner-modal';
    wrap.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,0.88);z-index:300;display:flex;align-items:flex-end;justify-content:center;backdrop-filter:blur(12px);';
    wrap.innerHTML=
      '<div class="scan-card">'+
        '<div class="scan-header">'+
          '<div>'+
            '<div class="modal-title">BARCODE SCANNER</div>'+
            '<div style="font-size:9px;font-family:\'Space Mono\';letter-spacing:2px;color:var(--accent);margin-top:2px;">📊 PRODUCT LOOKUP</div>'+
          '</div>'+
          '<div style="display:flex;align-items:center;gap:8px;">'+
            '<button class="bc-flash-btn hidden" id="barcode-flash-btn" onclick="FOOD.toggleFlash()" title="Toggle flash">🔦</button>'+
            '<button class="modal-close" onclick="FOOD.closeBarcodeScan()">✕</button>'+
          '</div>'+
        '</div>'+
        '<div style="display:flex;gap:6px;margin-bottom:12px;overflow-x:auto;padding-bottom:4px;scrollbar-width:none;" id="bc-meal-chips">'+
          MEALS.map(function(m){return '<button class="scan-meal-chip'+(m===addingTo?' active':'')+'" onclick="FOOD.setBcMeal(\''+m+'\',this)">'+MEAL_ICONS[m]+' '+m+'</button>';}).join('')+
        '</div>'+
        '<div id="bc-recent-wrap"></div>'+
        '<div class="scan-view-wrap" id="bc-view-wrap">'+
          '<video id="barcode-video" autoplay playsinline muted style="position:absolute;width:1px;height:1px;opacity:0;pointer-events:none;"></video>'+
          '<canvas id="bc-live-canvas" style="position:absolute;top:0;left:0;width:100%;height:100%;display:block;"></canvas>'+
          '<div class="scan-corners"><div class="sc sc-tl"></div><div class="sc sc-tr"></div><div class="sc sc-bl"></div><div class="sc sc-br"></div></div>'+
          '<div class="bc-scan-line"></div>'+
          '<div class="scan-hint-pill" id="barcode-hint">Align barcode within the frame</div>'+
        '</div>'+
        '<div id="bc-loading" class="scan-loading hidden">'+
          '<div class="scan-brain-anim">'+
            '<div class="scan-brain-emoji">📊</div>'+
            '<div class="scan-brain-rings"><div class="sbr sbr1"></div><div class="sbr sbr2"></div><div class="sbr sbr3"></div></div>'+
          '</div>'+
          '<div style="font-size:13px;color:var(--muted);margin-top:14px;text-align:center;font-weight:600;">Fetching nutrition data… 🧠</div>'+
          '<div class="scan-prog-bar"><div id="bc-prog-fill" class="scan-prog-fill" style="width:15%;"></div></div>'+
        '</div>'+
        '<div id="bc-result" class="hidden"></div>'+
      '</div>';
    document.body.appendChild(wrap);
    wrap.onclick=function(e){if(e.target===wrap) FOOD.closeBarcodeScan();};
    initBarcodeReader();
    renderBcRecent();
  }

  function setBcMeal(meal,btn){
    addingTo=meal;
    document.querySelectorAll('#bc-meal-chips .scan-meal-chip').forEach(function(c){c.classList.remove('active');});
    if(btn) btn.classList.add('active');
  }

  function initBarcodeReader(){
    if(!window.ZXing){
      var hint=$('barcode-hint'); if(hint) hint.textContent='Scanner loading…';
      var attempts=0;
      var iv=setInterval(function(){
        attempts++;
        if(window.ZXing){ clearInterval(iv); initBarcodeReader(); }
        else if(attempts>20){ clearInterval(iv); var h=$('barcode-hint'); if(h) h.textContent='Scanner unavailable. Use manual entry.'; }
      },300);
      return;
    }
    try{
      barcodeReader=new ZXing.BrowserMultiFormatReader();
      var videoEl=$('barcode-video'); if(!videoEl) return;
      videoEl.addEventListener('play',function onPlay(){
        videoEl.removeEventListener('play',onPlay);
        var stream=videoEl.srcObject;
        if(stream){
          var track=stream.getVideoTracks()[0];
          if(track){
            flashTrack=track; barcodeStream=stream;
            var caps=track.getCapabilities?track.getCapabilities():{};
            if(caps.torch){ var btn=$('barcode-flash-btn'); if(btn) btn.classList.remove('hidden'); }
          }
        }
        runBcLiveDraw();
      },{once:true});
      barcodeReader.decodeFromVideoDevice(undefined,'barcode-video',function(result,err){
        if(result){
          var code=result.getText();
          try{ barcodeReader.reset(); }catch(e){}
          barcodeReader=null;
          onBarcodeDetected(code);
        }
      });
    }catch(e){
      var hint=$('barcode-hint'); if(hint) hint.textContent='Scanner error. Please try again.';
    }
  }

  function runBcLiveDraw(){
    if(bcLiveRaf){cancelAnimationFrame(bcLiveRaf); bcLiveRaf=null;}
    var video=$('barcode-video'), canvas=$('bc-live-canvas');
    if(!video||!canvas) return;
    var ctx=canvas.getContext('2d');
    function draw(){
      var parent=canvas.parentElement;
      var cw=parent?parent.offsetWidth:320, ch=parent?parent.offsetHeight:220;
      if(cw!==canvas.width||ch!==canvas.height){canvas.width=cw; canvas.height=ch;}
      if(video.readyState>=2&&video.videoWidth>0){
        var vw=video.videoWidth, vh=video.videoHeight;
        var scale=Math.max(cw/vw,ch/vh);
        var sw=cw/scale, sh=ch/scale;
        ctx.drawImage(video,(vw-sw)/2,(vh-sh)/2,sw,sh,0,0,cw,ch);
      }
      bcLiveRaf=requestAnimationFrame(draw);
    }
    draw();
  }

  function onBarcodeDetected(code){
    if(bcLiveRaf){cancelAnimationFrame(bcLiveRaf); bcLiveRaf=null;}
    if(navigator.vibrate) navigator.vibrate([50,30,50]);
    var viewWrap=$('bc-view-wrap'); if(viewWrap) viewWrap.style.display='none';
    var chips=$('bc-meal-chips'); if(chips) chips.style.display='none';
    var loading=$('bc-loading'); if(loading) loading.classList.remove('hidden');
    var fill=$('bc-prog-fill'), pct=15;
    var fillIv=setInterval(function(){
      pct=Math.min(85,pct+8); if(fill) fill.style.width=pct+'%';
      if(pct>=85) clearInterval(fillIv);
    },400);
    lookupBarcode(code);
  }

  function closeBarcodeScan(){
    if(bcLiveRaf){cancelAnimationFrame(bcLiveRaf); bcLiveRaf=null;}
    if(barcodeReader){ try{ barcodeReader.reset(); }catch(e){} barcodeReader=null; }
    if(barcodeStream){ barcodeStream.getTracks().forEach(function(t){t.stop();}); barcodeStream=null; }
    flashOn=false; flashTrack=null;
    var modal=$('barcode-scanner-modal'); if(modal) modal.remove();
  }

  function toggleFlash(){
    if(!flashTrack) return;
    flashOn=!flashOn;
    try{ flashTrack.applyConstraints({advanced:[{torch:flashOn}]}); }catch(e){}
    var btn=$('barcode-flash-btn'); if(btn) btn.classList.toggle('active',flashOn);
  }

  function lookupBarcode(code){
    fetch('https://world.openfoodfacts.org/api/v0/product/'+encodeURIComponent(code)+'.json')
      .then(function(res){return res.json();})
      .then(function(data){
        if(data.status!==1||!data.product){ showBarcodeNotFound(code); return; }
        showBarcodeResult(data.product,code);
      })
      .catch(function(){ showBarcodeNotFound(code); });
  }

  function showBarcodeNotFound(code){
    var loading=$('bc-loading'); if(loading) loading.classList.add('hidden');
    var result=$('bc-result'); if(!result) return;
    var fill=$('bc-prog-fill'); if(fill) fill.style.width='100%';
    var meal=addingTo||'Snacks';
    result.classList.remove('hidden');
    result.innerHTML=
      '<div style="background:rgba(239,68,68,.08);border:1px solid rgba(239,68,68,.2);border-radius:14px;padding:22px;text-align:center;">'+
        '<div style="font-size:36px;margin-bottom:10px;">🔍</div>'+
        '<div style="font-family:\'Bebas Neue\';font-size:22px;letter-spacing:2px;margin-bottom:6px;">NOT FOUND</div>'+
        '<div style="font-size:12px;font-family:\'Space Mono\';color:var(--muted);margin-bottom:8px;">'+code+'</div>'+
        '<div style="font-size:13px;color:var(--muted);margin-bottom:18px;line-height:1.5;">Product not in database yet.<br>Log it manually instead.</div>'+
        '<button class="btn-primary" style="margin-bottom:10px;" onclick="FOOD.closeBarcodeScan();setTimeout(function(){FOOD.openAdd(\''+meal+'\');},120)">📝 Log Manually</button>'+
        '<button class="btn-ghost" style="width:100%;margin-top:4px;" onclick="FOOD.closeBarcodeScan()">✕ Close</button>'+
      '</div>';
  }

  function showBarcodeResult(product,code){
    var loading=$('bc-loading'); if(loading) loading.classList.add('hidden');
    var result=$('bc-result'); if(!result) return;
    var fill=$('bc-prog-fill'); if(fill) fill.style.width='100%';
    var n=product.nutriments||{};
    var name=((product.product_name||product.product_name_en||'Unknown Product')+'').trim();
    var brand=((product.brands||'')+'').trim();
    var serving=(product.serving_size||'100g')+'';
    var baseCal=Math.round(+(n['energy-kcal_serving']||n['energy-kcal_100g']||0));
    var baseProt=Math.max(0,parseFloat((+(n.proteins_serving||n.proteins_100g||0)).toFixed(1)));
    var baseCarbs=Math.max(0,parseFloat((+(n.carbohydrates_serving||n.carbohydrates_100g||0)).toFixed(1)));
    var baseFat=Math.max(0,parseFloat((+(n.fat_serving||n.fat_100g||0)).toFixed(1)));
    var img=product.image_front_small_url||product.image_small_url||'';
    var meal=addingTo||'Snacks';
    bcProduct={name:name,brand:brand,serving:serving,img:img,code:code,baseCal:baseCal,baseProt:baseProt,baseCarbs:baseCarbs,baseFat:baseFat};
    result.classList.remove('hidden');
    result.innerHTML=
      '<div class="bc-product-card">'+
        '<div style="font-size:9px;font-family:\'Space Mono\';letter-spacing:2px;color:var(--accent);margin-bottom:10px;">📊 PRODUCT FOUND</div>'+
        '<div style="display:flex;align-items:flex-start;gap:12px;">'+
          (img?'<img src="'+img+'" onerror="this.style.display=\'none\'" class="bc-product-img" />'
              :'<div class="bc-product-icon">🛒</div>')+
          '<div style="flex:1;min-width:0;">'+
            '<div class="bc-product-name">'+name+'</div>'+
            (brand?'<div class="bc-product-brand">'+brand+'</div>':'')+
            '<div class="bc-product-code">📊 '+code+'</div>'+
          '</div>'+
        '</div>'+
      '</div>'+
      '<div class="bc-servings-row">'+
        '<span class="bc-serv-label">SERVINGS</span>'+
        '<div class="bc-serv-ctrl">'+
          '<button class="bc-serv-step" onclick="FOOD.bcStepServing(-0.5)">−</button>'+
          '<input id="bc-servings" type="number" class="bc-serv-input" value="1" min="0.5" step="0.5" oninput="FOOD.bcUpdateServings()">'+
          '<button class="bc-serv-step" onclick="FOOD.bcStepServing(0.5)">+</button>'+
        '</div>'+
        '<span class="bc-serv-size">× '+serving+'</span>'+
      '</div>'+
      '<div style="font-size:9px;font-family:\'Space Mono\';letter-spacing:1.5px;color:var(--muted);margin-bottom:8px;text-align:center;">EDIT MACROS BELOW IF NEEDED</div>'+
      '<div class="bc-macro-edit-grid">'+
        '<div class="bc-macro-box"><input id="bc-edit-cal" type="number" class="set-inp bc-macro-inp" value="'+baseCal+'"><div class="bc-macro-lbl"><span class="bc-macro-dot" style="background:var(--accent);"></span>KCAL</div></div>'+
        '<div class="bc-macro-box"><input id="bc-edit-prot" type="number" class="set-inp bc-macro-inp" value="'+baseProt+'"><div class="bc-macro-lbl"><span class="bc-macro-dot" style="background:#4ADE80;"></span>PROTEIN</div></div>'+
        '<div class="bc-macro-box"><input id="bc-edit-carbs" type="number" class="set-inp bc-macro-inp" value="'+baseCarbs+'"><div class="bc-macro-lbl"><span class="bc-macro-dot" style="background:#FBBF24;"></span>CARBS</div></div>'+
        '<div class="bc-macro-box"><input id="bc-edit-fat" type="number" class="set-inp bc-macro-inp" value="'+baseFat+'"><div class="bc-macro-lbl"><span class="bc-macro-dot" style="background:#60A5FA;"></span>FAT</div></div>'+
      '</div>'+
      '<button class="btn-primary" style="margin-bottom:8px;" onclick="FOOD.logBarcodeProduct()">Add to '+meal+' ✓</button>'+
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">'+
        '<button class="btn-ghost" onclick="FOOD.rescanBarcode()">🔄 Scan Again</button>'+
        '<button class="btn-ghost" onclick="FOOD.closeBarcodeScan()">✕ Close</button>'+
      '</div>';
  }

  function bcUpdateServings(){
    if(!bcProduct) return;
    var inp=$('bc-servings');
    var mult=Math.max(0.5,parseFloat(inp?inp.value:1)||1);
    var ci=$('bc-edit-cal'), pi=$('bc-edit-prot'), cri=$('bc-edit-carbs'), fi=$('bc-edit-fat');
    if(ci) ci.value=Math.round(bcProduct.baseCal*mult);
    if(pi) pi.value=Math.round(bcProduct.baseProt*mult*10)/10;
    if(cri) cri.value=Math.round(bcProduct.baseCarbs*mult*10)/10;
    if(fi) fi.value=Math.round(bcProduct.baseFat*mult*10)/10;
  }

  function bcStepServing(delta){
    var inp=$('bc-servings'); if(!inp) return;
    var val=Math.max(0.5,Math.round((parseFloat(inp.value||1)+delta)*2)/2);
    inp.value=val;
    bcUpdateServings();
  }

  function rescanBarcode(){
    bcProduct=null;
    var result=$('bc-result'); if(result){result.classList.add('hidden'); result.innerHTML='';}
    var chips=$('bc-meal-chips'); if(chips) chips.style.display='';
    var recent=$('bc-recent-wrap'); if(recent) recent.style.display='';
    var viewWrap=$('bc-view-wrap'); if(viewWrap) viewWrap.style.display='';
    var loading=$('bc-loading'); if(loading) loading.classList.add('hidden');
    var fill=$('bc-prog-fill'); if(fill) fill.style.width='15%';
    var hint=$('barcode-hint'); if(hint) hint.textContent='Align barcode within the frame';
    if(!barcodeReader) initBarcodeReader();
  }

  function getRecentScans(){
    try{return JSON.parse(localStorage.getItem('forge_recent_scans')||'[]');}catch(e){return [];}
  }

  function saveRecentScan(item){
    var scans=getRecentScans();
    scans=scans.filter(function(s){return s.name!==item.name;});
    scans.unshift(item);
    try{localStorage.setItem('forge_recent_scans',JSON.stringify(scans.slice(0,5)));}catch(e){}
  }

  function renderBcRecent(){
    var wrap=$('bc-recent-wrap'); if(!wrap) return;
    var scans=getRecentScans();
    if(!scans.length){wrap.innerHTML=''; return;}
    wrap.innerHTML=
      '<div style="margin-bottom:10px;">'+
        '<div style="font-size:9px;font-family:\'Space Mono\';letter-spacing:2px;color:var(--muted);margin-bottom:8px;">RECENT SCANS</div>'+
        scans.map(function(s){
          var safeName=(s.name||'').replace(/'/g,"\\'");
          return '<button class="bc-recent-item" onclick="FOOD.logRecentScan(\''+safeName+'\','+
            (s.calories||0)+','+(s.protein||0)+','+(s.carbs||0)+','+(s.fat||0)+',\''+((s.qty||'').replace(/'/g,"\\'")||'1 serving')+'\')" >'+
            '<span class="bc-recent-name">'+s.name+'</span>'+
            '<span class="bc-recent-cal">'+Math.round(s.calories||0)+' kcal</span>'+
          '</button>';
        }).join('')+
      '</div>';
  }

  function logRecentScan(name,cal,prot,carbs,fat,qty){
    logFood({name:name,qty:qty,calories:cal,protein:prot,carbs:carbs,fat:fat,meal:addingTo||'Snacks',barcode_scanned:true});
    closeBarcodeScan();
    renderPanel(FORGE.getUser());
  }

  function logBarcodeProduct(){
    if(!bcProduct) return;
    var servings=Math.max(0.5,parseFloat(($('bc-servings')||{}).value||1)||1);
    var qty=servings===1?bcProduct.serving:(servings+' × '+bcProduct.serving);
    var cal=parseFloat(($('bc-edit-cal')||{}).value||0)||0;
    var prot=parseFloat(($('bc-edit-prot')||{}).value||0)||0;
    var carbs=parseFloat(($('bc-edit-carbs')||{}).value||0)||0;
    var fat=parseFloat(($('bc-edit-fat')||{}).value||0)||0;
    saveRecentScan({name:bcProduct.name,calories:cal,protein:prot,carbs:carbs,fat:fat,qty:bcProduct.serving});
    logFood({name:bcProduct.name,qty:qty,calories:cal,protein:prot,carbs:carbs,fat:fat,meal:addingTo||'Snacks',barcode_scanned:true});
    closeBarcodeScan();
    renderPanel(FORGE.getUser());
  }

  function initSwipeToDelete() {
    if (swipeListenerAdded) return;
    swipeListenerAdded = true;
    var startX = 0, startY = 0, activeWrap = null;
    document.addEventListener('touchstart', function(e) {
      var wrap = e.target.closest('.swipe-wrap');
      if (!wrap) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      activeWrap = wrap;
    }, { passive: true });
    document.addEventListener('touchmove', function(e) {
      if (!activeWrap) return;
      var dx = e.touches[0].clientX - startX;
      var dy = e.touches[0].clientY - startY;
      if (Math.abs(dy) > Math.abs(dx)) { activeWrap = null; return; }
      e.preventDefault();
      var item = activeWrap.querySelector('.swipe-item');
      var clamp = Math.max(-80, Math.min(0, dx));
      if (item) item.style.transform = 'translateX(' + clamp + 'px)';
    }, { passive: false });
    document.addEventListener('touchend', function() {
      if (!activeWrap) return;
      var item = activeWrap.querySelector('.swipe-item');
      if (item) {
        var cur = parseFloat(item.style.transform.replace('translateX(','')) || 0;
        item.style.transition = 'transform .2s ease';
        item.style.transform = cur < -40 ? 'translateX(-80px)' : 'translateX(0)';
        setTimeout(function(){ if(item) item.style.transition=''; }, 220);
      }
      activeWrap = null;
    }, { passive: true });
  }

  return {
    renderPanel:renderPanel, toggleMeal:toggleMeal,
    openAdd:openAdd, openScanForMeal:openScanForMeal,
    closeAdd:closeAdd, searchFood:searchFood, addFromDB:addFromDB, addCustom:addCustom, deleteFood:deleteFood,
    openScan:openScan, closeScan:closeScan, closeScanOpenManual:closeScanOpenManual,
    setScanMeal:setScanMeal, triggerUpload:triggerUpload, handleFileUpload:handleFileUpload,
    captureAndAnalyze:captureAndAnalyze, retakeScan:retakeScan,
    toggleScanItem:toggleScanItem, logAllScanned:logAllScanned,
    openBarcodeScan:openBarcodeScan, closeBarcodeScan:closeBarcodeScan,
    setBcMeal:setBcMeal, toggleFlash:toggleFlash, logBarcodeProduct:logBarcodeProduct,
    bcUpdateServings:bcUpdateServings, bcStepServing:bcStepServing,
    rescanBarcode:rescanBarcode, logRecentScan:logRecentScan
  };
})();