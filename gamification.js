/* ═══════════════════════════════════════════════════════
   FORGE gamification.js  —  XP · Levels · Achievements · Quests · Nemesis · Notifications
   ═══════════════════════════════════════════════════════ */

var GAMIFY = (function () {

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

  /* ═══════ LEVEL SYSTEM ═══════ */
  var LEVELS = [
    { name:'ROOKIE',   min:0,     color:'#9CA3AF', gradient:'linear-gradient(135deg,#6B7280,#9CA3AF)' },
    { name:'IRON',     min:500,   color:'#78716C', gradient:'linear-gradient(135deg,#57534E,#78716C)' },
    { name:'BRONZE',   min:1500,  color:'#D97706', gradient:'linear-gradient(135deg,#B45309,#FBBF24)' },
    { name:'SILVER',   min:3500,  color:'#94A3B8', gradient:'linear-gradient(135deg,#64748B,#CBD5E1)' },
    { name:'GOLD',     min:7000,  color:'#FBBF24', gradient:'linear-gradient(135deg,#D97706,#FDE68A)' },
    { name:'ELITE',    min:12000, color:'#A78BFA', gradient:'linear-gradient(135deg,#7C3AED,#C4B5FD)' },
    { name:'LEGEND',   min:20000, color:'#F87171', gradient:'linear-gradient(135deg,#DC2626,#FCA5A5)' }
  ];

  function getLevel(xp) {
    for (var i = LEVELS.length - 1; i >= 0; i--) {
      if (xp >= LEVELS[i].min) return LEVELS[i];
    }
    return LEVELS[0];
  }

  function getNextLevel(xp) {
    for (var i = 0; i < LEVELS.length; i++) {
      if (xp < LEVELS[i].min) return LEVELS[i];
    }
    return null;
  }

  function getLevelProgress(xp) {
    var cur = getLevel(xp);
    var next = getNextLevel(xp);
    if (!next) return 100;
    var span = next.min - cur.min;
    var done = xp - cur.min;
    return Math.min(100, Math.round((done / span) * 100));
  }

  /* ═══════ XP AWARDS ═══════ */
  var XP = {
    workout_complete: 100,
    pr_hit: 50,
    streak_day: 25,
    food_log: 10,
    body_log: 30,
    quest_complete: 75,
    first_workout: 200,
    streak_7: 150,
    streak_30: 500
  };

  function addXPSilent(user, amount) {
    if (!user.gamify) user.gamify = initGamify();
    var old = user.gamify.xp || 0;
    user.gamify.xp = old + amount;
    var oldLevel = getLevel(old);
    var newLevel = getLevel(user.gamify.xp);
    if (newLevel.name !== oldLevel.name) {
      pushNotification(user, '🏆 LEVEL UP! You are now ' + newLevel.name + '!', 'levelup');
      showLevelUpBanner(newLevel);
    }
    return user;
  }

  function awardXP(user, amount, reason) {
    user = addXPSilent(user, amount);
    pushNotification(user, '⚡ +' + amount + ' XP — ' + reason, 'xp');
    return user;
  }

  /* ═══════ ACHIEVEMENTS ═══════ */
  var BADGES = [
    // ─ Common ─
    { id:'first_blood',     name:'First Blood',        icon:'🩸', desc:'Complete your first workout',                rarity:'common'   },
    { id:'showing_up',      name:'Showing Up',          icon:'📅', desc:'Log 5 workouts total',                      rarity:'common'   },
    { id:'calorie_counter', name:'Calorie Counter',     icon:'🥗', desc:'Log food for the first time',               rarity:'common'   },
    { id:'weigh_in',        name:'On The Scale',        icon:'⚖️', desc:'Log your weight for the first time',        rarity:'common'   },
    { id:'note_taker',      name:'Note Taker',          icon:'📝', desc:'Add notes to a workout',                    rarity:'common'   },
    { id:'routine_maker',   name:'Routine Maker',       icon:'📋', desc:'Create your first routine',                 rarity:'common'   },
    { id:'early_bird',      name:'Early Bird',          icon:'🌅', desc:'Log a workout before 8am',                  rarity:'common'   },
    { id:'night_owl',       name:'Night Owl',           icon:'🦉', desc:'Log a workout after 9pm',                   rarity:'common'   },
    { id:'heavy_hands',     name:'Heavy Hands',         icon:'🏋️', desc:'Log over 5,000 kg in a single session',    rarity:'common'   },
    { id:'full_week',       name:'Full Week',           icon:'7️⃣', desc:'Train 7 days in a row',                    rarity:'common'   },
    { id:'multi_muscle',    name:'Jack of All Trades',  icon:'🎭', desc:'Hit 4+ muscle groups in one session',       rarity:'common'   },
    { id:'set_master',      name:'Set Master',          icon:'🔢', desc:'Log 20+ sets in one session',               rarity:'common'   },
    { id:'perfect_day',     name:'Perfect Day',         icon:'✅', desc:'Hit calories, workout, and body log same day', rarity:'common' },
    { id:'beast_mode',      name:'Beast Mode',          icon:'🦁', desc:'Complete a 90-min+ session',               rarity:'common'   },
    { id:'consistent',      name:'Consistent',          icon:'🔁', desc:'Log workouts 3 weeks in a row',             rarity:'common'   },
    { id:'triple_set',      name:'Triple Set',          icon:'3️⃣', desc:'Log a triple-set exercise',                rarity:'common'   },

    // ─ Rare ─
    { id:'streak_14',       name:'Two Weeks Strong',    icon:'🔥', desc:'14-day training streak',                   rarity:'rare'     },
    { id:'pr_machine',      name:'PR Machine',          icon:'📈', desc:'Set 5 PRs in a single session',            rarity:'rare'     },
    { id:'ton_day',         name:'Metric Ton',          icon:'🏗️', desc:'Lift 10,000 kg total in one day',          rarity:'rare'     },
    { id:'iron_diet',       name:'Iron Diet',           icon:'🥩', desc:'Log meals 7 days straight',                rarity:'rare'     },
    { id:'workout_10',      name:'Perfect Ten',         icon:'🔟', desc:'Complete 10 workouts',                     rarity:'rare'     },
    { id:'triple_pr',       name:'Triple PR',           icon:'🥉', desc:'Hit 3 PRs in one session',                 rarity:'rare'     },
    { id:'weekend_warrior', name:'Weekend Warrior',     icon:'⚔️', desc:'Train both Saturday and Sunday',           rarity:'rare'     },
    { id:'lunch_lifter',    name:'Lunch Lifter',        icon:'🕛', desc:'Train between 11am–1pm',                   rarity:'rare'     },
    { id:'big_five',        name:'Big Five',            icon:'5️⃣', desc:'Log all 5 core lifts in one session',     rarity:'rare'     },
    { id:'chest_day',       name:'Never Skip Chest',    icon:'💥', desc:'Log 4 chest exercises in one session',     rarity:'rare'     },
    { id:'leg_day',         name:'Never Skip Leg Day',  icon:'🦵', desc:'Log 4 leg exercises in one session',       rarity:'rare'     },
    { id:'calories_30',     name:'Clean Eater',         icon:'🥦', desc:'Log food 30 days total',                   rarity:'rare'     },
    { id:'drop_set_king',   name:'Drop Set King',       icon:'📉', desc:'Log 5 drop sets in one session',           rarity:'rare'     },
    { id:'max_volume',      name:'Volume King',         icon:'📦', desc:'Log 20,000 kg total volume ever',          rarity:'rare'     },
    { id:'bodycomp',        name:'Body Comp',           icon:'📏', desc:'Log waist + weight + body fat together',   rarity:'rare'     },
    { id:'plan_ahead',      name:'Plan Ahead',          icon:'🗓️', desc:'Create 3+ routines',                      rarity:'rare'     },

    // ─ Epic ─
    { id:'streak_30',       name:'Iron Will',           icon:'🛡️', desc:'30-day training streak',                  rarity:'epic'     },
    { id:'century',         name:'The Century',         icon:'💯', desc:'Complete 100 workouts',                   rarity:'epic'     },
    { id:'pr_50',           name:'PR Collector',        icon:'🏅', desc:'Set 50 total PRs across all exercises',   rarity:'epic'     },
    { id:'half_mil',        name:'Half Million',        icon:'⚡', desc:'Lift 500,000 kg total volume lifetime',   rarity:'epic'     },
    { id:'quest_50',        name:'Quest Seeker',        icon:'🗺️', desc:'Complete 50 daily quests',                rarity:'epic'     },
    { id:'nemesis_win',     name:'Beat The Ghost',      icon:'👻', desc:'Outperform your Nemesis for 7 days',      rarity:'epic'     },
    { id:'streak_60',       name:'Two Months',          icon:'📆', desc:'60-day training streak',                  rarity:'epic'     },
    { id:'all_muscles',     name:'Complete Physique',   icon:'🏛️', desc:'Hit every muscle group in one week',     rarity:'epic'     },
    { id:'million_kg',      name:'Million Pound Club',  icon:'🏗️', desc:'Lift 1,000,000 kg total volume lifetime', rarity:'epic'     },
    { id:'workout_50',      name:'Fifty Strong',        icon:'🎯', desc:'Complete 50 workouts',                    rarity:'epic'     },
    { id:'food_log_100',    name:'Food Guru',           icon:'🍱', desc:'Log 100 meals',                           rarity:'epic'     },
    { id:'body_log_30',     name:'Body Tracker',        icon:'📊', desc:'Log body stats 30 times',                 rarity:'epic'     },
    { id:'squat_king',      name:'Squat King',          icon:'👑', desc:'Squat 100kg+ for 5 reps',                 rarity:'epic'     },
    { id:'bench_king',      name:'Bench King',          icon:'🔱', desc:'Bench 100kg+ for 5 reps',                 rarity:'epic'     },
    { id:'deadlift_king',   name:'Deadlift King',       icon:'💎', desc:'Deadlift 150kg+ for 1 rep',               rarity:'epic'     },
    { id:'no_rest',         name:'No Days Off',         icon:'🚫', desc:'Train 5 days in the same week',           rarity:'epic'     },

    // ─ Legendary ─
    { id:'streak_100',      name:'Centurion',           icon:'🏆', desc:'100-day training streak',                 rarity:'legendary'},
    { id:'workout_365',     name:'Full Year',           icon:'🌍', desc:'Complete 365 workouts',                   rarity:'legendary'},
    { id:'million_vol',     name:'The Immortal',        icon:'♾️', desc:'10,000,000 kg total volume',              rarity:'legendary'},
    { id:'pr_legendary',    name:'GOAT Status',         icon:'🐐', desc:'Set 200 total PRs',                      rarity:'legendary'},
    { id:'all_quests',      name:'Quest Master',        icon:'⚔️', desc:'Complete 200 daily quests',              rarity:'legendary'},
    { id:'nemesis_100',     name:'Ghost Slayer',        icon:'👑', desc:'Beat Nemesis 100 total days',             rarity:'legendary'},
    { id:'forge_elite',     name:'FORGE Elite',         icon:'🔥', desc:'Reach ELITE level',                      rarity:'legendary'},
    { id:'forge_legend',    name:'FORGE Legend',        icon:'⚡', desc:'Reach LEGEND level',                     rarity:'legendary'},
    { id:'streak_365',      name:'The Unstoppable',     icon:'🌟', desc:'365-day training streak',                 rarity:'legendary'},
    { id:'perfect_year',    name:'Perfect Year',        icon:'🎖️', desc:'Log food + workout every day for 30 days',rarity:'legendary'},
    { id:'early_legend',    name:'5am Club',            icon:'🌄', desc:'Train before 5am, 10 times',              rarity:'legendary'},
    { id:'tri_king',        name:'Triple Crown',        icon:'🏅', desc:'Hit PR on squat, bench, and deadlift same session', rarity:'legendary' }
  ];

  function checkAchievements(user, context) {
    if (!user.gamify) user.gamify = initGamify();
    var unlocked = user.gamify.badges || [];
    var earned = [];
    var wk = (user.workouts || []).filter(function(w){ return !w.isRevive; });
    var fl = user.foodLog || [];
    var bl = user.bodyLog || [];
    var streak = context.streak || 0;
    var entry = context.entry || null;
    var prs = context.prs || 0;

    function give(id) {
      if (unlocked.indexOf(id) < 0) { unlocked.push(id); earned.push(id); }
    }

    // Common
    if (wk.length >= 1) give('first_blood');
    if (wk.length >= 5) give('showing_up');
    if (fl.length >= 1) give('calorie_counter');
    if (bl.length >= 1) give('weigh_in');
    if (wk.length >= 10) give('workout_10');
    if ((user.routines||[]).length >= 1) give('routine_maker');
    if (streak >= 7) give('full_week');

    if (entry) {
      var sets = entry.exercises.reduce(function(s,e){return s+(e.sets&&e.sets.length||0);},0);
      var muscles = new Set(entry.exercises.map(function(e){return e.muscle;})).size;
      var dur = (entry.duration||0)/60;
      var hr = new Date(entry.date).getHours();
      if (entry.notes && entry.notes.trim()) give('note_taker');
      if (hr < 8) give('early_bird');
      if (hr >= 21) give('night_owl');
      if (hr >= 11 && hr < 13) give('lunch_lifter');
      if (hr < 5) {
        var earlyCount = (user.gamify.earlyCount||0) + 1;
        user.gamify.earlyCount = earlyCount;
        if (earlyCount >= 10) give('early_legend');
      }
      if (entry.totalVolume >= 5000) give('heavy_hands');
      if (entry.totalVolume >= 10000) give('ton_day');
      if (muscles >= 4) give('multi_muscle');
      if (sets >= 20) give('set_master');
      if (dur >= 90) give('beast_mode');
      if (prs >= 3) give('triple_pr');
      if (prs >= 5) give('pr_machine');

      var chestEx = entry.exercises.filter(function(e){return e.muscle==='Chest';}).length;
      var legEx = entry.exercises.filter(function(e){return e.muscle==='Legs';}).length;
      if (chestEx >= 4) give('chest_day');
      if (legEx >= 4) give('leg_day');

      var dropsets = entry.exercises.reduce(function(s,e){
        return s + (e.sets||[]).filter(function(s2){return s2.type==='dropset';}).length;
      },0);
      if (dropsets >= 5) give('drop_set_king');

      var bigFive = ['bp','sq','dl','ohp','bbr'];
      var hasBig = bigFive.filter(function(id){return entry.exercises.some(function(e){return e.id===id;});});
      if (hasBig.length >= 5) give('big_five');

      // Squat/Bench/Deadlift kings
      entry.exercises.forEach(function(ex) {
        (ex.sets||[]).forEach(function(s) {
          if (ex.id==='sq' && parseFloat(s.weight)>=100 && parseInt(s.reps)>=5) give('squat_king');
          if (ex.id==='bp' && parseFloat(s.weight)>=100 && parseInt(s.reps)>=5) give('bench_king');
          if (ex.id==='dl' && parseFloat(s.weight)>=150) give('deadlift_king');
        });
      });
    }

    // Streaks
    if (streak >= 14) give('streak_14');
    if (streak >= 30) give('streak_30');
    if (streak >= 60) give('streak_60');
    if (streak >= 100) give('streak_100');
    if (streak >= 365) give('streak_365');

    // Workout counts
    if (wk.length >= 50) give('workout_50');
    if (wk.length >= 100) give('century');
    if (wk.length >= 365) give('workout_365');

    // Volume totals
    var totalVol = wk.reduce(function(s,w){return s+(w.totalVolume||0);},0);
    if (totalVol >= 20000) give('max_volume');
    if (totalVol >= 500000) give('half_mil');
    if (totalVol >= 1000000) give('million_kg');
    if (totalVol >= 10000000) give('million_vol');

    // Food logs
    if (fl.length >= 30) give('calories_30');
    if (fl.length >= 100) give('food_log_100');

    // Body logs
    if (bl.length >= 30) give('body_log_30');
    var hasBf = bl.some(function(b){ return b.bodyfat && b.waist; });
    if (hasBf) give('bodycomp');

    // Routines
    if ((user.routines||[]).length >= 3) give('plan_ahead');

    // PR totals
    var totalPRs = user.gamify.totalPRs || 0;
    if (totalPRs >= 50) give('pr_50');
    if (totalPRs >= 200) give('pr_legendary');

    // Quest totals
    var totalQuests = user.gamify.totalQuestsCompleted || 0;
    if (totalQuests >= 50) give('quest_50');
    if (totalQuests >= 200) give('all_quests');

    // Level-based
    var level = getLevel(user.gamify.xp||0);
    if (level.name === 'ELITE' || ['LEGEND'].indexOf(level.name) >= 0) give('forge_elite');
    if (level.name === 'LEGEND') give('forge_legend');

    // Week check (no days off = 5 sessions this week)
    var now = new Date();
    var dow = now.getDay()===0?6:now.getDay()-1;
    var ws = new Date(now); ws.setDate(now.getDate()-dow); ws.setHours(0,0,0,0);
    var weekSes = wk.filter(function(w){return new Date(w.date)>=ws;}).length;
    if (weekSes >= 5) give('no_rest');

    user.gamify.badges = unlocked;

    // Award XP and notify for new badges
    earned.forEach(function(id) {
      var badge = BADGES.find(function(b){return b.id===id;});
      if (badge) {
        var xpAmount = badge.rarity==='legendary'?500:badge.rarity==='epic'?250:badge.rarity==='rare'?100:50;
        user = addXPSilent(user, xpAmount);
        pushNotification(user, badge.icon + ' Badge Unlocked: ' + badge.name + ' (+' + xpAmount + ' XP)', 'badge');
        showBadgeToast(badge);
      }
    });
    return user;
  }

  /* ═══════ DAILY QUESTS ═══════ */
  var QUEST_POOL = [
    { id:'q_3meals',    text:'Log 3 meals today',         type:'food',    target:3,   xp:75  },
    { id:'q_5meals',    text:'Log 5 meals today',         type:'food',    target:5,   xp:100 },
    { id:'q_2000cal',   text:'Hit 2,000+ calories today', type:'cals',    target:2000,xp:80  },
    { id:'q_workout',   text:'Complete any workout',       type:'workout', target:1,   xp:100 },
    { id:'q_15sets',    text:'Log 15+ sets in a session',  type:'sets',    target:15,  xp:90  },
    { id:'q_20sets',    text:'Log 20+ sets in a session',  type:'sets',    target:20,  xp:120 },
    { id:'q_pr',        text:'Set a new PR',               type:'pr',      target:1,   xp:100 },
    { id:'q_5000vol',   text:'5,000 kg volume in session', type:'volume',  target:5000,xp:110 },
    { id:'q_bodylog',   text:'Log your weight today',      type:'bodylog', target:1,   xp:60  },
    { id:'q_3muscles',  text:'Hit 3+ muscle groups',       type:'muscles', target:3,   xp:80  },
    { id:'q_chest',     text:'Do a chest exercise',        type:'muscle_hit', muscle:'Chest',     target:1, xp:50 },
    { id:'q_legs',      text:'Do a leg exercise',          type:'muscle_hit', muscle:'Legs',      target:1, xp:50 },
    { id:'q_back',      text:'Do a back exercise',         type:'muscle_hit', muscle:'Back',      target:1, xp:50 },
    { id:'q_shoulders', text:'Do a shoulders exercise',    type:'muscle_hit', muscle:'Shoulders', target:1, xp:50 },
    { id:'q_arms',      text:'Do an arms exercise',        type:'muscle_hit', muscle:'Arms',      target:1, xp:50 },
    { id:'q_core',      text:'Do a core exercise',         type:'muscle_hit', muscle:'Core',      target:1, xp:50 },
    { id:'q_cardio',    text:'Log 45+ min session',        type:'duration',target:45,  xp:90  },
    { id:'q_notes',     text:'Add notes to your workout',  type:'notes',   target:1,   xp:40  },
    { id:'q_10protein', text:'Log a high-protein meal',    type:'protein', target:30,  xp:70  },
  ];

  function getTodayKey() { return new Date().toISOString().slice(0,10); }

  function generateDailyQuests(user) {
    if (!user.gamify) user.gamify = initGamify();
    var today = getTodayKey();
    if (user.gamify.questDate === today && user.gamify.quests && user.gamify.quests.length === 3) {
      return user;
    }
    var shuffled = QUEST_POOL.slice().sort(function(){ return Math.random()-0.5; });
    user.gamify.questDate = today;
    user.gamify.quests = shuffled.slice(0,3).map(function(q){
      return { id:q.id, text:q.text, xp:q.xp, target:q.target, progress:0, done:false };
    });
    return user;
  }

  function updateQuestProgress(user, type, value, context) {
    if (!user.gamify || !user.gamify.quests) return user;
    var today = getTodayKey();
    if (user.gamify.questDate !== today) return user;

    user.gamify.quests.forEach(function(q) {
      if (q.done) return;
      var pool = QUEST_POOL.find(function(p){return p.id===q.id;});
      if (!pool) return;
      var matched = false;

      if (pool.type === type && pool.type !== 'muscle_hit') matched = true;
      if (pool.type === 'muscle_hit' && type === 'muscle_hit' && pool.muscle === (context&&context.muscle)) matched = true;

      if (matched) {
        q.progress = Math.min(q.target, q.progress + (value||1));
        if (q.progress >= q.target && !q.done) {
          q.done = true;
          user.gamify.totalQuestsCompleted = (user.gamify.totalQuestsCompleted||0) + 1;
          user = addXPSilent(user, q.xp);
          pushNotification(user, '✅ Quest Done: ' + q.text + ' (+' + q.xp + ' XP)', 'quest');
        }
      }
    });
    return user;
  }

  /* ═══════ NEMESIS SYSTEM ═══════ */
  function buildNemesis(user) {
    var wk = (user.workouts||[]).filter(function(w){return !w.isRevive;});
    var now = Date.now();
    var day28 = now - 28*86400000;
    var day56 = now - 56*86400000;
    var ghost = wk.filter(function(w){ var t=new Date(w.date).getTime(); return t>=day56&&t<=day28; });
    if (!ghost.length) return null;

    var totalVol = ghost.reduce(function(s,w){return s+(w.totalVolume||0);},0);
    var avgVol = Math.round(totalVol / ghost.length);
    var avgSets = Math.round(ghost.reduce(function(s,w){
      return s + (w.exercises||[]).reduce(function(ss,e){return ss+(e.sets&&e.sets.length||0);},0);
    },0) / ghost.length);
    var prs = ghost.reduce(function(s,w){return s+(w.prs||0);},0);

    return {
      sessions: ghost.length,
      avgVolume: avgVol,
      avgSets: avgSets,
      totalPRs: prs,
      period: '1 month ago'
    };
  }

  function getNemesisComparison(user) {
    var nemesis = buildNemesis(user);
    if (!nemesis) return null;
    var now = Date.now();
    var day28 = now - 28*86400000;
    var recent = (user.workouts||[]).filter(function(w){ return !w.isRevive && new Date(w.date).getTime()>=day28; });
    if (!recent.length) return { nemesis: nemesis, you: null };

    var totalVol = recent.reduce(function(s,w){return s+(w.totalVolume||0);},0);
    var you = {
      sessions: recent.length,
      avgVolume: Math.round(totalVol / recent.length),
      avgSets: Math.round(recent.reduce(function(s,w){
        return s + (w.exercises||[]).reduce(function(ss,e){return ss+(e.sets&&e.sets.length||0);},0);
      },0) / recent.length),
      totalPRs: recent.reduce(function(s,w){return s+(w.prs||0);},0)
    };
    return { nemesis: nemesis, you: you };
  }

  /* ═══════ NOTIFICATIONS ═══════ */
  function pushNotification(user, msg, type) {
    if (!user.gamify) user.gamify = initGamify();
    if (!user.gamify.notifications) user.gamify.notifications = [];
    user.gamify.notifications.unshift({ id: Date.now() + Math.random(), msg: msg, type: type || 'info', read: false, time: new Date().toISOString() });
    if (user.gamify.notifications.length > 50) user.gamify.notifications = user.gamify.notifications.slice(0,50);
    updateBadge(user);
  }

  function updateBadge(user) {
    var badge = $('notif-badge');
    if (!badge) return;
    var count = ((user.gamify&&user.gamify.notifications)||[]).filter(function(n){return !n.read;}).length;
    badge.textContent = count > 9 ? '9+' : (count || '');
    badge.style.display = count ? 'flex' : 'none';
  }

  function openNotifications() {
    var user = getUser(); if (!user) return;
    if (!user.gamify) user.gamify = initGamify();
    var notifs = user.gamify.notifications || [];
    notifs.forEach(function(n){ n.read = true; });
    user.gamify.notifications = notifs;
    saveUser(user);
    updateBadge(user);
    renderNotifPanel(notifs);
    var panel = $('notif-panel');
    if (panel) panel.classList.remove('notif-closed');
  }

  function closeNotifications() {
    var panel = $('notif-panel');
    if (panel) panel.classList.add('notif-closed');
  }

  function renderNotifPanel(notifs) {
    var list = $('notif-list');
    if (!list) return;
    if (!notifs.length) {
      list.innerHTML = '<div class="notif-empty">No notifications yet.<br>Complete workouts and quests to earn rewards!</div>';
      return;
    }
    var typeIcon = { xp:'⚡', badge:'🏅', levelup:'🏆', quest:'✅', info:'🔔' };
    list.innerHTML = notifs.map(function(n){
      var t = new Date(n.time);
      var ago = Math.floor((Date.now()-t)/60000);
      var timeStr = ago < 1 ? 'Just now' : ago < 60 ? ago+'m ago' : Math.floor(ago/60)+'h ago';
      return '<div class="notif-item notif-'+n.type+'">' +
        '<div class="notif-icon">'+(typeIcon[n.type]||'🔔')+'</div>' +
        '<div class="notif-body"><div class="notif-msg">'+n.msg+'</div><div class="notif-time">'+timeStr+'</div></div>' +
      '</div>';
    }).join('');
  }

  /* ═══════ UI BANNERS / TOASTS ═══════ */
  function showBadgeToast(badge) {
    var rarityColor = { common:'#9CA3AF', rare:'#60A5FA', epic:'#A78BFA', legendary:'#FBBF24' };
    var color = rarityColor[badge.rarity] || '#fff';
    var el = document.createElement('div');
    el.className = 'badge-toast';
    el.style.borderColor = color;
    el.innerHTML = '<div class="bt-icon">'+badge.icon+'</div><div class="bt-body"><div class="bt-name" style="color:'+color+'">'+badge.name+'</div><div class="bt-desc">'+badge.rarity.toUpperCase()+'</div></div>';
    document.body.appendChild(el);
    setTimeout(function(){ el.classList.add('show'); },50);
    setTimeout(function(){ el.classList.remove('show'); setTimeout(function(){ if(el.parentNode)el.parentNode.removeChild(el); },400); }, 3000);
  }

  function showLevelUpBanner(level) {
    var el = document.createElement('div');
    el.className = 'levelup-banner';
    el.innerHTML = '<div class="lu-title">LEVEL UP!</div><div class="lu-level" style="background:'+level.gradient+'">'+level.name+'</div><div class="lu-sub">You\'re now a FORGE '+level.name+'</div>';
    document.body.appendChild(el);
    setTimeout(function(){ el.classList.add('show'); },50);
    setTimeout(function(){ el.classList.remove('show'); setTimeout(function(){ if(el.parentNode)el.parentNode.removeChild(el); },600); }, 3500);
  }

  /* ═══════ INIT ═══════ */
  function initGamify() {
    return { xp:0, badges:[], notifications:[], quests:[], questDate:'', totalPRs:0, totalQuestsCompleted:0, nemesisDaysBeaten:0, earlyCount:0 };
  }

  /* ═══════ HOOKS ═══════ */
  function onWorkoutComplete(user, entry, prs) {
    if (!user) return;
    if (!user.gamify) user.gamify = initGamify();
    entry.prs = prs;
    user.gamify.totalPRs = (user.gamify.totalPRs||0) + prs;

    var streak = user.streak || 0;
    var wk = (user.workouts||[]).filter(function(w){return !w.isRevive;});

    user = awardXP(user, XP.workout_complete, 'Workout complete');
    if (prs > 0) user = awardXP(user, prs * XP.pr_hit, prs + ' new PR' + (prs>1?'s':''));
    if (streak > 0) user = awardXP(user, XP.streak_day, 'Streak day ' + streak);
    if (streak === 7) user = awardXP(user, XP.streak_7, '7-day streak bonus');
    if (streak === 30) user = awardXP(user, XP.streak_30, '30-day streak bonus');
    if (wk.length === 1) user = awardXP(user, XP.first_workout, 'First workout ever!');

    user = checkAchievements(user, { streak:streak, entry:entry, prs:prs });

    // Update quest progress
    var sets = entry.exercises.reduce(function(s,e){return s+(e.sets&&e.sets.length||0);},0);
    user = updateQuestProgress(user, 'workout', 1);
    user = updateQuestProgress(user, 'sets', sets);
    user = updateQuestProgress(user, 'volume', entry.totalVolume);
    if (prs > 0) user = updateQuestProgress(user, 'pr', prs);
    if (entry.duration) user = updateQuestProgress(user, 'duration', Math.floor(entry.duration/60));
    if (entry.notes && entry.notes.trim()) user = updateQuestProgress(user, 'notes', 1);
    entry.exercises.forEach(function(ex) {
      user = updateQuestProgress(user, 'muscle_hit', 1, {muscle:ex.muscle});
    });
    var muscles = new Set(entry.exercises.map(function(e){return e.muscle;})).size;
    user = updateQuestProgress(user, 'muscles', muscles);

    saveUser(user);
    updateBadge(user);
    renderNotifPanel(user.gamify.notifications || []);
    renderGamifySection(user);
  }

  function onFoodLog(user) {
    if (!user) return;
    if (!user.gamify) user.gamify = initGamify();
    user = awardXP(user, XP.food_log, 'Food logged');
    var fl = user.foodLog || [];
    var todayKey = getTodayKey();
    var todayCals = fl.filter(function(f){return f.date&&f.date.slice(0,10)===todayKey;}).reduce(function(s,f){return s+(f.calories||0);},0);
    user = updateQuestProgress(user, 'food', 1);
    user = updateQuestProgress(user, 'cals', todayCals);
    var highProtein = fl.filter(function(f){return f.date&&f.date.slice(0,10)===todayKey&&(f.protein||0)>=30;}).length;
    if (highProtein > 0) user = updateQuestProgress(user, 'protein', highProtein);
    user = checkAchievements(user, {});
    saveUser(user);
    updateBadge(user);
    renderNotifPanel(user.gamify.notifications || []);
  }

  function onBodyLog(user) {
    if (!user) return;
    if (!user.gamify) user.gamify = initGamify();
    user = awardXP(user, XP.body_log, 'Body check-in');
    user = updateQuestProgress(user, 'bodylog', 1);
    user = checkAchievements(user, {});
    saveUser(user);
    updateBadge(user);
    renderNotifPanel(user.gamify.notifications || []);
  }

  function onDiscard(user) {
    if (!user) return;
  }

  /* ═══════ RENDER GAMIFY SECTION ═══════ */
  function renderGamifySection(user) {
    var el = $('gamify-section');
    if (!el) return;
    if (!user) user = getUser();
    if (!user) return;
    if (!user.gamify) { user.gamify = initGamify(); saveUser(user); }

    user = generateDailyQuests(user);
    saveUser(user);

    var xp = user.gamify.xp || 0;
    var level = getLevel(xp);
    var next = getNextLevel(xp);
    var pct = getLevelProgress(xp);
    var badges = user.gamify.badges || [];
    var quests = user.gamify.quests || [];
    var nemData = getNemesisComparison(user);

    /* ── XP + Level Card ── */
    var xpHtml =
      '<div class="card mb-2 gamify-xp-card">' +
        '<div class="gxp-top">' +
          '<div class="gxp-left">' +
            '<div class="gxp-badge" style="background:'+level.gradient+'">' + level.name + '</div>' +
            '<div class="gxp-val">' + xp.toLocaleString() + ' <span class="gxp-unit">XP</span></div>' +
          '</div>' +
          '<div class="gxp-right">' +
            (next ? '<div class="gxp-next-label">Next: '+next.name+'</div><div class="gxp-next-need">'+(next.min-xp).toLocaleString()+' XP away</div>' : '<div class="gxp-next-label">MAX LEVEL</div>') +
          '</div>' +
        '</div>' +
        '<div class="gxp-bar-wrap">' +
          '<div class="gxp-bar-track"><div class="gxp-bar-fill" style="width:'+pct+'%;background:'+level.gradient+'"></div></div>' +
          '<div class="gxp-pct">'+pct+'%</div>' +
        '</div>' +
      '</div>';

    /* ── Daily Quests ── */
    var questHtml =
      '<div class="card mb-2">' +
        '<div class="card-row-header"><span class="card-label">DAILY QUESTS</span><span class="accent-sm">Resets midnight</span></div>' +
        quests.map(function(q) {
          var prog = Math.min(q.target, q.progress||0);
          var pctQ = q.target > 0 ? Math.round(prog/q.target*100) : 0;
          var pool = QUEST_POOL.find(function(p){return p.id===q.id;});
          return '<div class="quest-item' + (q.done?' quest-done':'') + '">' +
            '<div class="quest-check">' + (q.done ? '✅' : '⬜') + '</div>' +
            '<div class="quest-body">' +
              '<div class="quest-text">' + q.text + '</div>' +
              (!q.done && q.target > 1 ?
                '<div class="quest-prog-wrap"><div class="quest-prog-track"><div class="quest-prog-fill" style="width:'+pctQ+'%"></div></div><span class="quest-prog-val">'+prog+'/'+q.target+'</span></div>' : '') +
            '</div>' +
            '<div class="quest-xp">+'+q.xp+'<span class="quest-xp-unit">XP</span></div>' +
          '</div>';
        }).join('') +
      '</div>';

    /* ── Achievements ── */
    var earned = BADGES.filter(function(b){ return badges.indexOf(b.id) >= 0; });
    var rarityOrder = ['legendary','epic','rare','common'];
    earned.sort(function(a,b){ return rarityOrder.indexOf(a.rarity)-rarityOrder.indexOf(b.rarity); });
    var badgeHtml =
      '<div class="card mb-2">' +
        '<div class="card-row-header"><span class="card-label">ACHIEVEMENTS</span><span class="accent-sm">'+earned.length+'/'+BADGES.length+'</span></div>' +
        (earned.length === 0 ?
          '<div style="text-align:center;color:var(--muted);font-size:13px;padding:16px 0;">Complete workouts to earn badges!</div>' :
          '<div class="badges-grid">' +
            earned.slice(0,12).map(function(b){
              var rc = {common:'#9CA3AF',rare:'#60A5FA',epic:'#A78BFA',legendary:'#FBBF24'};
              return '<div class="badge-chip" style="border-color:'+rc[b.rarity]+'" title="'+b.name+': '+b.desc+'">' +
                '<div class="badge-chip-icon">'+b.icon+'</div>' +
                '<div class="badge-chip-name">'+b.name+'</div>' +
              '</div>';
            }).join('') +
          '</div>' +
          (earned.length > 12 ? '<button class="btn-ghost w-full" style="margin-top:10px;font-size:11px;" onclick="GAMIFY.openBadgeModal()">VIEW ALL '+earned.length+' BADGES →</button>' : '')
        ) +
      '</div>';

    /* ── Nemesis Card ── */
    var nemHtml = '';
    if (nemData) {
      var you = nemData.you, nem = nemData.nemesis;
      var youWin = you && you.avgVolume > nem.avgVolume;
      nemHtml =
        '<div class="card mb-2 nemesis-card">' +
          '<div class="card-row-header"><span class="card-label">👻 NEMESIS</span><span class="accent-sm">vs 1 month ago</span></div>' +
          '<div class="nem-sub">Rex created a shadow version of you from a month ago. Beat it.</div>' +
          '<div class="nem-compare">' +
            '<div class="nem-side you-side' + (youWin?' win-side':'') + '">' +
              '<div class="nem-label">YOU (NOW)</div>' +
              '<div class="nem-stat">'+(you?you.sessions+'<span class="nem-unit">sessions</span>':'0<span class="nem-unit">sessions</span>')+'</div>' +
              '<div class="nem-vol">'+(you?(you.avgVolume/1000).toFixed(1)+'k':'0')+'<span class="nem-unit"> avg kg</span></div>' +
            '</div>' +
            '<div class="nem-vs">VS</div>' +
            '<div class="nem-side ghost-side' + (!youWin?' win-side':'') + '">' +
              '<div class="nem-label">👻 GHOST</div>' +
              '<div class="nem-stat">'+nem.sessions+'<span class="nem-unit">sessions</span></div>' +
              '<div class="nem-vol">'+(nem.avgVolume/1000).toFixed(1)+'k<span class="nem-unit"> avg kg</span></div>' +
            '</div>' +
          '</div>' +
          '<div class="nem-verdict">'+(youWin?'💪 You\'re BEATING your ghost! Keep pushing.':'👻 Your ghost is ahead. Time to catch up.')+'</div>' +
        '</div>';
    }

    el.innerHTML = xpHtml + questHtml + badgeHtml + nemHtml;
  }

  /* ═══════ BADGE MODAL ═══════ */
  function openBadgeModal() {
    var user = getUser(); if (!user) return;
    var earned = user.gamify ? user.gamify.badges||[] : [];
    var rarityOrder = ['legendary','epic','rare','common'];
    var rc = {common:'#9CA3AF',rare:'#60A5FA',epic:'#A78BFA',legendary:'#FBBF24'};

    var html = '<div id="badge-modal" class="modal-overlay" onclick="if(event.target===this)GAMIFY.closeBadgeModal()">' +
      '<div class="modal-sheet" style="max-height:80vh;overflow-y:auto;">' +
        '<div class="modal-head"><div class="modal-title">ALL ACHIEVEMENTS ('+earned.length+'/'+BADGES.length+')</div>' +
        '<button class="modal-close" onclick="GAMIFY.closeBadgeModal()">✕</button></div>' +
        rarityOrder.map(function(rarity) {
          var tier = BADGES.filter(function(b){ return b.rarity===rarity; });
          return '<div class="badge-tier-section">' +
            '<div class="badge-tier-label" style="color:'+rc[rarity]+'">'+rarity.toUpperCase()+'</div>' +
            '<div class="badges-grid-full">' +
              tier.map(function(b) {
                var isEarned = earned.indexOf(b.id) >= 0;
                return '<div class="badge-full-chip' + (isEarned?'':' badge-locked') + '" style="border-color:'+(isEarned?rc[b.rarity]:'rgba(255,255,255,.1)')+'">' +
                  '<div class="badge-full-icon" style="filter:'+(isEarned?'none':'grayscale(1) opacity(.3)')+'">'+b.icon+'</div>' +
                  '<div class="badge-full-name" style="color:'+(isEarned?rc[b.rarity]:'var(--muted)')+'">'+b.name+'</div>' +
                  '<div class="badge-full-desc">'+b.desc+'</div>' +
                '</div>';
              }).join('') +
            '</div>' +
          '</div>';
        }).join('') +
      '</div></div>';

    var existing = $('badge-modal');
    if (existing) existing.parentNode.removeChild(existing);
    document.body.insertAdjacentHTML('beforeend', html);
    $('badge-modal').classList.add('active');
  }

  function closeBadgeModal() {
    var m = $('badge-modal');
    if (m) m.parentNode.removeChild(m);
  }

  /* ═══════ PUBLIC API ═══════ */
  return {
    onWorkoutComplete: onWorkoutComplete,
    onFoodLog: onFoodLog,
    onBodyLog: onBodyLog,
    onDiscard: onDiscard,
    renderGamifySection: renderGamifySection,
    openNotifications: openNotifications,
    closeNotifications: closeNotifications,
    openBadgeModal: openBadgeModal,
    closeBadgeModal: closeBadgeModal,
    updateBadge: updateBadge,
    getLevel: getLevel,
    getLevelProgress: getLevelProgress,
    generateDailyQuests: generateDailyQuests
  };

})();
