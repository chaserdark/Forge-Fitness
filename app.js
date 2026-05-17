/* ═══════════════════════════════════════════════════════
   FORGE app.js  —  Core · Auth · Onboarding · Dashboard · Profile
   ═══════════════════════════════════════════════════════ */

var FORGE = (function () {

  /* ─── helpers ─── */
  function $(id) { return document.getElementById(id); }
  function getUser() { try { return JSON.parse(localStorage.getItem('forge_user') || 'null'); } catch(e){return null;} }
  function saveUser(u) {
    localStorage.setItem('forge_user', JSON.stringify(u));
    var all = JSON.parse(localStorage.getItem('forge_users') || '[]');
    var i = all.findIndex(function(x){return x.id===u.id;});
    if (i>-1) all[i]=u; else all.push(u);
    localStorage.setItem('forge_users', JSON.stringify(all));
  }

  var toastTimer;
  function toast(msg, type) {
    var t = $('toast');
    t.textContent = msg;
    t.className = 'show ' + (type||'ok');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ t.className=''; }, 2800);
  }

  function showScreen(id) {
    document.querySelectorAll('.screen').forEach(function(s){ s.classList.remove('active'); });
    var el = $(id);
    if (el) el.classList.add('active');
  }

  /* ─── loading messages ─── */
  var loadMsgs = [
    'Warming up your gains…',
    'Loading your iron will…',
    'Forging your path…',
    'Chalk up. Let\'s go…',
    'Every rep counts. Log them all.',
    'Progress lives in the data.',
    'Syncing your sessions…',
    'Calculating your PRs…',
    'Beast mode: loading…',
    'No days off from being great.',
    'Your best session is next.',
    'Consistency is the ultimate flex.'
  ];

  /* ─── EXERCISE LIBRARY (shared) ─── */
  var EX = [
    {id:'bp',  name:'Bench Press',         muscle:'Chest',     equip:'Barbell',    icon:'🏋️'},
    {id:'ibp', name:'Incline Bench Press',  muscle:'Chest',     equip:'Barbell',    icon:'🏋️'},
    {id:'dbp', name:'Dumbbell Press',       muscle:'Chest',     equip:'Dumbbell',   icon:'💪'},
    {id:'pec', name:'Pec Deck',             muscle:'Chest',     equip:'Machine',    icon:'🔧'},
    {id:'cfly',name:'Cable Fly',            muscle:'Chest',     equip:'Cable',      icon:'🔗'},
    {id:'dips',name:'Dips',                 muscle:'Chest',     equip:'Bodyweight', icon:'🤸'},
    {id:'dl',  name:'Deadlift',             muscle:'Back',      equip:'Barbell',    icon:'🏋️'},
    {id:'bbr', name:'Barbell Row',          muscle:'Back',      equip:'Barbell',    icon:'🏋️'},
    {id:'pu',  name:'Pull-up',              muscle:'Back',      equip:'Bodyweight', icon:'🤸'},
    {id:'lpd', name:'Lat Pulldown',         muscle:'Back',      equip:'Cable',      icon:'🔗'},
    {id:'sr',  name:'Seated Row',           muscle:'Back',      equip:'Cable',      icon:'🔗'},
    {id:'fp',  name:'Face Pull',            muscle:'Back',      equip:'Cable',      icon:'🔗'},
    {id:'ohp', name:'Overhead Press',       muscle:'Shoulders', equip:'Barbell',    icon:'🏋️'},
    {id:'dsp', name:'DB Shoulder Press',    muscle:'Shoulders', equip:'Dumbbell',   icon:'💪'},
    {id:'lr',  name:'Lateral Raise',        muscle:'Shoulders', equip:'Dumbbell',   icon:'💪'},
    {id:'frar',name:'Front Raise',          muscle:'Shoulders', equip:'Dumbbell',   icon:'💪'},
    {id:'sq',  name:'Squat',                muscle:'Legs',      equip:'Barbell',    icon:'🏋️'},
    {id:'lp',  name:'Leg Press',            muscle:'Legs',      equip:'Machine',    icon:'🔧'},
    {id:'rdl', name:'Romanian Deadlift',    muscle:'Legs',      equip:'Barbell',    icon:'🏋️'},
    {id:'legc',name:'Leg Curl',             muscle:'Legs',      equip:'Machine',    icon:'🔧'},
    {id:'lege',name:'Leg Extension',        muscle:'Legs',      equip:'Machine',    icon:'🔧'},
    {id:'bss', name:'Bulgarian Split Squat',muscle:'Legs',      equip:'Dumbbell',   icon:'💪'},
    {id:'calf',name:'Calf Raise',           muscle:'Legs',      equip:'Machine',    icon:'🔧'},
    {id:'bc',  name:'Bicep Curl',           muscle:'Arms',      equip:'Dumbbell',   icon:'💪'},
    {id:'hc',  name:'Hammer Curl',          muscle:'Arms',      equip:'Dumbbell',   icon:'💪'},
    {id:'tpd', name:'Tricep Pushdown',      muscle:'Arms',      equip:'Cable',      icon:'🔗'},
    {id:'sk',  name:'Skull Crusher',        muscle:'Arms',      equip:'Barbell',    icon:'🏋️'},
    {id:'plnk',name:'Plank',                muscle:'Core',      equip:'Bodyweight', icon:'🤸'},
    {id:'crn', name:'Crunch',               muscle:'Core',      equip:'Bodyweight', icon:'🤸'},
    {id:'legr',name:'Leg Raise',            muscle:'Core',      equip:'Bodyweight', icon:'🤸'},
    {id:'abw', name:'Ab Wheel Rollout',     muscle:'Core',      equip:'Bodyweight', icon:'🤸'},
    {id:'ccr', name:'Cable Crunch',         muscle:'Core',      equip:'Cable',      icon:'🔗'},
  ];

  /* ─── onboarding state ─── */
  var ob = { step:1, total:5, data:{goal:null, level:null, days:4} };

  /* ─── dashboard state ─── */
  var loadChart = null;
  var activeTab = 'home';
  var rexDismissed = false;

  /* ══════════ BOOT ══════════ */
  function boot() {
    var msgEl = $('load-msg');
    var barEl = $('load-bar-fill');
    var pctEl = $('load-pct');
    var shuffled = loadMsgs.slice().sort(function(){ return Math.random()-.5; });
    var msgIdx = 0;

    /* Show first message */
    if (msgEl) msgEl.textContent = shuffled[0];

    /* Cycle messages every 650ms */
    var msgTimer = setInterval(function() {
      msgIdx = (msgIdx + 1) % shuffled.length;
      if (msgEl) {
        msgEl.style.opacity = '0';
        setTimeout(function() {
          if (msgEl) { msgEl.textContent = shuffled[msgIdx]; msgEl.style.opacity = '1'; }
        }, 180);
      }
    }, 1400);

    /* Animate progress bar in JS so it syncs with the actual delay */
    var pct = 0;
    var TOTAL_MS = 3200;
    var TICK = 40;
    var barTimer = setInterval(function() {
      pct = Math.min(100, pct + (100 / (TOTAL_MS / TICK)));
      /* Ease-out: slow down near 100 */
      var display = Math.round(pct);
      if (barEl) barEl.style.width = pct + '%';
      if (pctEl) pctEl.textContent = display + '%';
      if (pct >= 100) clearInterval(barTimer);
    }, TICK);

    setTimeout(function() {
      clearInterval(msgTimer);
      clearInterval(barTimer);
      if (barEl) barEl.style.width = '100%';
      if (pctEl) pctEl.textContent = '100%';

      var user = getUser();
      if (user && user.email === 'demo@forge.app') {
        var fresh = getDemoUser();
        saveUser(fresh);
        user = fresh;
      }
      if (user && user.onboarded) {
        showScreen('screen-dashboard');
        initDashboard(user);
        var tabParam = new URLSearchParams(window.location.search).get('tab');
        if (tabParam) setTimeout(function(){ goTab(tabParam); }, 100);
      } else if (user) {
        showScreen('screen-onboard');
        initOnboard(user.profile && user.profile.name ? user.profile.name : '');
      } else {
        showScreen('screen-auth');
      }
    }, 3400);
  }

  /* ══════════ AUTH ══════════ */
  function switchAuthTab(tab) {
    $('tab-signin').classList.toggle('active', tab==='signin');
    $('tab-signup').classList.toggle('active', tab==='signup');
    $('form-signin').classList.toggle('hidden', tab!=='signin');
    $('form-signup').classList.toggle('hidden', tab!=='signup');
  }

  function signIn() {
    var email = $('si-email').value.trim();
    var pass = $('si-pass').value;
    var err = $('si-err');
    err.textContent = '';
    if (!email||!pass) { err.textContent='Fill in all fields.'; return; }
    var all = JSON.parse(localStorage.getItem('forge_users')||'[]');
    var user = all.find(function(u){return u.email===email&&u.password===pass;});
    if (!user) { err.textContent='Incorrect email or password.'; return; }
    localStorage.setItem('forge_user', JSON.stringify(user));
    toast('Welcome back, '+(user.profile&&user.profile.name?user.profile.name:'Lifter')+'! 🔥');
    setTimeout(function(){
      if (user.onboarded) { showScreen('screen-dashboard'); initDashboard(user); }
      else { showScreen('screen-onboard'); initOnboard(user.profile&&user.profile.name||''); }
    }, 600);
  }

  function signUp() {
    var name=$('su-name').value.trim(), email=$('su-email').value.trim(), pass=$('su-pass').value;
    var err=$('su-err');
    err.textContent='';
    if (!name) { err.textContent='Name required.'; return; }
    if (!email||!email.includes('@')) { err.textContent='Valid email required.'; return; }
    if (pass.length<6) { err.textContent='Password min 6 characters.'; return; }
    var all = JSON.parse(localStorage.getItem('forge_users')||'[]');
    if (all.find(function(u){return u.email===email;})) { err.textContent='Email already registered.'; return; }
    var user = {id:Date.now(), email:email, password:pass, profile:{name:name}, onboarded:false, streak:0, streakRevives:3, workouts:[], bodyLog:[], foodLog:[], routines:[], createdAt:new Date().toISOString()};
    all.push(user);
    localStorage.setItem('forge_users', JSON.stringify(all));
    localStorage.setItem('forge_user', JSON.stringify(user));
    toast('Account created! Let\'s set you up 💪');
    setTimeout(function(){ showScreen('screen-onboard'); initOnboard(name); }, 500);
  }

  function fillDemo() {
    var all = JSON.parse(localStorage.getItem('forge_users')||'[]');
    var demoIndex = all.findIndex(function(u){return u.email==='demo@forge.app';});
    var demo = getDemoUser();
    if (demoIndex > -1) {
      all[demoIndex] = demo;
    } else {
      all.push(demo);
    }
    localStorage.setItem('forge_users', JSON.stringify(all));
    localStorage.setItem('forge_user', JSON.stringify(demo));
    $('si-email').value='demo@forge.app'; $('si-pass').value='demo123';
    switchAuthTab('signin');
    toast('Demo account ready! Signing you in...','info');
    setTimeout(signIn, 600);
  }

  function getDemoUser() {
    var now = Date.now();
    var DAY = 86400000;
    function mk(daysAgo, name, exs, vol) {
      var dur = Math.round(vol / 42) * 60;
      return { id:'dw'+daysAgo, date:new Date(now-DAY*daysAgo).toISOString(), name:name, totalVolume:vol, duration:dur, isRevive:false, exercises:exs };
    }
    var push1 = [{id:'bp',name:'Bench Press',muscle:'Chest',equip:'Barbell',sets:[{weight:102.5,reps:6,done:true},{weight:102.5,reps:5,done:true},{weight:95,reps:7,done:true}]},{id:'ibp',name:'Incline Bench Press',muscle:'Chest',equip:'Barbell',sets:[{weight:80,reps:8,done:true},{weight:80,reps:7,done:true}]},{id:'ohp',name:'Overhead Press',muscle:'Shoulders',equip:'Barbell',sets:[{weight:62,reps:8,done:true},{weight:62,reps:7,done:true}]},{id:'lr',name:'Lateral Raise',muscle:'Shoulders',equip:'Dumbbell',sets:[{weight:16,reps:12,done:true},{weight:16,reps:12,done:true}]},{id:'tpd',name:'Tricep Pushdown',muscle:'Arms',equip:'Cable',sets:[{weight:38,reps:12,done:true},{weight:38,reps:10,done:true}]}];
    var pull1 = [{id:'dl',name:'Deadlift',muscle:'Back',equip:'Barbell',sets:[{weight:145,reps:5,done:true},{weight:145,reps:4,done:true}]},{id:'bbr',name:'Barbell Row',muscle:'Back',equip:'Barbell',sets:[{weight:102.5,reps:8,done:true},{weight:102.5,reps:7,done:true}]},{id:'lpd',name:'Lat Pulldown',muscle:'Back',equip:'Cable',sets:[{weight:82,reps:10,done:true},{weight:82,reps:9,done:true}]},{id:'bc',name:'Bicep Curl',muscle:'Arms',equip:'Dumbbell',sets:[{weight:20,reps:12,done:true},{weight:20,reps:10,done:true}]},{id:'hc',name:'Hammer Curl',muscle:'Arms',equip:'Dumbbell',sets:[{weight:18,reps:12,done:true},{weight:18,reps:11,done:true}]}];
    var leg1 = [{id:'sq',name:'Squat',muscle:'Legs',equip:'Barbell',sets:[{weight:120,reps:6,done:true},{weight:120,reps:6,done:true},{weight:115,reps:5,done:true}]},{id:'rdl',name:'Romanian Deadlift',muscle:'Legs',equip:'Barbell',sets:[{weight:95,reps:8,done:true},{weight:95,reps:8,done:true}]},{id:'lp',name:'Leg Press',muscle:'Legs',equip:'Machine',sets:[{weight:200,reps:10,done:true},{weight:200,reps:10,done:true}]},{id:'legc',name:'Leg Curl',muscle:'Legs',equip:'Machine',sets:[{weight:60,reps:12,done:true},{weight:60,reps:10,done:true}]},{id:'calf',name:'Calf Raise',muscle:'Legs',equip:'Machine',sets:[{weight:100,reps:15,done:true},{weight:100,reps:15,done:true}]}];
    var push2 = [{id:'bp',name:'Bench Press',muscle:'Chest',equip:'Barbell',sets:[{weight:100,reps:8,done:true},{weight:100,reps:7,done:true}]},{id:'dips',name:'Dips',muscle:'Chest',equip:'Bodyweight',sets:[{weight:22,reps:10,done:true},{weight:22,reps:8,done:true}]},{id:'ohp',name:'Overhead Press',muscle:'Shoulders',equip:'Barbell',sets:[{weight:60,reps:8,done:true},{weight:60,reps:7,done:true}]},{id:'dsp',name:'DB Shoulder Press',muscle:'Shoulders',equip:'Dumbbell',sets:[{weight:32,reps:10,done:true},{weight:32,reps:9,done:true}]},{id:'sk',name:'Skull Crusher',muscle:'Arms',equip:'Barbell',sets:[{weight:40,reps:10,done:true},{weight:40,reps:9,done:true}]}];
    var pull2 = [{id:'bbr',name:'Barbell Row',muscle:'Back',equip:'Barbell',sets:[{weight:100,reps:8,done:true},{weight:100,reps:8,done:true}]},{id:'pu',name:'Pull-up',muscle:'Back',equip:'Bodyweight',sets:[{weight:10,reps:8,done:true},{weight:10,reps:7,done:true}]},{id:'sr',name:'Seated Row',muscle:'Back',equip:'Cable',sets:[{weight:75,reps:10,done:true},{weight:75,reps:10,done:true}]},{id:'fp',name:'Face Pull',muscle:'Back',equip:'Cable',sets:[{weight:30,reps:15,done:true},{weight:30,reps:12,done:true}]},{id:'bc',name:'Bicep Curl',muscle:'Arms',equip:'Dumbbell',sets:[{weight:20,reps:12,done:true},{weight:20,reps:11,done:true}]}];
    var leg2 = [{id:'sq',name:'Squat',muscle:'Legs',equip:'Barbell',sets:[{weight:117.5,reps:6,done:true},{weight:117.5,reps:6,done:true}]},{id:'bss',name:'Bulgarian Split Squat',muscle:'Legs',equip:'Dumbbell',sets:[{weight:30,reps:10,done:true},{weight:30,reps:9,done:true}]},{id:'rdl',name:'Romanian Deadlift',muscle:'Legs',equip:'Barbell',sets:[{weight:92.5,reps:8,done:true},{weight:92.5,reps:8,done:true}]},{id:'lege',name:'Leg Extension',muscle:'Legs',equip:'Machine',sets:[{weight:70,reps:12,done:true},{weight:70,reps:12,done:true}]},{id:'calf',name:'Calf Raise',muscle:'Legs',equip:'Machine',sets:[{weight:100,reps:15,done:true},{weight:100,reps:15,done:true}]}];
    var upper1 = [{id:'bp',name:'Bench Press',muscle:'Chest',equip:'Barbell',sets:[{weight:97.5,reps:6,done:true},{weight:97.5,reps:6,done:true}]},{id:'bbr',name:'Barbell Row',muscle:'Back',equip:'Barbell',sets:[{weight:97.5,reps:8,done:true},{weight:97.5,reps:7,done:true}]},{id:'ohp',name:'Overhead Press',muscle:'Shoulders',equip:'Barbell',sets:[{weight:58,reps:8,done:true}]},{id:'lpd',name:'Lat Pulldown',muscle:'Back',equip:'Cable',sets:[{weight:80,reps:10,done:true},{weight:80,reps:9,done:true}]},{id:'bc',name:'Bicep Curl',muscle:'Arms',equip:'Dumbbell',sets:[{weight:20,reps:12,done:true}]},{id:'tpd',name:'Tricep Pushdown',muscle:'Arms',equip:'Cable',sets:[{weight:36,reps:12,done:true}]}];
    return {
      id:9999, email:'demo@forge.app', password:'demo123',
      profile:{ name:'Alex', age:26, sex:'male', height:178, hunit:'cm', weight:84, wunit:'kg', targetWeight:80, goal:'build_muscle', level:'intermediate', days:5, calories:2850 },
      onboarded:true, streak:14, streakRevives:2,
      workouts:[
        mk(0, 'Push Day – Heavy',   push1,  2450),
        mk(2, 'Pull Day – Volume',  pull1,  2780),
        mk(4, 'Leg Day',            leg1,   3340),
        mk(5, 'Upper A – Strength', upper1, 2180),
        mk(7, 'Push Day',           push2,  2260),
        mk(9, 'Pull Day',           pull2,  2520),
        mk(10,'Leg Day – Heavy',    leg2,   3120),
        mk(12,'Push Day – Volume',  push1,  2380),
        mk(14,'Pull Day',           pull2,  2600),
        mk(15,'Leg Day',            leg1,   3200),
        mk(17,'Upper B – Hypertrophy',upper1,2100),
        mk(19,'Push Day',           push2,  2240),
        mk(21,'Pull Day – Strength',pull1,  2700),
        mk(22,'Leg Day – Volume',   leg2,   3050),
        mk(24,'Push Day',           push1,  2420),
        mk(26,'Pull Day',           pull2,  2580),
        mk(28,'Leg Day',            leg1,   3180),
        mk(30,'Push Day',           push2,  2350)
      ],
      bodyLog:[
        {date:new Date(now-DAY*30).toISOString(),weight:86.2,waist:84,bodyfat:20,notes:'Starting point.'},
        {date:new Date(now-DAY*21).toISOString(),weight:85.4,waist:83,bodyfat:19.5,notes:'Down a bit, strength up.'},
        {date:new Date(now-DAY*14).toISOString(),weight:84.8,waist:82,bodyfat:19,notes:'Looking leaner.'},
        {date:new Date(now-DAY*7).toISOString(),weight:84.1,waist:81,bodyfat:18.5,notes:'Feeling great, PRs incoming.'},
        {date:new Date(now-DAY*1).toISOString(),weight:83.8,waist:80.5,bodyfat:18.2,notes:'PR on bench today!'}
      ],
      foodLog:[
        {date:new Date(now-DAY*1).toISOString(),meal:'Breakfast',calories:680,protein:52,carbs:60,fat:22,notes:'Eggs, oats, protein shake.'},
        {date:new Date(now-DAY*1).toISOString(),meal:'Lunch',calories:820,protein:68,carbs:75,fat:24,notes:'Chicken, rice, veggies.'},
        {date:new Date(now-DAY*1).toISOString(),meal:'Dinner',calories:760,protein:58,carbs:70,fat:26,notes:'Salmon, sweet potato.'},
        {date:new Date(now).toISOString(),meal:'Breakfast',calories:650,protein:48,carbs:58,fat:20,notes:'Post-workout meal.'}
      ],
      routines:[
        {name:'PPL – Push Day',exercises:['bp','ibp','ohp','lr','tpd','dips']},
        {name:'PPL – Pull Day',exercises:['dl','bbr','lpd','sr','bc','hc']},
        {name:'PPL – Leg Day',exercises:['sq','rdl','lp','legc','bss','calf']}
      ],
      createdAt:new Date(now-DAY*30).toISOString()
    };
  }

  function signOut() {
    if (!confirm('Sign out?')) return;
    localStorage.removeItem('forge_user');
    showScreen('screen-auth');
    // hide rex
    var rf = $('rex-float'); if(rf) rf.classList.add('hidden');
    var rb = $('rex-show-btn'); if(rb) rb.classList.add('hidden');
  }

  /* ══════════ REX FLOAT PANEL ══════════ */
  function showRex() {
    var rf = $('rex-float');
    var rb = $('rex-show-btn');
    if (rf) {
      rf.classList.remove('hidden');
      window.requestAnimationFrame(function () {
        rf.classList.add('rex-visible');
      });
    }
    if (rb) rb.classList.add('hidden');
    rexDismissed = false;
  }

  function dismissRex() {
    var rf = $('rex-float');
    var rb = $('rex-show-btn');
    if (rf) {
      rf.classList.remove('rex-visible');
      window.setTimeout(function () {
        rf.classList.add('hidden');
      }, 280);
    }
    if (rb) rb.classList.remove('hidden');
    rexDismissed = true;
  }

  var rexTimer;
  function updateRexFloat(user) {
    var el = $('rex-float-msg'); if(!el) return;
    var msg = buildRexMsg(user);
    el.textContent = msg;
    if (!rexDismissed) {
      clearTimeout(rexTimer);
      rexTimer = setTimeout(showRex, 1800);
    }
  }

  function buildRexMsg(user) {
    var p = user.profile||{}, wk = user.workouts||[], hr = new Date().getHours();
    var streak = calcStreak(user), weekSes = getWeekWorkouts(user).length;
    var target = parseInt(p.days)||4;
    var name = p.name || 'Athlete';
    var realWk = wk.filter(function(w){return !w.isRevive;});
    var last = realWk.slice().sort(function(a,b){return new Date(b.date)-new Date(a.date);})[0];
    var daysSince = last ? Math.floor((Date.now()-new Date(last.date))/86400000) : 999;
    var totalVol = realWk.reduce(function(s,w){return s+(w.totalVolume||0);},0);

    if (!realWk.length) {
      return p.level==='beginner'
        ? 'Hey ' + name + '! New here? No stress — tap Workout, pick a template, and let\'s go.'
        : 'No sessions yet, ' + name + '. The bar is loaded. Time to get started.';
    }
    if (daysSince >= 4) return daysSince + ' days without training, ' + name + '. The weights miss you. Get back in — even 20 minutes counts.';
    if (streak >= 30) return '🔥 ' + streak + '-day streak, ' + name + '. That\'s elite discipline. You\'re not chasing motivation anymore — you ARE the habit.';
    if (streak >= 14) return '🔥 ' + streak + '-day streak! You\'ve been locked in for two weeks. ' + realWk.length + ' sessions, ' + Math.round(totalVol/1000) + 'K kg lifted. Keep building.';
    if (streak >= 7) return '🔥 ' + streak + '-day streak, ' + name + '. You\'re not building a habit — you\'re building an identity.';
    if (daysSince === 0) return 'Session logged today ✅ ' + (streak>1?streak+'-day streak 🔥. ':' ')+'Recovery is part of the grind. Eat, sleep, repeat.';
    if (weekSes >= target) return 'Week target crushed ✅ ' + weekSes + '/' + target + ' sessions done. Rest up — or go for a bonus.';
    if (weekSes > 0) return weekSes + ' sessions this week. ' + (target-weekSes) + ' more to hit your ' + target + '-day goal. You\'ve got this.';
    if (hr < 9) return 'Morning training hits different 🌅 The gym is yours, ' + name + '. Let\'s get it.';

    var general = [
      'Consistency beats intensity every time. Show up, log it, repeat.',
      'Progress isn\'t always visible in the mirror — it\'s always in the data.',
      'Every rep logged is a rep that compounds over time.',
      p.goal==='lose_fat' ? 'Fat loss is a calorie game. Log your food AND your training — both matter equally.' :
      p.goal==='build_muscle' ? 'Muscle is built with progressive overload + nutrition. Chase both every session.' :
      'The weights won\'t lift themselves. Show up for ' + name + '.'
    ];
    return general[Math.floor(Math.random()*general.length)];
  }

  /* ══════════ ONBOARDING ══════════ */
  function initOnboard(prefillName) {
    ob.step=1; ob.data={goal:null,level:null,days:4};
    renderObDots(); renderObStep();
    if (prefillName) { var el=$('ob-inp-name'); if(el) el.value=prefillName; }
  }

  function renderObDots() {
    var c=$('ob-dots'); if(!c)return;
    c.innerHTML='';
    for (var i=1;i<=ob.total;i++) {
      var d=document.createElement('div');
      d.className='ob-dot'+(i<ob.step?' done':i===ob.step?' active':'');
      c.appendChild(d);
    }
  }

  function renderObStep() {
    var body=$('ob-body'); if(!body)return;
    body.innerHTML='';
    var back=$('ob-back'), next=$('ob-next');
    back.classList.toggle('hidden', ob.step===1);
    next.textContent = ob.step===ob.total ? 'Start Training →' : 'Continue →';

    var div=document.createElement('div'); div.className='ob-step';
    div.innerHTML = getStepHTML(ob.step);
    body.appendChild(div);

    if (ob.step===3) {
      var calc=calcCalories();
      var calEl=$('ob-inp-cal'); if(calEl) calEl.placeholder=calc;
      if(ob.data.goal) document.querySelectorAll('.goal-card').forEach(function(c){if(c.dataset.goal===ob.data.goal)c.classList.add('selected');});
    }
    if (ob.step===4) {
      if(ob.data.level) document.querySelectorAll('.level-card').forEach(function(c){if(c.dataset.level===ob.data.level)c.classList.add('selected');});
      var lbl=$('ob-days-label'); if(lbl) lbl.textContent=ob.data.days+' days';
    }
    if (ob.step===5) buildObSummary();
  }

  function getStepHTML(s) {
    if (s===1) return '<div class="ob-title">TELL US<br><span>ABOUT YOU</span></div><div class="ob-sub">We\'ll personalise Rex\'s coaching and your goals.</div><div class="field"><label>First Name</label><input type="text" id="ob-inp-name" placeholder="What should Rex call you?" /></div><div class="grid-2"><div class="field"><label>Age</label><input type="number" id="ob-inp-age" placeholder="25" min="13" max="100" /></div><div class="field"><label>Sex</label><select id="ob-inp-sex"><option value="">Select</option><option value="male">Male</option><option value="female">Female</option><option value="other">Other</option></select></div></div>';
    if (s===2) return '<div class="ob-title">YOUR<br><span>BODY STATS</span></div><div class="ob-sub">Used to calculate calorie targets and track progress.</div><div class="field"><label>Height</label><div class="grid-2"><input type="number" id="ob-inp-height" placeholder="175" /><select id="ob-inp-hunit"><option value="cm">cm</option><option value="ft">ft</option></select></div></div><div class="field"><label>Current Weight</label><div class="grid-2"><input type="number" id="ob-inp-weight" placeholder="75" step="0.1" /><select id="ob-inp-wunit"><option value="kg">kg</option><option value="lbs">lbs</option></select></div></div><div class="field"><label>Target Weight <span style="color:var(--muted);font-size:10px;">(optional)</span></label><input type="number" id="ob-inp-tw" placeholder="70" step="0.1" /></div>';
    if (s===3) return '<div class="ob-title">YOUR<br><span>PRIMARY GOAL</span></div><div class="ob-sub">Pick what matters most. You can change this anytime.</div><div class="goal-grid"><div class="goal-card" data-goal="lose_fat" onclick="FORGE.selectGoal(this,\'lose_fat\')"><div class="goal-card-icon">🔥</div><div class="goal-card-name">Lose Fat</div><div class="goal-card-sub">Burn and lean out</div></div><div class="goal-card" data-goal="build_muscle" onclick="FORGE.selectGoal(this,\'build_muscle\')"><div class="goal-card-icon">💪</div><div class="goal-card-name">Build Muscle</div><div class="goal-card-sub">Gain size & strength</div></div><div class="goal-card" data-goal="strength" onclick="FORGE.selectGoal(this,\'strength\')"><div class="goal-card-icon">🏋️</div><div class="goal-card-name">Get Stronger</div><div class="goal-card-sub">Lift heavier weights</div></div><div class="goal-card" data-goal="maintain" onclick="FORGE.selectGoal(this,\'maintain\')"><div class="goal-card-icon">⚖️</div><div class="goal-card-name">Maintain</div><div class="goal-card-sub">Stay consistent</div></div></div><div class="field"><label>Daily Calorie Target</label><input type="number" id="ob-inp-cal" /></div>';
    if (s===4) return '<div class="ob-title">YOUR<br><span>EXPERIENCE</span></div><div class="ob-sub">Rex adjusts tips based on your training background.</div><div class="level-cards"><div class="level-card" data-level="beginner" onclick="FORGE.selectLevel(this,\'beginner\')"><div class="level-card-icon">🌱</div><div class="level-card-info"><div class="level-card-name">Beginner</div><div class="level-card-sub">Less than 1 year consistent training</div></div><div class="level-check">✓</div></div><div class="level-card" data-level="intermediate" onclick="FORGE.selectLevel(this,\'intermediate\')"><div class="level-card-icon">⚡</div><div class="level-card-info"><div class="level-card-name">Intermediate</div><div class="level-card-sub">1–3 years of regular lifting</div></div><div class="level-check">✓</div></div><div class="level-card" data-level="advanced" onclick="FORGE.selectLevel(this,\'advanced\')"><div class="level-card-icon">🔱</div><div class="level-card-info"><div class="level-card-name">Advanced</div><div class="level-card-sub">3+ years, chasing new PRs</div></div><div class="level-check">✓</div></div></div><div class="field mt-3"><label>Training Days Per Week</label><input type="range" id="ob-inp-days" min="1" max="7" value="'+ob.data.days+'" oninput="FORGE.updateDays(this.value)" /><div class="range-labels"><span>1 day</span><span id="ob-days-label" style="color:var(--accent);font-weight:700;">'+ob.data.days+' days</span><span>7 days</span></div></div>';
    if (s===5) return '<div class="ob-welcome"><div class="ob-welcome-av">🦬</div><div class="ob-welcome-name" id="ob-welcome-name">READY!</div><div class="ob-welcome-sub">Rex has your back. Let\'s build something unstoppable.</div></div><div id="ob-summary-wrap"></div><div class="ob-rex"><div class="ob-rex-icon">🦬</div><div><div style="font-size:10px;letter-spacing:2px;color:var(--accent);font-weight:700;margin-bottom:4px;">REX SAYS</div><div style="font-size:13px;line-height:1.5;" id="ob-rex-final">Gear up. Your first session is one tap away.</div></div></div>';
    return '';
  }

  function buildObSummary() {
    var nameEl=$('ob-welcome-name');
    if(nameEl && ob.data.name) nameEl.textContent='READY, '+ob.data.name.toUpperCase()+'!';
    var gn={lose_fat:'🔥 Lose Fat',build_muscle:'💪 Build Muscle',strength:'🏋️ Strength',maintain:'⚖️ Maintain'};
    var ln={beginner:'🌱 Beginner',intermediate:'⚡ Intermediate',advanced:'🔱 Advanced'};
    var w=$('ob-summary-wrap'); if(!w)return;
    w.innerHTML='<div class="ob-summary"><div class="ob-summary-row"><span>Name</span><span>'+(ob.data.name||'—')+'</span></div><div class="ob-summary-row"><span>Age</span><span>'+(ob.data.age||'—')+'</span></div><div class="ob-summary-row"><span>Weight</span><span>'+(ob.data.weight||'—')+' '+(ob.data.wunit||'kg')+'</span></div><div class="ob-summary-row"><span>Goal</span><span>'+(gn[ob.data.goal]||'—')+'</span></div><div class="ob-summary-row"><span>Level</span><span>'+(ln[ob.data.level]||'—')+'</span></div><div class="ob-summary-row"><span>Training Days</span><span>'+(ob.data.days||4)+'/week</span></div><div class="ob-summary-row"><span>Daily Calories</span><span>'+(ob.data.calories||calcCalories())+' kcal</span></div></div>';
    var rexMsgs={beginner:"You're starting something real today. I'll guide every step. Trust the process.",intermediate:"You know the grind. Let's sharpen the edge and level up the logging.",advanced:"You don't need motivation — you need data. Let's track everything and hit new PRs."};
    var rf=$('ob-rex-final'); if(rf) rf.textContent=rexMsgs[ob.data.level]||rexMsgs.beginner;
  }

  function obNext() {
    if (!validateObStep()) return;
    if (ob.step===ob.total) { saveOnboard(); return; }
    ob.step++;
    renderObDots(); renderObStep();
  }
  function obBack() {
    if (ob.step>1) { ob.step--; renderObDots(); renderObStep(); }
  }

  function validateObStep() {
    var s=ob.step;
    if (s===1) {
      var n=$('ob-inp-name'), a=$('ob-inp-age');
      if(!n||!n.value.trim()){toast('Enter your name','err');return false;}
      if(!a||!a.value||a.value<13||a.value>100){toast('Enter a valid age','err');return false;}
      ob.data.name=n.value.trim(); ob.data.age=a.value; ob.data.sex=($('ob-inp-sex')&&$('ob-inp-sex').value)||'other';
    }
    if (s===2) {
      var h=$('ob-inp-height'), w=$('ob-inp-weight');
      if(!h||!h.value){toast('Enter your height','err');return false;}
      if(!w||!w.value){toast('Enter your weight','err');return false;}
      ob.data.height=h.value; ob.data.hunit=($('ob-inp-hunit')&&$('ob-inp-hunit').value)||'cm';
      ob.data.weight=w.value; ob.data.wunit=($('ob-inp-wunit')&&$('ob-inp-wunit').value)||'kg';
      ob.data.targetWeight=($('ob-inp-tw')&&$('ob-inp-tw').value)||null;
    }
    if (s===3) {
      if(!ob.data.goal){toast('Select a goal','err');return false;}
      var c=$('ob-inp-cal'); ob.data.calories=(c&&c.value)?parseInt(c.value):calcCalories();
    }
    if (s===4) {
      if(!ob.data.level){toast('Select your experience level','err');return false;}
      ob.data.days=parseInt($('ob-inp-days')&&$('ob-inp-days').value)||4;
    }
    return true;
  }

  function calcCalories() {
    var w=parseFloat(ob.data.weight)||75, h=parseFloat(ob.data.height)||175;
    var wKg=ob.data.wunit==='lbs'?w*0.453592:w, hCm=ob.data.hunit==='ft'?h*30.48:h;
    var age=parseInt(ob.data.age)||25, male=ob.data.sex==='male';
    var bmr=male?(88.362+13.397*wKg+4.799*hCm-5.677*age):(447.593+9.247*wKg+3.098*hCm-4.330*age);
    var mult=[1.2,1.375,1.55,1.725][Math.min(Math.floor((ob.data.days-1)/2),3)];
    var tdee=Math.round(bmr*mult);
    if(ob.data.goal==='lose_fat') tdee-=300;
    if(ob.data.goal==='build_muscle') tdee+=200;
    return tdee;
  }

  function selectGoal(el, goal) {
    document.querySelectorAll('.goal-card').forEach(function(c){c.classList.remove('selected');});
    el.classList.add('selected'); ob.data.goal=goal;
    var c=$('ob-inp-cal'); if(c) c.placeholder=calcCalories();
  }
  function selectLevel(el, level) {
    document.querySelectorAll('.level-card').forEach(function(c){c.classList.remove('selected');});
    el.classList.add('selected'); ob.data.level=level;
  }
  function updateDays(v) {
    ob.data.days=parseInt(v);
    var l=$('ob-days-label'); if(l) l.textContent=v+' day'+(v>1?'s':'');
  }

  function saveOnboard() {
    var user=getUser()||{id:Date.now()};
    user.profile={
      name:ob.data.name, age:ob.data.age, sex:ob.data.sex,
      height:ob.data.height, hunit:ob.data.hunit,
      weight:ob.data.weight, wunit:ob.data.wunit,
      targetWeight:ob.data.targetWeight, goal:ob.data.goal,
      level:ob.data.level, days:ob.data.days, calories:ob.data.calories||calcCalories()
    };
    user.onboarded=true; user.streak=0; user.streakRevives=3;
    user.workouts=user.workouts||[]; user.bodyLog=user.bodyLog||[];
    user.foodLog=user.foodLog||[]; user.routines=user.routines||[];
    saveUser(user);
    toast('Profile saved! Let\'s get to work 🔥');
    setTimeout(function(){ showScreen('screen-dashboard'); initDashboard(user); }, 600);
  }

  /* ══════════ DASHBOARD ══════════ */
  function initDashboard(user) {
    if (!user) user=getUser();
    if (!user) { showScreen('screen-auth'); return; }
    var p=user.profile||{};

    // Set date
    var dateEl=$('dash-date');
    if(dateEl){
      var now=new Date();
      var days=['SUNDAY','MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY'];
      var months=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
      dateEl.textContent=days[now.getDay()]+', '+months[now.getMonth()]+' '+now.getDate();
    }

    // greeting
    var hr=new Date().getHours();
    var grind=hr<12?'MORNING GRIND,':hr<17?'AFTERNOON GRIND,':'EVENING GRIND,';
    var dg=$('dash-greeting'), dn=$('dash-name');
    if(dg) dg.textContent=grind;
    if(dn) dn.textContent=(p.name||'ATHLETE').toUpperCase();

    // level badge
    var lavEl=$('dash-level-av'), lvlEl=$('dash-level-val');
    var lvlMap={beginner:'BEGINNER',intermediate:'INTER',advanced:'ADVANCED'};
    if(lavEl) lavEl.textContent=(p.name||'A').charAt(0).toUpperCase();
    if(lvlEl) lvlEl.textContent=lvlMap[p.level]||'BEGINNER';

    $('bottom-nav').style.display='grid';
    rexDismissed = false;
    goTab('home');
  }

  function renderHome(user) {
    if(!user) user=getUser();
    if(!user) return;
    renderHeroStats(user);
    renderLoadChart(user);
    renderWeekCal(user);
    renderGoalBars(user);
    renderBodyStats(user);
    renderNextCard(user);
    renderVolTargets(user);
    GAMIFY.renderGamifySection(user);
    renderRecentSessions(user);
    updateRexFloat(user);
    GAMIFY.updateBadge(user);
  }

  function renderRecentSessions(user) {
    var el = $('recent-sessions'); if(!el) return;
    var wk = (user.workouts||[]).filter(function(w){return !w.isRevive;})
               .slice().sort(function(a,b){return new Date(b.date)-new Date(a.date);})
               .slice(0,4);
    if(!wk.length){
      el.innerHTML='<div style="text-align:center;padding:20px 0;color:var(--muted);font-size:13px;">No sessions yet. Tap Workout to begin.</div>';
      return;
    }
    el.innerHTML = wk.map(function(w){
      var d=new Date(w.date);
      var daysAgo=Math.floor((Date.now()-d)/86400000);
      var when=daysAgo===0?'Today':daysAgo===1?'Yesterday':daysAgo+' days ago';
      var muscles=[...new Set((w.exercises||[]).map(function(e){return e.muscle;}))].slice(0,3).join(' · ');
      var vol=(w.totalVolume||0)>=1000?((w.totalVolume/1000).toFixed(1)+'K'):(w.totalVolume||0).toLocaleString();
      return '<div class="recent-session-row" onclick="FORGE.goTab(\'workout\');setTimeout(function(){WORKOUT.openHistory();},50)">' +
        '<div class="rs-left">' +
          '<div class="rs-name">' + w.name + '</div>' +
          '<div class="rs-meta">' + when + (muscles?' · '+muscles:'') + '</div>' +
        '</div>' +
        '<div class="rs-vol">' + vol + ' <span style="font-size:10px;color:var(--muted);">KG</span></div>' +
      '</div>';
    }).join('');
  }

  /* ─── HERO STATS ─── */
  function renderHeroStats(user) {
    var weekWk = getWeekWorkouts(user);
    var weekVol = weekWk.reduce(function(s,w){return s+(w.totalVolume||0);},0);
    var streak = calcStreak(user);
    var p = user.profile||{};
    var target = parseInt(p.days)||4;
    var goalPct = target > 0 ? Math.min(100, Math.round(weekWk.length / target * 100)) : 0;

    var hv = $('hero-vol');
    if(hv) {
      if(weekVol >= 1000) {
        hv.innerHTML = (weekVol/1000).toFixed(1) + ' <span class="hstat-unit">K KG</span>';
      } else {
        hv.innerHTML = weekVol.toLocaleString() + ' <span class="hstat-unit">KG</span>';
      }
    }

    var hs = $('hero-streak');
    if(hs) hs.innerHTML = '<span class="hstat-streak-num">' + streak + '</span> <span class="hstat-unit">DAYS</span>';

    var hse = $('hero-sessions');
    if(hse) hse.textContent = weekWk.length + (weekWk.length===1?' SESSION':' SESSIONS');

    var hg = $('hero-goal');
    if(hg) hg.innerHTML = goalPct + ' <span class="hstat-unit">% DONE</span>';

    var hgf = $('hero-goal-fill');
    if(hgf) hgf.style.width = goalPct + '%';
  }

  /* ─── TRAINING LOAD CHART ─── */
  function renderLoadChart(user) {
    var ctx = $('load-chart');
    var labelsEl = $('chart-labels');
    if(!ctx) return;
    if(loadChart){loadChart.destroy();loadChart=null;}

    var wk = (user.workouts||[]).filter(function(w){return !w.isRevive;}).slice(-7);

    if(!wk.length) {
      if(labelsEl) labelsEl.innerHTML = '';
      var c = ctx.getContext('2d');
      ctx.height = 60;
      c.fillStyle = 'rgba(107,107,111,.4)';
      c.font = '13px DM Sans';
      c.textAlign = 'center';
      c.fillText('Log workouts to see training load', ctx.offsetWidth/2||160, 38);
      return;
    }

    var labels = wk.map(function(w,i){ return 'S' + (i+1); });
    var data = wk.map(function(w){ return w.totalVolume||0; });

    // Render session labels below chart
    if(labelsEl) {
      labelsEl.innerHTML = wk.map(function(w,i){
        var v = w.totalVolume||0;
        var display = v>=1000 ? (v/1000).toFixed(0)+'K' : v.toLocaleString();
        return '<div class="csl-item"><div class="csl-name">S'+(i+1)+'</div><div class="csl-val">'+display+'</div></div>';
      }).join('');
    }

    if(typeof Chart === 'undefined') return;

    loadChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [{
          data: data,
          borderColor: '#FF6B2B',
          backgroundColor: function(context) {
            var chart = context.chart;
            var ctx2 = chart.ctx;
            var gradient = ctx2.createLinearGradient(0,0,0,140);
            gradient.addColorStop(0, 'rgba(255,107,43,0.22)');
            gradient.addColorStop(1, 'rgba(255,107,43,0)');
            return gradient;
          },
          borderWidth: 2.5,
          pointBackgroundColor: '#FF6B2B',
          pointBorderColor: '#0A0A0B',
          pointBorderWidth: 2,
          pointRadius: 5,
          pointHoverRadius: 7,
          fill: true,
          tension: 0.4
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#18181B',
            borderColor: 'rgba(255,107,43,0.3)',
            borderWidth: 1,
            titleColor: 'rgba(255,255,255,0.5)',
            bodyColor: '#F5F5F5',
            padding: 10,
            callbacks: {
              title: function(items) {
                var idx = items[0].dataIndex;
                return wk[idx] ? new Date(wk[idx].date).toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'}) : '';
              },
              label: function(c2) {
                var v = c2.parsed.y;
                return ' ' + (v>=1000?(v/1000).toFixed(1)+'K':v.toLocaleString()) + ' kg volume';
              }
            }
          }
        },
        scales: {
          x: {
            display: false
          },
          y: {
            display: false,
            grid: { display: false }
          }
        }
      }
    });
  }

  function calcStreak(user) {
    var wk=(user.workouts||[]).filter(function(w){return !w.isRevive;});
    if(!wk.length) return 0;
    var days=[...new Set(wk.map(function(w){return w.date.slice(0,10);}))].sort().reverse();
    var today=new Date().toISOString().slice(0,10);
    var yest=new Date(Date.now()-86400000).toISOString().slice(0,10);
    if(days[0]!==today&&days[0]!==yest) return 0;
    // Walk back until a gap > 2 days breaks the chain
    var oldestInChain = days[0];
    for(var i=0;i<days.length-1;i++){
      var diff=(new Date(days[i])-new Date(days[i+1]))/86400000;
      if(diff<=2) { oldestInChain=days[i+1]; } else { break; }
    }
    // Return calendar day span (more intuitive than workout count)
    return Math.round((new Date(days[0])-new Date(oldestInChain))/86400000)+1;
  }

  function getWeekWorkouts(user) {
    var wk=user.workouts||[];
    var now=new Date(), dow=now.getDay()===0?6:now.getDay()-1;
    var ws=new Date(now); ws.setDate(now.getDate()-dow); ws.setHours(0,0,0,0);
    return wk.filter(function(w){return !w.isRevive&&new Date(w.date)>=ws;});
  }

  function renderWeekCal(user) {
    var cal=$('week-cal'); if(!cal)return;
    cal.innerHTML='';
    var days=['M','T','W','T','F','S','S'];
    var now=new Date(), todayDow=now.getDay()===0?6:now.getDay()-1;
    var weekVol=0;
    for(var i=0;i<7;i++){
      var d=new Date(now); d.setDate(now.getDate()-todayDow+i); d.setHours(0,0,0,0);
      var key=d.toISOString().slice(0,10);
      var daySes=(user.workouts||[]).filter(function(w){return !w.isRevive&&w.date&&w.date.slice(0,10)===key;});
      daySes.forEach(function(w){weekVol+=(w.totalVolume||0);});
      var isToday=(i===todayDow);
      var div=document.createElement('div'); div.className='week-cal-day';
      var dotClass='wcd-dot'+(daySes.length?' done':isToday?' today':'');
      div.innerHTML='<div class="wcd-label">'+days[i]+'</div><div class="'+dotClass+'">'+(daySes.length?'✓':d.getDate())+'</div>';
      cal.appendChild(div);
    }
    var vl=$('week-vol-label'); if(vl) vl.textContent=weekVol>0?weekVol.toLocaleString()+' kg':'0 kg';
  }

  function renderGoalBars(user) {
    var el=$('goal-bars'); if(!el)return;
    var p=user.profile||{}, wk=user.workouts||[], fl=user.foodLog||[], bl=user.bodyLog||[];
    var weekSes=getWeekWorkouts(user).length, target=parseInt(p.days)||4;
    var todayKey=new Date().toISOString().slice(0,10);
    var todayCals=fl.filter(function(f){return f.date&&f.date.slice(0,10)===todayKey;}).reduce(function(s,f){return s+(f.calories||0);},0);
    var calTarget=parseInt(p.calories)||2000;
    var goals=[
      {label:'🏋️ Sessions',cur:weekSes,tar:target,unit:'sessions',color:'var(--accent)'},
      {label:'🔥 Calories Today',cur:todayCals,tar:calTarget,unit:'kcal',color:'var(--red)'},
    ];
    el.innerHTML=goals.map(function(g){
      var pct=g.tar>0?Math.min(100,Math.round(g.cur/g.tar*100)):0;
      return '<div class="goal-bar"><div class="goal-bar-header"><span class="goal-bar-label">'+g.label+'</span><span class="goal-bar-pct">'+pct+'%</span></div><div class="goal-bar-track"><div class="goal-bar-fill" style="width:'+pct+'%;background:'+g.color+';"></div></div><div class="goal-bar-sub">'+g.cur.toLocaleString()+' / '+g.tar.toLocaleString()+' '+g.unit+'</div></div>';
    }).join('');
  }

  function renderBodyStats(user) {
    var el=$('body-stats-content'); if(!el)return;
    var p=user.profile||{}, bl=user.bodyLog||[];
    var latest=bl.length?bl[bl.length-1]:null;
    var w=latest?latest.weight:(p.weight||'—');
    var prev=bl.length>1?bl[bl.length-2]:null;
    var delta=prev&&latest?(parseFloat(latest.weight)-parseFloat(prev.weight)).toFixed(1):null;
    var dc=delta!==null?(parseFloat(delta)<0?'var(--green)':'var(--red)'):'var(--muted)';
    var ds=delta!==null?(delta>0?'+':'')+delta+' '+(p.wunit||'kg'):'—';
    var bmi=calcBMI(w,p.height,p.wunit,p.hunit);
    el.innerHTML='<div class="body-stats-grid"><div class="bsg-box"><div class="bsg-val">'+w+'</div><div class="bsg-label">'+(p.wunit||'kg')+'</div><div class="bsg-delta" style="color:'+dc+'">'+ds+'</div></div><div class="bsg-box"><div class="bsg-val">'+(bmi||'—')+'</div><div class="bsg-label">BMI</div><div class="bsg-delta" style="color:var(--muted)">'+(bmi?bmiCat(bmi):'')+'</div></div><div class="bsg-box"><div class="bsg-val">'+bl.length+'</div><div class="bsg-label">Logs</div><div class="bsg-delta" style="color:var(--muted)">check-ins</div></div></div><button onclick="FORGE.openCheckin()" style="width:100%;padding:9px;background:var(--bg);border:1px solid var(--border);border-radius:10px;color:var(--muted);font-size:12px;font-weight:600;cursor:pointer;margin-top:11px;">+ Log Weigh-In</button>';
  }

  function calcBMI(w,h,wu,hu) {
    var wk=parseFloat(w), hk=parseFloat(h);
    if(!wk||!hk) return null;
    if(wu==='lbs') wk*=0.453592;
    var hm=hu==='ft'?hk*0.3048:hk/100;
    return (wk/(hm*hm)).toFixed(1);
  }
  function bmiCat(b) { var v=parseFloat(b); return v<18.5?'Underweight':v<25?'Normal':v<30?'Overweight':'Obese'; }

  function renderNextCard(user) {
    var nn=$('next-name'), ns=$('next-sub'); if(!nn)return;
    var rts=user.routines||[];
    if(rts.length){nn.textContent=rts[0].name;ns.textContent=(rts[0].exercises&&rts[0].exercises.length||0)+' exercises';}
    else{nn.textContent='Create a Routine';ns.textContent='Tap to build your first plan';}
  }

  function renderVolTargets(user) {
    var el=$('vol-targets'); if(!el)return;
    var weekWk=getWeekWorkouts(user);
    var sets={Chest:0,Back:0,Legs:0,Shoulders:0,Arms:0,Core:0};
    weekWk.forEach(function(w){(w.exercises||[]).forEach(function(ex){if(sets[ex.muscle]!==undefined)sets[ex.muscle]+=(ex.sets&&ex.sets.length)||0;});});
    var targets=[
      {n:'Chest',t:12,c:'#EF4444',i:'🫀'},
      {n:'Back',t:14,c:'#3B82F6',i:'🦾'},
      {n:'Legs',t:16,c:'#22C55E',i:'🦵'},
      {n:'Shoulders',t:12,c:'#8B5CF6',i:'💪'},
      {n:'Arms',t:10,c:'#F59E0B',i:'💪'},
      {n:'Core',t:8,c:'#EC4899',i:'🔩'}
    ];
    el.innerHTML=targets.map(function(t){
      var cur=sets[t.n]||0, pct=Math.min(100,Math.round(cur/t.t*100));
      return '<div class="vol-row"><div class="vol-row-icon">'+t.i+'</div><div class="vol-row-head"><span class="vol-row-name">'+t.n+'</span><span class="vol-row-val">'+cur+'/'+t.t+'</span></div><div class="vol-track"><div class="vol-fill" style="width:'+pct+'%;background:'+t.c+';"></div></div></div>';
    }).join('');
  }

  /* ─── BODY CHECK-IN ─── */
  function openCheckin() { $('checkin-modal').classList.remove('hidden'); }
  function closeCheckin(e) {
    if (!e || e.target===$('checkin-modal')) $('checkin-modal').classList.add('hidden');
  }
  function saveCheckin() {
    var w=$('ci-weight').value;
    if(!w){toast('Enter your weight','err');return;}
    var user=getUser();
    if(!user.bodyLog) user.bodyLog=[];
    user.bodyLog.push({date:new Date().toISOString(),weight:parseFloat(w),waist:parseFloat($('ci-waist').value)||null,bodyfat:parseFloat($('ci-bf').value)||null,notes:$('ci-notes').value||''});
    saveUser(user);
    GAMIFY.onBodyLog(user);
    $('checkin-modal').classList.add('hidden');
    toast('Check-in saved 💪');
    renderBodyStats(user); renderGoalBars(user);
  }

  /* ─── TAB SWITCHING ─── */
  function goTab(tab) {
    activeTab=tab;
    ['home','workout','food','profile','calendar'].forEach(function(t){
      var btn=$('nav-'+t); if(btn) btn.classList.toggle('active',t===tab);
      var sbtn=$('snav-'+t); if(sbtn) sbtn.classList.toggle('active',t===tab);
      var panel=$('dash-'+t); if(panel) panel.classList.toggle('hidden',t!==tab);
    });
    // Show skeleton in content panels immediately, then render real content next frame
    var innerMap={workout:'wk-panel-inner',food:'food-panel-inner',profile:'profile-panel-inner',calendar:'calendar-panel-inner'};
    var innerId=innerMap[tab];
    if(innerId){ var skel=$(innerId); if(skel) skel.innerHTML=buildSkeleton(); }
    var user=getUser();
    requestAnimationFrame(function(){
      if(tab==='home') renderHome(user);
      else if(tab==='workout') WORKOUT.renderPanel(user);
      else if(tab==='food') FOOD.renderPanel(user);
      else if(tab==='profile') renderProfile(user);
      else if(tab==='calendar') renderCalendar(user);
    });
  }

  function buildSkeleton(){
    return '<div class="skel-wrap">'+
      [1,2,3].map(function(i){
        return '<div class="skel-card">'+
          '<div class="skel-line" style="width:'+(55+i*7)+'%"></div>'+
          '<div class="skel-line" style="width:'+(30+i*5)+'%;margin-top:8px;"></div>'+
          '<div class="skel-block"></div>'+
        '</div>';
      }).join('')+
    '</div>';
  }

  /* ─── PROFILE ─── */
  function renderProfile(user) {
    var el=$('profile-panel-inner'); if(!el)return;
    if(!user) user=getUser();
    var p=user.profile||{}, wk=(user.workouts||[]).filter(function(w){return !w.isRevive;}), bl=user.bodyLog||[];
    var streak=calcStreak(user), totalVol=wk.reduce(function(s,w){return s+(w.totalVolume||0);},0);
    var gl={lose_fat:'🔥 Lose Fat',build_muscle:'💪 Build Muscle',strength:'🏋️ Strength',maintain:'⚖️ Maintain'};
    var ll={beginner:'🌱 Beginner',intermediate:'⚡ Intermediate',advanced:'🔱 Advanced'};
    var rev=user.streakRevives||0;
    el.innerHTML='<div style="padding-bottom:24px;"><div style="text-align:center;padding:20px 0 24px;"><div class="profile-av av-pick" onclick="FORGE.openAvatarPicker()">'+(p.avatar||'🦬')+'<div class="av-edit-badge">✏️</div></div><div class="profile-name">'+(p.name||'LIFTER').toUpperCase()+'</div><div class="profile-level">'+(ll[p.level]||'🌱 Beginner')+'</div></div><div class="profile-stats"><div class="ps-box"><div class="ps-val">'+streak+'</div><div class="ps-label">Streak 🔥</div></div><div class="ps-box"><div class="ps-val">'+wk.length+'</div><div class="ps-label">Sessions</div></div><div class="ps-box"><div class="ps-val">'+(totalVol>=1000?(totalVol/1000).toFixed(1)+'k':totalVol)+'</div><div class="ps-label">kg Lifted</div></div></div><div class="card mb-2"><div class="card-label mb-3">Streak Revives</div><div style="display:flex;gap:9px;margin-bottom:10px;">'+(function(){var s='';for(var i=0;i<3;i++){s+='<div class="revive-token" style="background:'+(i<rev?'linear-gradient(135deg,var(--accent),var(--accent2))':'var(--bg)')+';">'+( i<rev?'🔥':'⬜')+'</div>';}return s;})()+'</div><div style="font-size:12px;color:var(--muted);margin-bottom:10px;">Missing 1 day keeps streak alive (2-day rule). '+rev+'/3 revives left.</div>'+(rev>0?'<button onclick="FORGE.useRevive()" style="width:100%;padding:10px;background:rgba(255,107,43,.1);border:1px solid rgba(255,107,43,.3);border-radius:10px;color:var(--accent);font-size:12px;font-weight:700;cursor:pointer;">Use Revive 🔥</button>':'')+'</div><div class="card mb-2"><div class="card-label mb-3">Profile</div>'+(function(){var rows=[['Name',p.name||'—'],['Age',(p.age||'—')+' yrs'],['Weight',(p.weight||'—')+' '+(p.wunit||'kg')],['Height',(p.height||'—')+' '+(p.hunit||'cm')],['Goal',gl[p.goal]||'—'],['Calories',(p.calories||'—')+' kcal/day'],['Training',(p.days||'—')+' days/week']];return rows.map(function(r){return '<div class="info-row"><span class="info-row-label">'+r[0]+'</span><span class="info-row-val">'+r[1]+'</span></div>';}).join('');})()+'</div><div class="card mb-2"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;"><div class="card-label">Body Log</div><button onclick="FORGE.openCheckin()" style="background:var(--accent);border:none;border-radius:8px;padding:5px 12px;color:#fff;font-size:11px;font-weight:700;cursor:pointer;">+ Log</button></div>'+(bl.length===0?'<div style="text-align:center;color:var(--muted);font-size:13px;padding:14px 0;">No check-ins yet.</div>':bl.slice().reverse().slice(0,5).map(function(e){return '<div class="body-log-entry"><div><div style="font-size:12px;font-weight:700;">'+new Date(e.date).toLocaleDateString('en-US',{month:'short',day:'numeric'})+'</div>'+(e.notes?'<div style="font-size:11px;color:var(--muted);">'+e.notes+'</div>':'')+'</div><div style="text-align:right;"><div style="font-family:\'Space Mono\';font-size:13px;font-weight:700;">'+e.weight+' '+(p.wunit||'kg')+'</div>'+(e.bodyfat?'<div style="font-size:11px;color:var(--muted);">'+e.bodyfat+'% BF</div>':'')+'</div></div>';}).join(''))+'</div><button onclick="FORGE.signOut()" style="width:100%;padding:13px;background:var(--card);border:1px solid var(--border);border-radius:13px;color:var(--muted);font-size:14px;font-weight:600;cursor:pointer;margin-bottom:8px;">Sign Out</button><button onclick="FORGE.resetData()" class="btn-danger">Reset All Data</button></div>';
  }

  var AVATARS = ['🦬','🦁','🐯','🐺','🦅','🦊','🐉','🦄','🐻','🦍','🦧','🐗','🦈','🦏','🦣','🔥','💀','👾','🤖','👑','⚡','🏆','🎯','🌪️','🦾'];

  function openAvatarPicker() {
    var existing = document.getElementById('av-picker');
    if (existing) { existing.remove(); return; }
    var modal = document.createElement('div');
    modal.id = 'av-picker';
    modal.className = 'modal-overlay';
    modal.onclick = function(e) { if (e.target === modal) modal.remove(); };
    modal.innerHTML =
      '<div class="modal-sheet" style="max-width:340px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;">' +
          '<div style="font-family:\'Bebas Neue\';font-size:22px;letter-spacing:2px;">CHOOSE AVATAR</div>' +
          '<button onclick="document.getElementById(\'av-picker\').remove()" style="background:none;border:none;color:var(--muted);font-size:24px;cursor:pointer;line-height:1;padding:0 4px;">×</button>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px;">' +
          AVATARS.map(function(a) {
            return '<button class="av-option" onclick="FORGE.setAvatar(\'' + a + '\')">' + a + '</button>';
          }).join('') +
        '</div>' +
      '</div>';
    document.body.appendChild(modal);
  }

  function setAvatar(emoji) {
    var user = getUser();
    if (!user.profile) user.profile = {};
    user.profile.avatar = emoji;
    saveUser(user);
    var picker = document.getElementById('av-picker');
    if (picker) picker.remove();
    renderProfile(user);
  }

  function useRevive() {
    var user=getUser();
    if((user.streakRevives||0)<=0){toast('No revives left','err');return;}
    user.streakRevives=(user.streakRevives||1)-1;
    var yest=new Date(Date.now()-86400000).toISOString().slice(0,10);
    var had=(user.workouts||[]).some(function(w){return w.date&&w.date.slice(0,10)===yest;});
    if(!had) user.workouts.push({id:'rev_'+Date.now(),date:new Date(Date.now()-86400000).toISOString(),name:'Streak Revive',exercises:[],totalVolume:0,isRevive:true});
    saveUser(user);
    toast('Streak revive used! 🔥 Streak saved.');
    renderProfile(user);
  }

  function resetData() {
    if(!confirm('Reset ALL data? Cannot be undone.')) return;
    localStorage.clear();
    toast('All data cleared.','err');
    setTimeout(function(){location.reload();},700);
  }

  /* ══════════ CALENDAR ══════════ */
  var calState = { year: new Date().getFullYear(), month: new Date().getMonth(), selectedDay: new Date().getDate() };

  var calTips = [
    '"Small daily improvements are the key to staggering long-term results. Keep showing up."',
    '"The only bad workout is the one that didn\'t happen."',
    '"Success is the sum of small efforts repeated day in and day out."',
    '"Your future self is created by what you do today, not tomorrow."',
    '"Discipline is choosing between what you want now and what you want most."'
  ];

  function renderCalendar(user) {
    var el = $('calendar-panel-inner');
    if (!el || !user) return;
    var year = calState.year, month = calState.month;
    var workoutMap = {};
    (user.workouts || []).filter(function(w){ return !w.isRevive; }).forEach(function(w) {
      var d = new Date(w.date);
      var key = d.getFullYear() + '-' + pad(d.getMonth()+1) + '-' + pad(d.getDate());
      if (!workoutMap[key]) workoutMap[key] = [];
      workoutMap[key].push(w);
    });
    var today = new Date(), todayStr = today.toISOString().slice(0,10);
    var selectedStr = year + '-' + pad(month+1) + '-' + pad(calState.selectedDay);
    var selectedWorkouts = workoutMap[selectedStr] || [];
    var monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    var dayNames = ['MO','TU','WE','TH','FR','SA','SU'];
    var firstDow = new Date(year, month, 1).getDay();
    var startOffset = firstDow === 0 ? 6 : firstDow - 1;
    var daysInMonth = new Date(year, month+1, 0).getDate();
    var cells = [];
    for (var e = 0; e < startOffset; e++) cells.push(null);
    for (var dd = 1; dd <= daysInMonth; dd++) cells.push(dd);
    var gridHtml = '<div class="cal-grid-head">' + dayNames.map(function(n){ return '<div class="cal-day-hd">'+n+'</div>'; }).join('') + '</div>';
    gridHtml += '<div class="cal-grid">' + cells.map(function(day) {
      if (!day) return '<div class="cal-cell cal-empty"></div>';
      var dstr = year + '-' + pad(month+1) + '-' + pad(day);
      var hasW = !!workoutMap[dstr];
      var isT = dstr === todayStr;
      var isSel = day === calState.selectedDay;
      var cls = 'cal-cell' + (hasW ? ' cal-has-workout' : '') + (isT ? ' cal-today' : '') + (isSel ? ' cal-selected' : '');
      var dot = hasW ? '<div class="cal-cell-dot"></div>' : '';
      return '<div class="'+cls+'" onclick="FORGE.calSelectDay('+day+')">'+day+dot+'</div>';
    }).join('') + '</div>';
    var selDayName = new Date(year, month, calState.selectedDay).toLocaleDateString('en-US', {weekday:'long'}).toUpperCase();
    var panelHtml = '<div class="cal-day-panel">' +
      '<div class="cal-day-panel-label">SELECTED DAY</div>' +
      '<div class="cal-day-date-box">' + calState.selectedDay + '</div>' +
      '<div class="cal-day-panel-name">' + selDayName + '</div>';
    if (selectedWorkouts.length) {
      selectedWorkouts.forEach(function(w) {
        var dur = w.duration ? Math.floor(w.duration / 60) : 0;
        var vol = w.totalVolume || 0;
        var volDisplay = vol >= 1000 ? (vol/1000).toFixed(1)+'K' : vol.toLocaleString();
        var stats = (dur > 0 ? dur + ' MIN · ' : '') + volDisplay + ' KG VOLUME';
        panelHtml +=
          '<div class="cal-session-card">' +
            '<div class="cal-session-header">' +
              '<span class="cal-session-badge">COMPLETED SESSION</span>' +
              '<span class="cal-session-fire">🔥</span>' +
            '</div>' +
            '<div class="cal-session-name">' + w.name.toUpperCase() + '</div>' +
            '<div class="cal-session-stats">' + stats + '</div>' +
          '</div>';
      });
      panelHtml += '<button class="cal-view-log-btn" onclick="WORKOUT.showDetail(\'' + selectedWorkouts[0].id + '\')">VIEW FULL LOG</button>';
    } else {
      panelHtml += '<div class="cal-no-session">' +
        '<div class="cal-no-session-icon">📅</div>' +
        '<div class="cal-no-session-text">NO SESSIONS<br>LOGGED FOR TODAY.</div>' +
      '</div>';
    }
    var tip = calTips[Math.floor(Math.random() * calTips.length)];
    panelHtml += '<div class="cal-tip-card"><div class="cal-tip-title">🔥 CONSISTENCY TIP</div><div class="cal-tip-text">'+tip+'</div></div>';
    panelHtml += '</div>';
    el.innerHTML =
      '<div class="cal-header">' +
        '<div><div class="cal-title">HISTORY</div><div class="cal-subtitle">Consistency is key to forging greatness.</div></div>' +
        '<div class="cal-month-nav">' +
          '<button onclick="FORGE.calChangeMonth(-1)" class="cal-nav-btn">‹</button>' +
          '<span class="cal-month-label">' + monthNames[month].toUpperCase() + ' ' + year + '</span>' +
          '<button onclick="FORGE.calChangeMonth(1)" class="cal-nav-btn">›</button>' +
        '</div>' +
      '</div>' +
      '<div class="cal-layout"><div class="cal-main">' + gridHtml + '</div>' + panelHtml + '</div>';
  }

  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  function calSelectDay(day) {
    calState.selectedDay = day;
    renderCalendar(getUser());
  }

  function calChangeMonth(delta) {
    calState.month += delta;
    if (calState.month < 0) { calState.month = 11; calState.year--; }
    if (calState.month > 11) { calState.month = 0; calState.year++; }
    calState.selectedDay = 1;
    renderCalendar(getUser());
  }

  /* ═══ PUBLIC ═══ */
  return {
    boot:boot, switchAuthTab:switchAuthTab, signIn:signIn, signUp:signUp, fillDemo:fillDemo, signOut:signOut,
    obNext:obNext, obBack:obBack, selectGoal:selectGoal, selectLevel:selectLevel, updateDays:updateDays,
    goTab:goTab, openCheckin:openCheckin, closeCheckin:closeCheckin, saveCheckin:saveCheckin,
    useRevive:useRevive, resetData:resetData, openAvatarPicker:openAvatarPicker, setAvatar:setAvatar,
    showRex:showRex, dismissRex:dismissRex,
    calSelectDay:calSelectDay, calChangeMonth:calChangeMonth,
    getUser:getUser, saveUser:saveUser, toast:toast, getWeekWorkouts:getWeekWorkouts, calcStreak:calcStreak,
    EX:EX, renderHome:renderHome
  };

})();

FORGE.boot();

/* ═══════════════════════════════════════════════════════
   PWA — Service Worker · Install · Offline
   ═══════════════════════════════════════════════════════ */
(function() {

  /* ── 1. Register Service Worker ── */
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
      navigator.serviceWorker.register('./sw.js').catch(function(err) {
        console.warn('SW registration failed:', err);
      });
    });
  }

  /* ── 2. Install Prompt (Android / Desktop Chrome) ── */
  var _deferredPrompt = null;

  window.addEventListener('beforeinstallprompt', function(e) {
    e.preventDefault();
    _deferredPrompt = e;
    var btn = document.getElementById('pwa-install-btn');
    if (btn) btn.style.display = 'flex';
  });

  window.addEventListener('appinstalled', function() {
    _deferredPrompt = null;
    var btn = document.getElementById('pwa-install-btn');
    if (btn) btn.style.display = 'none';
    if (navigator.vibrate) navigator.vibrate([60, 40, 60]);
    FORGE.toast('FORGE installed! 🔥 Find it on your home screen.', 'ok');
  });

  /* expose to FORGE namespace */
  FORGE.triggerInstall = function() {
    if (!_deferredPrompt) return;
    _deferredPrompt.prompt();
    _deferredPrompt.userChoice.then(function() { _deferredPrompt = null; });
  };

  /* ── 3. iOS Install Prompt ── */
  var isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
  var isStandalone = window.navigator.standalone === true;
  if (isIos && !isStandalone) {
    var shown = localStorage.getItem('forge_ios_prompt');
    if (!shown) {
      setTimeout(function() {
        var popup = document.getElementById('ios-install-popup');
        if (popup) {
          popup.style.display = 'block';
          localStorage.setItem('forge_ios_prompt', '1');
        }
      }, 6000);
    }
  }

  /* ── 4. Offline / Online Indicator ── */
  function setOfflineBadge(offline) {
    var badge = document.getElementById('offline-badge');
    if (!badge) return;
    badge.style.display = offline ? 'flex' : 'none';
  }

  setOfflineBadge(!navigator.onLine);
  window.addEventListener('online',  function() { setOfflineBadge(false); FORGE.toast('Back online ✓', 'ok'); });
  window.addEventListener('offline', function() { setOfflineBadge(true);  FORGE.toast('You\'re offline — app still works!', 'info'); });

  /* ── 5. Install button press animation ── */
  var installBtn = document.getElementById('pwa-install-btn');
  if (installBtn) {
    installBtn.addEventListener('mousedown', function() { this.style.transform = 'scale(0.97)'; });
    installBtn.addEventListener('mouseup',   function() { this.style.transform = ''; });
    installBtn.addEventListener('touchstart', function() { this.style.transform = 'scale(0.97)'; }, {passive:true});
    installBtn.addEventListener('touchend',   function() { this.style.transform = ''; }, {passive:true});
  }

})();