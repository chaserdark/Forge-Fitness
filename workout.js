/* ═══════════════════════════════════════════════════════
   FORGE workout.js  —  Fixed: Working panel + GIF demos
   ═══════════════════════════════════════════════════════ */

var WORKOUT = (function () {
  function $(id){return document.getElementById(id);}

  /* ══════════════════════════════════════════════════
     EXERCISE DEMOS — SVG + GIF system
  ══════════════════════════════════════════════════ */

  var LN  = 'stroke="rgba(255,255,255,.7)" stroke-width="3" stroke-linecap="round" fill="none"';
  var BAR = 'stroke="#9CA3AF" stroke-width="5" stroke-linecap="round" fill="none"';

  function makeSVG(inner) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140" width="120" height="140" style="display:block;margin:auto;">' + inner + '</svg>';
  }
  function head(x, y, r, anim) {
    var s = anim ? ' style="animation:' + anim + '"' : '';
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" stroke="rgba(255,255,255,.8)" stroke-width="2.5" fill="none"' + s + '/>';
  }


  function demoInclinePress() {
    return makeSVG(
      '<rect x="8" y="100" width="90" height="7" rx="3" fill="#444" transform="rotate(-22 8 100)"/>' +
      '<line x1="90" y1="105" x2="90" y2="125" stroke="#444" stroke-width="5" fill="none"/>' +
      '<line x1="20" y1="120" x2="20" y2="130" stroke="#444" stroke-width="5" fill="none"/>' +
      '<g style="animation:barFloat 1.6s ease-in-out infinite">' +
        '<line x1="15" y1="45" x2="105" y2="45" ' + BAR + '/>' +
        '<circle cx="15" cy="45" r="8" stroke="#888" stroke-width="2.5" fill="none"/>' +
        '<circle cx="105" cy="45" r="8" stroke="#888" stroke-width="2.5" fill="none"/>' +
      '</g>' +
      head(75, 72, 9) +
      '<line x1="75" y1="81" x2="30" y2="100" ' + LN + '/>' +
      '<g style="animation:barFloat 1.6s ease-in-out infinite;transform-origin:50px 88px;">' +
        '<line x1="50" y1="88" x2="30" y2="47" ' + LN + '/>' +
        '<line x1="65" y1="84" x2="72" y2="47" ' + LN + '/>' +
      '</g>' +
      '<line x1="30" y1="100" x2="15" y2="118" ' + LN + '/>' +
      '<line x1="15" y1="118" x2="12" y2="128" ' + LN + '/>'
    );
  }

  function demoDBPress() {
    return makeSVG(
      '<g style="animation:barFloat 1.6s ease-in-out infinite">' +
        '<circle cx="20" cy="62" r="8" stroke="#888" stroke-width="2.5" fill="none"/>' +
        '<line x1="20" y1="62" x2="40" y2="62" ' + BAR + '/>' +
        '<circle cx="80" cy="62" r="8" stroke="#888" stroke-width="2.5" fill="none"/>' +
        '<line x1="80" y1="62" x2="100" y2="62" ' + BAR + '/>' +
        '<circle cx="100" cy="62" r="8" stroke="#888" stroke-width="2.5" fill="none"/>' +
      '</g>' +
      head(60, 78, 9) +
      '<line x1="60" y1="87" x2="20" y2="90" ' + LN + '/>' +
      '<g style="animation:barFloat 1.6s ease-in-out infinite;transform-origin:40px 88px;">' +
        '<line x1="40" y1="88" x2="22" y2="64" ' + LN + '/>' +
        '<line x1="58" y1="88" x2="78" y2="64" ' + LN + '/>' +
      '</g>' +
      '<line x1="20" y1="90" x2="10" y2="110" ' + LN + '/>' +
      '<line x1="10" y1="110" x2="10" y2="118" ' + LN + '/>'
    );
  }

  function demoDeadlift() {
    return makeSVG(
      '<g style="animation:bodyUp 1.8s ease-in-out infinite">' +
        '<line x1="5" y1="105" x2="115" y2="105" ' + BAR + '/>' +
        '<circle cx="5" cy="105" r="10" stroke="#888" stroke-width="2.5" fill="none"/>' +
        '<circle cx="115" cy="105" r="10" stroke="#888" stroke-width="2.5" fill="none"/>' +
      '</g>' +
      '<g style="animation:bodyUp 1.8s ease-in-out infinite;transform-origin:60px 95px;">' +
        head(60, 38, 9) +
        '<line x1="60" y1="47" x2="60" y2="80" ' + LN + '/>' +
        '<line x1="60" y1="60" x2="40" y2="90" ' + LN + '/>' +
        '<line x1="60" y1="60" x2="80" y2="90" ' + LN + '/>' +
        '<line x1="60" y1="80" x2="45" y2="108" ' + LN + '/>' +
        '<line x1="45" y1="108" x2="42" y2="122" ' + LN + '/>' +
        '<line x1="60" y1="80" x2="75" y2="108" ' + LN + '/>' +
        '<line x1="75" y1="108" x2="78" y2="122" ' + LN + '/>' +
      '</g>' +
      '<line x1="15" y1="128" x2="105" y2="128" stroke="#555" stroke-width="2" fill="none"/>'
    );
  }

  function demoOHP() {
    return makeSVG(
      '<g style="animation:barFloat 1.6s ease-in-out infinite">' +
        '<line x1="10" y1="38" x2="110" y2="38" ' + BAR + '/>' +
        '<circle cx="10" cy="38" r="8" stroke="#888" stroke-width="2.5" fill="none"/>' +
        '<circle cx="110" cy="38" r="8" stroke="#888" stroke-width="2.5" fill="none"/>' +
      '</g>' +
      head(60, 68, 9) +
      '<line x1="60" y1="77" x2="60" y2="105" ' + LN + '/>' +
      '<g style="animation:barFloat 1.6s ease-in-out infinite;transform-origin:60px 82px;">' +
        '<line x1="60" y1="82" x2="30" y2="60" ' + LN + '/>' +
        '<line x1="30" y1="60" x2="14" y2="40" ' + LN + '/>' +
        '<line x1="60" y1="82" x2="90" y2="60" ' + LN + '/>' +
        '<line x1="90" y1="60" x2="106" y2="40" ' + LN + '/>' +
      '</g>' +
      '<line x1="60" y1="105" x2="44" y2="125" ' + LN + '/>' +
      '<line x1="60" y1="105" x2="76" y2="125" ' + LN + '/>' +
      '<line x1="15" y1="132" x2="105" y2="132" stroke="#555" stroke-width="2" fill="none"/>'
    );
  }

  function demoBarbellRow() {
    return makeSVG(
      head(60, 50, 9) +
      '<line x1="60" y1="59" x2="40" y2="90" ' + LN + '/>' +
      '<g style="animation:armCurl 1.6s ease-in-out infinite;transform-origin:40px 88px;">' +
        '<line x1="40" y1="88" x2="22" y2="108" ' + LN + '/>' +
        '<line x1="22" y1="108" x2="10" y2="115" ' + LN + '/>' +
        '<line x1="40" y1="88" x2="55" y2="110" ' + LN + '/>' +
        '<line x1="55" y1="110" x2="70" y2="115" ' + LN + '/>' +
        '<line x1="5" y1="115" x2="75" y2="115" ' + BAR + '/>' +
        '<circle cx="5" cy="115" r="7" stroke="#888" stroke-width="2.5" fill="none"/>' +
        '<circle cx="75" cy="115" r="7" stroke="#888" stroke-width="2.5" fill="none"/>' +
      '</g>' +
      '<line x1="40" y1="90" x2="32" y2="115" ' + LN + '/>' +
      '<line x1="32" y1="115" x2="30" y2="128" ' + LN + '/>' +
      '<line x1="40" y1="90" x2="50" y2="115" ' + LN + '/>' +
      '<line x1="50" y1="115" x2="52" y2="128" ' + LN + '/>' +
      '<line x1="10" y1="130" x2="110" y2="130" stroke="#555" stroke-width="2" fill="none"/>'
    );
  }

  function demoPullup() {
    return makeSVG(
      '<line x1="15" y1="20" x2="105" y2="20" stroke="#888" stroke-width="5" stroke-linecap="round" fill="none"/>' +
      '<line x1="15" y1="10" x2="15" y2="22" stroke="#666" stroke-width="4" fill="none"/>' +
      '<line x1="105" y1="10" x2="105" y2="22" stroke="#666" stroke-width="4" fill="none"/>' +
      '<g style="animation:bodyUp 1.8s ease-in-out infinite">' +
        head(60, 45, 9) +
        '<line x1="60" y1="54" x2="60" y2="88" ' + LN + '/>' +
        '<line x1="60" y1="60" x2="35" y2="25" ' + LN + '/>' +
        '<line x1="60" y1="60" x2="85" y2="25" ' + LN + '/>' +
        '<line x1="60" y1="88" x2="50" y2="112" ' + LN + '/>' +
        '<line x1="50" y1="112" x2="48" y2="128" ' + LN + '/>' +
        '<line x1="60" y1="88" x2="70" y2="112" ' + LN + '/>' +
        '<line x1="70" y1="112" x2="72" y2="128" ' + LN + '/>' +
      '</g>'
    );
  }

  function demoLatPulldown() {
    return makeSVG(
      '<line x1="60" y1="5" x2="60" y2="35" stroke="#666" stroke-width="2.5" fill="none"/>' +
      '<line x1="30" y1="35" x2="90" y2="35" stroke="#888" stroke-width="4" stroke-linecap="round" fill="none"/>' +
      '<g style="animation:armCurl 1.6s ease-in-out infinite;transform-origin:60px 50px;">' +
        head(60, 50, 9) +
        '<line x1="60" y1="59" x2="60" y2="90" ' + LN + '/>' +
        '<line x1="60" y1="65" x2="32" y2="38" ' + LN + '/>' +
        '<line x1="60" y1="65" x2="88" y2="38" ' + LN + '/>' +
      '</g>' +
      '<rect x="35" y="90" width="50" height="8" rx="3" fill="#444"/>' +
      '<line x1="60" y1="98" x2="48" y2="120" ' + LN + '/>' +
      '<line x1="48" y1="120" x2="44" y2="130" ' + LN + '/>' +
      '<line x1="60" y1="98" x2="72" y2="120" ' + LN + '/>' +
      '<line x1="72" y1="120" x2="76" y2="130" ' + LN + '/>' +
      '<line x1="20" y1="132" x2="100" y2="132" stroke="#555" stroke-width="2" fill="none"/>'
    );
  }

  function demoBicepCurl() {
    return makeSVG(
      head(60, 32, 9) +
      '<line x1="60" y1="41" x2="60" y2="80" ' + LN + '/>' +
      '<g style="animation:armCurl 1.4s ease-in-out infinite;transform-origin:46px 60px;">' +
        '<line x1="46" y1="60" x2="28" y2="80" ' + LN + '/>' +
        '<circle cx="20" cy="84" r="6" stroke="#888" stroke-width="2.5" fill="none"/>' +
      '</g>' +
      '<g style="animation:armCurl 1.4s ease-in-out infinite reverse;transform-origin:74px 60px;">' +
        '<line x1="74" y1="60" x2="92" y2="80" ' + LN + '/>' +
        '<circle cx="100" cy="84" r="6" stroke="#888" stroke-width="2.5" fill="none"/>' +
      '</g>' +
      '<line x1="60" y1="80" x2="46" y2="108" ' + LN + '/>' +
      '<line x1="46" y1="108" x2="43" y2="125" ' + LN + '/>' +
      '<line x1="60" y1="80" x2="74" y2="108" ' + LN + '/>' +
      '<line x1="74" y1="108" x2="77" y2="125" ' + LN + '/>' +
      '<line x1="20" y1="130" x2="100" y2="130" stroke="#555" stroke-width="2" fill="none"/>'
    );
  }

  function demoTricepPushdown() {
    return makeSVG(
      '<line x1="60" y1="5" x2="60" y2="35" stroke="#666" stroke-width="2.5" fill="none"/>' +
      '<line x1="45" y1="35" x2="75" y2="35" stroke="#888" stroke-width="3.5" stroke-linecap="round" fill="none"/>' +
      head(60, 50, 9) +
      '<line x1="60" y1="59" x2="60" y2="92" ' + LN + '/>' +
      '<g style="animation:armSwing 1.4s ease-in-out infinite;transform-origin:48px 68px;">' +
        '<line x1="48" y1="68" x2="38" y2="52" ' + LN + '/>' +
        '<line x1="38" y1="52" x2="46" y2="36" ' + LN + '/>' +
      '</g>' +
      '<g style="animation:armSwing 1.4s ease-in-out infinite;transform-origin:72px 68px;">' +
        '<line x1="72" y1="68" x2="82" y2="52" ' + LN + '/>' +
        '<line x1="82" y1="52" x2="74" y2="36" ' + LN + '/>' +
      '</g>' +
      '<line x1="60" y1="92" x2="47" y2="115" ' + LN + '/>' +
      '<line x1="47" y1="115" x2="44" y2="128" ' + LN + '/>' +
      '<line x1="60" y1="92" x2="73" y2="115" ' + LN + '/>' +
      '<line x1="73" y1="115" x2="76" y2="128" ' + LN + '/>' +
      '<line x1="20" y1="132" x2="100" y2="132" stroke="#555" stroke-width="2" fill="none"/>'
    );
  }

  function demoLateralRaise() {
    return makeSVG(
      head(60, 32, 9) +
      '<line x1="60" y1="41" x2="60" y2="80" ' + LN + '/>' +
      '<g style="animation:armSwing 1.5s ease-in-out infinite;transform-origin:46px 58px;">' +
        '<line x1="46" y1="58" x2="18" y2="58" ' + LN + '/>' +
        '<circle cx="12" cy="58" r="6" stroke="#888" stroke-width="2.5" fill="none"/>' +
      '</g>' +
      '<g style="animation:armSwing 1.5s ease-in-out infinite reverse;transform-origin:74px 58px;">' +
        '<line x1="74" y1="58" x2="102" y2="58" ' + LN + '/>' +
        '<circle cx="108" cy="58" r="6" stroke="#888" stroke-width="2.5" fill="none"/>' +
      '</g>' +
      '<line x1="60" y1="80" x2="46" y2="108" ' + LN + '/>' +
      '<line x1="46" y1="108" x2="43" y2="125" ' + LN + '/>' +
      '<line x1="60" y1="80" x2="74" y2="108" ' + LN + '/>' +
      '<line x1="74" y1="108" x2="77" y2="125" ' + LN + '/>' +
      '<line x1="20" y1="130" x2="100" y2="130" stroke="#555" stroke-width="2" fill="none"/>'
    );
  }

  function demoRDL() {
    return makeSVG(
      head(60, 42, 9) +
      '<g style="animation:torsoHinge 1.8s ease-in-out infinite;transform-origin:60px 85px;">' +
        '<line x1="60" y1="51" x2="60" y2="85" ' + LN + '/>' +
        '<line x1="60" y1="65" x2="35" y2="85" ' + LN + '/>' +
        '<line x1="35" y1="85" x2="18" y2="110" ' + LN + '/>' +
        '<line x1="60" y1="65" x2="85" y2="85" ' + LN + '/>' +
        '<line x1="85" y1="85" x2="102" y2="110" ' + LN + '/>' +
        '<line x1="10" y1="112" x2="110" y2="112" ' + BAR + '/>' +
        '<circle cx="10" cy="112" r="7" stroke="#888" stroke-width="2.5" fill="none"/>' +
        '<circle cx="110" cy="112" r="7" stroke="#888" stroke-width="2.5" fill="none"/>' +
      '</g>' +
      '<line x1="60" y1="85" x2="48" y2="108" ' + LN + '/>' +
      '<line x1="48" y1="108" x2="46" y2="125" ' + LN + '/>' +
      '<line x1="60" y1="85" x2="72" y2="108" ' + LN + '/>' +
      '<line x1="72" y1="108" x2="74" y2="125" ' + LN + '/>' +
      '<line x1="15" y1="130" x2="105" y2="130" stroke="#555" stroke-width="2" fill="none"/>'
    );
  }

  function demoLegPress() {
    return makeSVG(
      '<rect x="0" y="80" width="14" height="50" rx="3" fill="#555"/>' +
      '<line x1="70" y1="40" x2="115" y2="40" stroke="#888" stroke-width="5" stroke-linecap="round" fill="none"/>' +
      head(28, 62, 8) +
      '<line x1="28" y1="70" x2="42" y2="95" ' + LN + '/>' +
      '<line x1="35" y1="80" x2="18" y2="75" ' + LN + '/>' +
      '<line x1="35" y1="80" x2="16" y2="88" ' + LN + '/>' +
      '<g style="animation:legKick 1.6s ease-in-out infinite;transform-origin:42px 95px;">' +
        '<line x1="42" y1="95" x2="68" y2="75" ' + LN + '/>' +
        '<line x1="68" y1="75" x2="88" y2="44" ' + LN + '/>' +
        '<line x1="42" y1="95" x2="70" y2="88" ' + LN + '/>' +
        '<line x1="70" y1="88" x2="92" y2="52" ' + LN + '/>' +
      '</g>' +
      '<line x1="0" y1="128" x2="120" y2="128" stroke="#555" stroke-width="2" fill="none"/>'
    );
  }

  function demoPlank() {
    return makeSVG(
      head(118, 42, 9, 'breathe 2.5s ease-in-out infinite') +
      '<line x1="118" y1="51" x2="28" y2="68" ' + LN + '/>' +
      '<line x1="100" y1="56" x2="88" y2="70" ' + LN + '/>' +
      '<line x1="88" y1="70" x2="78" y2="72" ' + LN + '/>' +
      '<line x1="80" y1="60" x2="70" y2="72" ' + LN + '/>' +
      '<line x1="28" y1="68" x2="18" y2="85" ' + LN + '/>' +
      '<line x1="18" y1="85" x2="12" y2="88" ' + LN + '/>' +
      '<line x1="28" y1="68" x2="20" y2="80" ' + LN + '/>' +
      '<line x1="20" y1="80" x2="14" y2="83" ' + LN + '/>' +
      '<line x1="12" y1="88" x2="130" y2="88" stroke="#555" stroke-width="2" fill="none"/>',
      '0 0 140 100'
    );
  }

  function demoDips() {
    return makeSVG(
      '<line x1="25" y1="45" x2="25" y2="80" stroke="#888" stroke-width="5" fill="none"/>' +
      '<line x1="95" y1="45" x2="95" y2="80" stroke="#888" stroke-width="5" fill="none"/>' +
      '<line x1="10" y1="45" x2="40" y2="45" stroke="#888" stroke-width="5" stroke-linecap="round" fill="none"/>' +
      '<line x1="80" y1="45" x2="110" y2="45" stroke="#888" stroke-width="5" stroke-linecap="round" fill="none"/>' +
      '<g style="animation:bodyUp 1.6s ease-in-out infinite">' +
        head(60, 42, 9) +
        '<line x1="60" y1="51" x2="60" y2="82" ' + LN + '/>' +
        '<line x1="60" y1="60" x2="28" y2="50" ' + LN + '/>' +
        '<line x1="28" y1="50" x2="25" y2="47" ' + LN + '/>' +
        '<line x1="60" y1="60" x2="92" y2="50" ' + LN + '/>' +
        '<line x1="92" y1="50" x2="95" y2="47" ' + LN + '/>' +
        '<line x1="60" y1="82" x2="48" y2="105" ' + LN + '/>' +
        '<line x1="60" y1="82" x2="72" y2="105" ' + LN + '/>' +
      '</g>'
    );
  }

  function demoSkullCrusher() {
    return makeSVG(
      '<rect x="10" y="90" width="100" height="8" rx="3" fill="#444"/>' +
      '<line x1="25" y1="98" x2="25" y2="115" stroke="#444" stroke-width="5" fill="none"/>' +
      '<line x1="95" y1="98" x2="95" y2="115" stroke="#444" stroke-width="5" fill="none"/>' +
      head(60, 72, 9) +
      '<line x1="60" y1="81" x2="22" y2="90" ' + LN + '/>' +
      '<g style="animation:armCurl 1.4s ease-in-out infinite;transform-origin:48px 84px;">' +
        '<line x1="48" y1="84" x2="38" y2="65" ' + LN + '/>' +
        '<line x1="38" y1="65" x2="30" y2="54" ' + LN + '/>' +
        '<line x1="52" y1="84" x2="58" y2="65" ' + LN + '/>' +
        '<line x1="58" y1="65" x2="66" y2="54" ' + LN + '/>' +
        '<line x1="26" y1="52" x2="70" y2="52" ' + BAR + '/>' +
        '<circle cx="26" cy="52" r="6" stroke="#888" stroke-width="2.5" fill="none"/>' +
        '<circle cx="70" cy="52" r="6" stroke="#888" stroke-width="2.5" fill="none"/>' +
      '</g>' +
      '<line x1="22" y1="90" x2="14" y2="110" ' + LN + '/>' +
      '<line x1="14" y1="110" x2="13" y2="118" ' + LN + '/>'
    );
  }

  function demoLegCurl() {
    return makeSVG(
      '<rect x="8" y="55" width="105" height="8" rx="3" fill="#444"/>' +
      '<line x1="20" y1="63" x2="20" y2="80" stroke="#444" stroke-width="4" fill="none"/>' +
      '<line x1="100" y1="63" x2="100" y2="80" stroke="#444" stroke-width="4" fill="none"/>' +
      head(35, 42, 9) +
      '<line x1="35" y1="51" x2="55" y2="55" ' + LN + '/>' +
      '<line x1="35" y1="51" x2="28" y2="68" ' + LN + '/>' +
      '<line x1="28" y1="68" x2="22" y2="80" ' + LN + '/>' +
      '<line x1="55" y1="55" x2="75" y2="55" ' + LN + '/>' +
      '<g style="animation:legKick 1.4s ease-in-out infinite;transform-origin:75px 55px;">' +
        '<line x1="75" y1="55" x2="95" y2="55" ' + LN + '/>' +
        '<line x1="95" y1="55" x2="108" y2="52" ' + LN + '/>' +
        '<circle cx="75" cy="70" r="8" fill="#555" stroke="#888" stroke-width="2"/>' +
      '</g>' +
      '<line x1="10" y1="82" x2="110" y2="82" stroke="#555" stroke-width="2" fill="none"/>'
    );
  }

  function demoLegExtension() {
    return makeSVG(
      '<rect x="15" y="60" width="50" height="8" rx="3" fill="#444"/>' +
      head(30, 38, 9) +
      '<line x1="30" y1="47" x2="38" y2="62" ' + LN + '/>' +
      '<line x1="30" y1="52" x2="20" y2="65" ' + LN + '/>' +
      '<line x1="20" y1="65" x2="17" y2="78" ' + LN + '/>' +
      '<line x1="18" y1="38" x2="18" y2="68" stroke="#555" stroke-width="5" fill="none"/>' +
      '<line x1="38" y1="62" x2="55" y2="62" ' + LN + '/>' +
      '<g style="animation:legKick 1.4s ease-in-out infinite;transform-origin:55px 62px;">' +
        '<line x1="55" y1="62" x2="88" y2="62" ' + LN + '/>' +
        '<line x1="88" y1="62" x2="100" y2="66" ' + LN + '/>' +
        '<circle cx="55" cy="72" r="8" fill="#555" stroke="#888" stroke-width="2"/>' +
      '</g>' +
      '<line x1="10" y1="82" x2="110" y2="82" stroke="#555" stroke-width="2" fill="none"/>'
    );
  }

  function demoBSS() {
    return makeSVG(
      '<rect x="70" y="88" width="45" height="7" rx="3" fill="#444"/>' +
      '<line x1="78" y1="95" x2="78" y2="110" stroke="#444" stroke-width="4" fill="none"/>' +
      '<line x1="107" y1="95" x2="107" y2="110" stroke="#444" stroke-width="4" fill="none"/>' +
      head(42, 30, 9) +
      '<line x1="42" y1="39" x2="42" y2="70" ' + LN + '/>' +
      '<line x1="42" y1="52" x2="24" y2="60" ' + LN + '/>' +
      '<line x1="24" y1="60" x2="18" y2="58" ' + LN + '/>' +
      '<line x1="42" y1="52" x2="60" y2="60" ' + LN + '/>' +
      '<line x1="60" y1="60" x2="66" y2="58" ' + LN + '/>' +
      '<g style="animation:sqDown 1.8s ease-in-out infinite">' +
        '<line x1="42" y1="70" x2="30" y2="100" ' + LN + '/>' +
        '<line x1="30" y1="100" x2="26" y2="118" ' + LN + '/>' +
      '</g>' +
      '<line x1="42" y1="70" x2="65" y2="88" ' + LN + '/>' +
      '<line x1="65" y1="88" x2="82" y2="90" ' + LN + '/>' +
      '<line x1="20" y1="122" x2="70" y2="122" stroke="#555" stroke-width="2" fill="none"/>'
    );
  }

  function demoCalfRaise() {
    return makeSVG(
      head(60, 30, 9) +
      '<line x1="60" y1="39" x2="60" y2="75" ' + LN + '/>' +
      '<line x1="60" y1="52" x2="40" y2="62" ' + LN + '/>' +
      '<line x1="40" y1="62" x2="35" y2="62" ' + LN + '/>' +
      '<line x1="60" y1="52" x2="80" y2="62" ' + LN + '/>' +
      '<line x1="80" y1="62" x2="85" y2="62" ' + LN + '/>' +
      '<line x1="60" y1="75" x2="48" y2="100" ' + LN + '/>' +
      '<line x1="60" y1="75" x2="72" y2="100" ' + LN + '/>' +
      '<g style="animation:bodyUp 1.4s ease-in-out infinite">' +
        '<line x1="48" y1="100" x2="44" y2="118" ' + LN + '/>' +
        '<line x1="44" y1="118" x2="42" y2="124" ' + LN + '/>' +
        '<line x1="72" y1="100" x2="76" y2="118" ' + LN + '/>' +
        '<line x1="76" y1="118" x2="78" y2="124" ' + LN + '/>' +
        '<rect x="35" y="122" width="50" height="5" rx="2" fill="#555"/>' +
      '</g>' +
      '<line x1="15" y1="132" x2="105" y2="132" stroke="#555" stroke-width="2" fill="none"/>'
    );
  }

  function demoSeatedRow() {
    return makeSVG(
      '<line x1="5" y1="75" x2="40" y2="75" stroke="#666" stroke-width="2" fill="none"/>' +
      '<circle cx="5" cy="75" r="5" fill="#555"/>' +
      head(78, 42, 9) +
      '<line x1="78" y1="51" x2="78" y2="82" ' + LN + '/>' +
      '<g style="animation:armSwing 1.5s ease-in-out infinite;transform-origin:64px 65px;">' +
        '<line x1="64" y1="65" x2="42" y2="73" ' + LN + '/>' +
        '<line x1="42" y1="73" x2="22" y2="75" ' + LN + '/>' +
        '<line x1="64" y1="65" x2="44" y2="78" ' + LN + '/>' +
        '<line x1="44" y1="78" x2="24" y2="80" ' + LN + '/>' +
      '</g>' +
      '<rect x="55" y="82" width="50" height="8" rx="3" fill="#444"/>' +
      '<line x1="78" y1="90" x2="60" y2="115" ' + LN + '/>' +
      '<line x1="60" y1="115" x2="55" y2="128" ' + LN + '/>' +
      '<line x1="78" y1="90" x2="88" y2="115" ' + LN + '/>' +
      '<line x1="88" y1="115" x2="93" y2="128" ' + LN + '/>' +
      '<line x1="20" y1="132" x2="110" y2="132" stroke="#555" stroke-width="2" fill="none"/>'
    );
  }

  function demoFacePull() {
    return makeSVG(
      '<line x1="5" y1="38" x2="40" y2="48" stroke="#666" stroke-width="2" fill="none"/>' +
      '<circle cx="5" cy="38" r="5" fill="#555"/>' +
      head(80, 42, 9) +
      '<line x1="80" y1="51" x2="80" y2="85" ' + LN + '/>' +
      '<g style="animation:armSwing 1.5s ease-in-out infinite reverse;transform-origin:66px 58px;">' +
        '<line x1="66" y1="58" x2="38" y2="48" ' + LN + '/>' +
        '<line x1="38" y1="48" x2="20" y2="40" ' + LN + '/>' +
        '<line x1="66" y1="62" x2="40" y2="55" ' + LN + '/>' +
        '<line x1="40" y1="55" x2="22" y2="50" ' + LN + '/>' +
      '</g>' +
      '<line x1="80" y1="85" x2="66" y2="110" ' + LN + '/>' +
      '<line x1="66" y1="110" x2="62" y2="128" ' + LN + '/>' +
      '<line x1="80" y1="85" x2="94" y2="110" ' + LN + '/>' +
      '<line x1="94" y1="110" x2="98" y2="128" ' + LN + '/>' +
      '<line x1="20" y1="132" x2="110" y2="132" stroke="#555" stroke-width="2" fill="none"/>'
    );
  }

  function demoCrunch() {
    return makeSVG(
      '<g style="animation:armCurl 1.5s ease-in-out infinite;transform-origin:60px 85px;">' +
        head(60, 62, 9) +
        '<line x1="60" y1="71" x2="30" y2="88" ' + LN + '/>' +
        '<line x1="60" y1="72" x2="45" y2="65" ' + LN + '/>' +
        '<line x1="45" y1="65" x2="38" y2="75" ' + LN + '/>' +
        '<line x1="60" y1="72" x2="75" y2="65" ' + LN + '/>' +
        '<line x1="75" y1="65" x2="82" y2="75" ' + LN + '/>' +
      '</g>' +
      '<line x1="30" y1="88" x2="10" y2="90" ' + LN + '/>' +
      '<line x1="10" y1="90" x2="5" y2="105" ' + LN + '/>' +
      '<line x1="5" y1="105" x2="5" y2="118" ' + LN + '/>' +
      '<line x1="30" y1="88" x2="55" y2="88" ' + LN + '/>' +
      '<line x1="55" y1="88" x2="62" y2="105" ' + LN + '/>' +
      '<line x1="62" y1="105" x2="62" y2="118" ' + LN + '/>' +
      '<line x1="0" y1="120" x2="120" y2="120" stroke="#555" stroke-width="2" fill="none"/>'
    );
  }

  function demoLegRaise() {
    return makeSVG(
      head(60, 32, 9) +
      '<line x1="60" y1="41" x2="60" y2="75" ' + LN + '/>' +
      '<line x1="60" y1="55" x2="30" y2="58" ' + LN + '/>' +
      '<line x1="30" y1="58" x2="15" y2="60" ' + LN + '/>' +
      '<line x1="60" y1="55" x2="90" y2="58" ' + LN + '/>' +
      '<line x1="90" y1="58" x2="105" y2="60" ' + LN + '/>' +
      '<g style="animation:armSwing 1.6s ease-in-out infinite;transform-origin:60px 75px;">' +
        '<line x1="60" y1="75" x2="46" y2="100" ' + LN + '/>' +
        '<line x1="46" y1="100" x2="44" y2="118" ' + LN + '/>' +
        '<line x1="60" y1="75" x2="74" y2="100" ' + LN + '/>' +
        '<line x1="74" y1="100" x2="76" y2="118" ' + LN + '/>' +
      '</g>' +
      '<line x1="10" y1="130" x2="110" y2="130" stroke="#555" stroke-width="2" fill="none"/>'
    );
  }

  function demoAbWheel() {
    return makeSVG(
      '<g style="animation:torsoHinge 1.8s ease-in-out infinite;transform-origin:60px 95px;">' +
        head(60, 45, 9) +
        '<line x1="60" y1="54" x2="60" y2="82" ' + LN + '/>' +
        '<line x1="60" y1="65" x2="30" y2="88" ' + LN + '/>' +
        '<line x1="30" y1="88" x2="20" y2="100" ' + LN + '/>' +
        '<line x1="60" y1="65" x2="90" y2="88" ' + LN + '/>' +
        '<line x1="90" y1="88" x2="100" y2="100" ' + LN + '/>' +
        '<circle cx="60" cy="103" r="10" stroke="#888" stroke-width="3" fill="none"/>' +
        '<line x1="15" y1="103" x2="105" y2="103" stroke="#888" stroke-width="2.5" fill="none"/>' +
      '</g>' +
      '<line x1="60" y1="82" x2="48" y2="100" ' + LN + '/>' +
      '<line x1="60" y1="82" x2="72" y2="100" ' + LN + '/>' +
      '<line x1="15" y1="132" x2="105" y2="132" stroke="#555" stroke-width="2" fill="none"/>'
    );
  }

  function demoPecDeck() {
    return makeSVG(
      '<rect x="40" y="82" width="40" height="8" rx="3" fill="#444"/>' +
      '<line x1="10" y1="40" x2="10" y2="90" stroke="#555" stroke-width="5" fill="none"/>' +
      '<line x1="110" y1="40" x2="110" y2="90" stroke="#555" stroke-width="5" fill="none"/>' +
      head(60, 42, 9) +
      '<line x1="60" y1="51" x2="60" y2="82" ' + LN + '/>' +
      '<g style="animation:armSwing 1.5s ease-in-out infinite;transform-origin:46px 65px;">' +
        '<line x1="46" y1="65" x2="15" y2="65" ' + LN + '/>' +
        '<line x1="15" y1="65" x2="12" y2="52" ' + LN + '/>' +
      '</g>' +
      '<g style="animation:armSwing 1.5s ease-in-out infinite reverse;transform-origin:74px 65px;">' +
        '<line x1="74" y1="65" x2="105" y2="65" ' + LN + '/>' +
        '<line x1="105" y1="65" x2="108" y2="52" ' + LN + '/>' +
      '</g>' +
      '<line x1="60" y1="90" x2="48" y2="114" ' + LN + '/>' +
      '<line x1="48" y1="114" x2="45" y2="128" ' + LN + '/>' +
      '<line x1="60" y1="90" x2="72" y2="114" ' + LN + '/>' +
      '<line x1="72" y1="114" x2="75" y2="128" ' + LN + '/>' +
      '<line x1="20" y1="132" x2="100" y2="132" stroke="#555" stroke-width="2" fill="none"/>'
    );
  }

  function demoCableFly() {
    return makeSVG(
      '<line x1="5" y1="50" x2="35" y2="68" stroke="#666" stroke-width="2" fill="none"/>' +
      '<line x1="115" y1="50" x2="85" y2="68" stroke="#666" stroke-width="2" fill="none"/>' +
      head(60, 35, 9) +
      '<line x1="60" y1="44" x2="60" y2="78" ' + LN + '/>' +
      '<g style="animation:armSwing 1.5s ease-in-out infinite reverse;transform-origin:48px 62px;">' +
        '<line x1="48" y1="62" x2="20" y2="68" ' + LN + '/>' +
      '</g>' +
      '<g style="animation:armSwing 1.5s ease-in-out infinite;transform-origin:72px 62px;">' +
        '<line x1="72" y1="62" x2="100" y2="68" ' + LN + '/>' +
      '</g>' +
      '<line x1="60" y1="78" x2="46" y2="105" ' + LN + '/>' +
      '<line x1="46" y1="105" x2="43" y2="122" ' + LN + '/>' +
      '<line x1="60" y1="78" x2="74" y2="105" ' + LN + '/>' +
      '<line x1="74" y1="105" x2="77" y2="122" ' + LN + '/>' +
      '<line x1="20" y1="130" x2="100" y2="130" stroke="#555" stroke-width="2" fill="none"/>'
    );
  }

  function demoFrontRaise() {
    return makeSVG(
      head(60, 32, 9) +
      '<line x1="60" y1="41" x2="60" y2="80" ' + LN + '/>' +
      '<g style="animation:armUp 1.5s ease-in-out infinite;transform-origin:48px 58px;">' +
        '<line x1="48" y1="58" x2="30" y2="70" ' + LN + '/>' +
        '<circle cx="22" cy="74" r="6" stroke="#888" stroke-width="2.5" fill="none"/>' +
      '</g>' +
      '<line x1="72" y1="58" x2="90" y2="68" ' + LN + '/>' +
      '<circle cx="98" cy="72" r="6" stroke="#888" stroke-width="2.5" fill="none"/>' +
      '<line x1="60" y1="80" x2="46" y2="108" ' + LN + '/>' +
      '<line x1="46" y1="108" x2="43" y2="125" ' + LN + '/>' +
      '<line x1="60" y1="80" x2="74" y2="108" ' + LN + '/>' +
      '<line x1="74" y1="108" x2="77" y2="125" ' + LN + '/>' +
      '<line x1="20" y1="130" x2="100" y2="130" stroke="#555" stroke-width="2" fill="none"/>'
    );
  }

  /* ── Demo registry ── */
  var EX_DEMOS = {
    'bp':   { gifUrl: 'images/benchpress.gif', svgFn: null },
    'ibp':  { gifUrl: 'images/inclinebenchpress.gif', svgFn: demoInclinePress },
    'dbp':  { gifUrl: 'images/dumbbellpress.gif', svgFn: demoDBPress },
    'pec':  { gifUrl: 'images/peckdeck.gif', svgFn: demoPecDeck },
    'cfly': { gifUrl: 'images/cablefly.gif', svgFn: demoCableFly },
    'dips': { gifUrl: 'images/dips.gif', svgFn: demoDips },
    'dl':   { gifUrl: 'images/deadlift.gif', svgFn: demoDeadlift },
    'bbr':  { gifUrl: 'images/barbell_row.gif', svgFn: demoBarbellRow },
    'pu':   { gifUrl: 'images/pullup.gif', svgFn: demoPullup },
    'lpd':  { gifUrl: 'images/latpulldown.gif', svgFn: demoLatPulldown },
    'sr':   { gifUrl: 'images/seatedrow.gif', svgFn: demoSeatedRow },
    'fp':   { gifUrl: 'images/facepull.gif', svgFn: demoFacePull },
    'ohp':  { gifUrl: 'images/overheadpress.gif', svgFn: demoOHP },
    'dsp':  { gifUrl: 'images/dbshoulderpress.gif', svgFn: null },
    'lr':   { gifUrl: 'images/lateralraise.gif', svgFn: demoLateralRaise },
    'frar': { gifUrl: 'images/frontraise.gif', svgFn: demoFrontRaise },
    'sq':   { gifUrl: 'images/squat.gif', svgFn: null },
    'lp':   { gifUrl: 'images/legpress.gif', svgFn: demoLegPress },
    'rdl':  { gifUrl: 'images/romaniandeadlift.gif', svgFn: demoRDL },
    'legc': { gifUrl: 'images/legcurl.gif', svgFn: demoLegCurl },
    'lege': { gifUrl: 'images/legextension.gif', svgFn: demoLegExtension },
    'bss':  { gifUrl: 'images/bulgariansplitsquat.gif', svgFn: demoBSS },
    'calf': { gifUrl: 'images/calfraise.gif', svgFn: demoCalfRaise },
    'bc':   { gifUrl: 'images/bicepcurl.gif', svgFn: demoBicepCurl },
    'hc':   { gifUrl: 'images/hammercurl.gif', svgFn: null },
    'tpd':  { gifUrl: 'images/triceppushdown.gif', svgFn: demoTricepPushdown },
    'sk':   { gifUrl: 'images/skullcrusher.gif', svgFn: demoSkullCrusher },
    'plnk': { gifUrl: 'images/plank.jpg', svgFn: demoPlank },
    'crn':  { gifUrl: 'images/crunch.gif', svgFn: demoCrunch },
    'legr': { gifUrl: 'images/legraise.gif', svgFn: demoLegRaise },
    'abw':  { gifUrl: 'images/abwheelrollout.gif', svgFn: demoAbWheel },
    'ccr':  { gifUrl: 'images/cablecrunch.gif', svgFn: null },
  };

  /* ══════════════════════════════════════════════════
     ROUTINE LIBRARY
  ══════════════════════════════════════════════════ */
  var ROUTINE_LIBRARY = [
    {
      category: 'Push Pull Legs', icon: '🔺', color: '#FF6B2B',
      plans: [
        { name: 'PPL – Push', desc: 'Chest, Shoulders, Triceps', days: '3×/week', exercises: ['bp','ibp','dbp','ohp','lr','dips','tpd'] },
        { name: 'PPL – Pull', desc: 'Back, Biceps', days: '3×/week', exercises: ['dl','bbr','lpd','sr','pu','bc','hc'] },
        { name: 'PPL – Legs', desc: 'Quads, Hamstrings, Calves', days: '3×/week', exercises: ['sq','lp','rdl','legc','lege','bss','calf'] },
      ]
    },
    {
      category: 'Upper / Lower', icon: '⚡', color: '#A855F7',
      plans: [
        { name: 'Upper A – Strength', desc: 'Heavy pressing & pulling', days: '4×/week', exercises: ['bp','bbr','ohp','lpd','tpd','bc'] },
        { name: 'Upper B – Hypertrophy', desc: 'Volume upper body', days: '4×/week', exercises: ['ibp','sr','dsp','pec','hc','sk'] },
        { name: 'Lower A – Strength', desc: 'Heavy squatting', days: '4×/week', exercises: ['sq','rdl','lp','legc','calf'] },
        { name: 'Lower B – Hypertrophy', desc: 'Volume lower body', days: '4×/week', exercises: ['lp','bss','lege','legc','calf','plnk'] },
      ]
    },
    {
      category: 'Full Body', icon: '🌐', color: '#22C55E',
      plans: [
        { name: 'Full Body A', desc: 'Compound-focused A', days: '3×/week', exercises: ['sq','bp','bbr','ohp','bc','tpd'] },
        { name: 'Full Body B', desc: 'Compound-focused B', days: '3×/week', exercises: ['dl','ibp','lpd','dsp','hc','lr'] },
        { name: 'Full Body – Beginner', desc: 'Perfect starting point', days: '3×/week', exercises: ['sq','bp','pu','ohp','plnk','crn'] },
      ]
    },
    {
      category: 'Bro Split', icon: '💪', color: '#3B82F6',
      plans: [
        { name: 'Bro – Chest', desc: 'Chest focused Monday', days: '5×/week', exercises: ['bp','ibp','dbp','pec','cfly','dips'] },
        { name: 'Bro – Back', desc: 'Back & Traps', days: '5×/week', exercises: ['dl','bbr','lpd','sr','pu','fp'] },
        { name: 'Bro – Shoulders', desc: 'Delts & Traps', days: '5×/week', exercises: ['ohp','dsp','lr','frar','fp'] },
        { name: 'Bro – Arms', desc: 'Biceps & Triceps', days: '5×/week', exercises: ['bc','hc','tpd','sk','dips'] },
        { name: 'Bro – Legs', desc: 'Lower body day', days: '5×/week', exercises: ['sq','lp','rdl','legc','lege','calf'] },
      ]
    },
    {
      category: 'Specialization', icon: '🎯', color: '#EC4899',
      plans: [
        { name: 'Core Fortress', desc: 'Abs & core focus', days: 'Add-on', exercises: ['plnk','crn','legr','abw','ccr'] },
        { name: 'Arm Blitz', desc: 'Biceps & Triceps', days: 'Add-on', exercises: ['bc','hc','tpd','sk','dips','cfly'] },
        { name: 'Glute & Hamstring', desc: 'Posterior chain', days: 'Add-on', exercises: ['rdl','bss','legc','sq','calf'] },
      ]
    },
  ];

  var TEMPLATES = [
    { name:'Push Day',   icon:'💪', ex:['bp','ibp','dbp','ohp','lr','tpd'] },
    { name:'Pull Day',   icon:'🔗', ex:['bbr','lpd','sr','pu','bc','hc'] },
    { name:'Leg Day',    icon:'🦵', ex:['sq','lp','rdl','legc','lege','calf'] },
    { name:'Upper Body', icon:'🏋️', ex:['bp','bbr','ohp','lpd','bc','tpd'] },
    { name:'Full Body',  icon:'⚡', ex:['sq','bp','bbr','ohp','bc','tpd'] },
    { name:'Arms Day',   icon:'🔥', ex:['bc','hc','tpd','sk','cfly'] },
  ];

  var RECOVERY_DRAIN = { Chest:40, Back:40, Legs:50, Shoulders:30, Arms:25, Core:20 };
  var REC_PER_DAY = 25;
  var active = null;
  var restInterval = null;
  var workoutInterval = null;
  var exCollapsed = {};
  var muscleFilter = 'All';
  var lastCompletedEntry = null;
  var currentShareTheme = 'dark';
  var currentWorkout = null;

  /* ── Recovery helpers ── */
  function getRecovery(user) {
    var wk = user.workouts || [], now = Date.now();
    var rec = { Chest:100, Back:100, Legs:100, Shoulders:100, Arms:100, Core:100 };
    wk.filter(function(w){ return !w.isRevive; })
      .sort(function(a,b){ return new Date(a.date) - new Date(b.date); })
      .forEach(function(w) {
        var days = Math.max(0, Math.floor((now - new Date(w.date)) / 86400000));
        (w.exercises||[]).forEach(function(ex) {
          var m = ex.muscle;
          if (rec[m] !== undefined) {
            rec[m] = Math.max(0, rec[m] - (RECOVERY_DRAIN[m] || 30));
            rec[m] = Math.min(100, rec[m] + days * REC_PER_DAY);
          }
        });
      });
    return rec;
  }
  function recColor(p){ return p >= 70 ? 'var(--green)' : p >= 40 ? 'var(--yellow)' : 'var(--red)'; }
  function recLabel(p){ return p >= 70 ? 'Ready' : p >= 40 ? 'Recovering' : 'Fatigued'; }

  /* ══════════════════════════════════════════════════
     WORKOUT PANEL — renders into #wk-panel-inner
  ══════════════════════════════════════════════════ */
  function renderPanel(user) {
    if (!user) user = FORGE.getUser();
    var el = $('wk-panel-inner');
    if (!el) return;

    var rec = getRecovery(user);
    var routines = user.routines || [];

    /* Recovery grid */
    var recHTML =
      '<div class="card wk-rec-card">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">' +
          '<div style="display:flex;align-items:center;gap:7px;"><span style="color:var(--accent);font-size:13px;">⊙</span><span class="card-label">MUSCLE RECOVERY</span></div>' +
          '<span class="muted-sm">+25%/rest</span>' +
        '</div>' +
        '<div class="recovery-grid">' +
          Object.entries(rec).map(function(e) {
            var m = e[0], p = Math.round(e[1]);
            return '<div class="rec-box">' +
              '<div class="rec-box-head">' +
                '<span class="rec-box-name">' + m + '</span>' +
                '<span class="rec-box-pct" style="color:' + recColor(p) + '">' + p + '%</span>' +
              '</div>' +
              '<div class="rec-bar"><div class="rec-fill" style="width:' + p + '%;background:' + recColor(p) + '"></div></div>' +
              '<div class="rec-status" style="color:' + recColor(p) + '">' + recLabel(p) + '</div>' +
            '</div>';
          }).join('') +
        '</div>' +
        '<div style="display:flex;gap:14px;margin-top:11px;padding-top:11px;border-top:1px solid var(--border);">' +
          '<div style="display:flex;align-items:center;gap:5px;font-size:11px;color:var(--muted);"><div style="width:9px;height:9px;border-radius:50%;background:var(--green)"></div>Ready</div>' +
          '<div style="display:flex;align-items:center;gap:5px;font-size:11px;color:var(--muted);"><div style="width:9px;height:9px;border-radius:50%;background:var(--yellow)"></div>Recovering</div>' +
          '<div style="display:flex;align-items:center;gap:5px;font-size:11px;color:var(--muted);"><div style="width:9px;height:9px;border-radius:50%;background:var(--red)"></div>Fatigued</div>' +
        '</div>' +
      '</div>';

    /* Quick start templates */
    var tplHTML =
      '<div class="wk-section-title">Quick Start</div>' +
      '<div class="template-grid">' +
        TEMPLATES.map(function(t) {
          var exs = t.ex.map(function(id){ return FORGE.EX.find(function(e){ return e.id === id; }); }).filter(Boolean);
          var muscles = [...new Set(exs.map(function(e){ return e.muscle; }))];
          var avgRec = muscles.reduce(function(s,m){ return s + (rec[m] || 100); }, 0) / (muscles.length || 1);
          return '<div class="template-card" onclick="WORKOUT.startTemplate(\'' + t.name + '\')">' +
            '<div class="tc-icon">' + t.icon + '</div>' +
            '<div class="tc-name">' + t.name + (avgRec >= 65 ? '<span class="tc-ready">READY</span>' : '') + '</div>' +
            '<div class="tc-sub">' + exs.length + ' exercises</div>' +
          '</div>';
        }).join('') +
      '</div>' +
      '<button class="btn-primary mb-2" onclick="WORKOUT.startBlank()">+ Start Empty Workout</button>';

    /* My Routines */
    var rtHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">' +
        '<div class="wk-section-title" style="margin-bottom:0;">My Routines</div>' +
        '<div style="display:flex;gap:8px;">' +
          '<button onclick="WORKOUT.openLibrary()" style="background:rgba(255,107,43,.1);border:1px solid rgba(255,107,43,.3);border-radius:8px;padding:5px 12px;color:var(--accent);font-size:11px;font-weight:700;cursor:pointer;">📚 Library</button>' +
          '<button onclick="WORKOUT.openRoutineModal()" style="background:var(--accent);border:none;border-radius:8px;padding:5px 12px;color:#fff;font-size:11px;font-weight:700;cursor:pointer;">+ Create</button>' +
        '</div>' +
      '</div>' +
      (routines.length
        ? routines.map(function(r, i) {
            return '<div class="routine-card" onclick="WORKOUT.startRoutine(' + i + ')">' +
              '<div>' +
                '<div class="rc-name">' + r.name + '</div>' +
                '<div class="rc-sub">' + ((r.exercises && r.exercises.length) || 0) + ' exercises</div>' +
              '</div>' +
              '<div class="rc-right">' +
                '<button class="rc-del" onclick="event.stopPropagation();WORKOUT.deleteRoutine(' + i + ')">🗑</button>' +
                '<div class="rc-arrow">›</div>' +
              '</div>' +
            '</div>';
          }).join('')
        : '<div style="text-align:center;padding:20px;color:var(--muted);font-size:13px;">No routines yet. Browse the Library or create one.</div>'
      );

    var histHTML =
      '<button onclick="WORKOUT.openHistory()" style="width:100%;padding:13px;background:var(--card);border:1px solid var(--border);border-radius:13px;color:var(--muted);font-size:14px;font-weight:600;cursor:pointer;margin-top:4px;">📋 View History</button>';

    el.innerHTML =
      '<div class="wk-layout">' +
        '<div class="wk-main">' + tplHTML + rtHTML + histHTML + '</div>' +
        '<div class="wk-rec-col">' + recHTML + '</div>' +
      '</div>';
  }

  /* ══════════════════════════════════════════════════
     LIBRARY MODAL
  ══════════════════════════════════════════════════ */
  function openLibrary() {
    var existing = document.getElementById('library-modal'); if (existing) existing.remove();
    var modal = document.createElement('div');
    modal.id = 'library-modal';
    modal.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.95);z-index:300;overflow-y:auto;';

    var html = '<div style="max-width:680px;margin:0 auto;padding:52px 18px 80px;">' +
      '<div style="display:flex;align-items:center;gap:12px;margin-bottom:24px;">' +
        '<button onclick="document.getElementById(\'library-modal\').remove()" style="background:var(--card);border:1px solid var(--border);border-radius:10px;padding:8px 12px;color:var(--muted);cursor:pointer;font-size:14px;">←</button>' +
        '<div>' +
          '<div style="font-family:\'Bebas Neue\';font-size:30px;letter-spacing:2px;">ROUTINE LIBRARY</div>' +
          '<div style="font-size:11px;color:var(--accent);letter-spacing:2px;font-family:\'Space Mono\';">TAP TO ADD TO MY ROUTINES</div>' +
        '</div>' +
      '</div>';

    ROUTINE_LIBRARY.forEach(function(cat) {
      html += '<div style="margin-bottom:24px;">' +
        '<div style="display:flex;align-items:center;gap:10px;margin-bottom:12px;">' +
          '<div style="width:32px;height:32px;border-radius:9px;background:' + cat.color + '22;border:1px solid ' + cat.color + '55;display:flex;align-items:center;justify-content:center;font-size:16px;">' + cat.icon + '</div>' +
          '<div style="font-family:\'Bebas Neue\';font-size:20px;letter-spacing:2px;color:' + cat.color + ';">' + cat.category + '</div>' +
        '</div>';

      cat.plans.forEach(function(plan) {
        var exJSON = JSON.stringify(plan.exercises).replace(/"/g, '&quot;');
        html += '<div style="background:var(--card);border:1.5px solid var(--border);border-radius:14px;padding:14px 16px;margin-bottom:8px;">' +
          '<div style="display:flex;justify-content:space-between;align-items:flex-start;">' +
            '<div style="flex:1;">' +
              '<div style="font-size:14px;font-weight:700;margin-bottom:2px;">' + plan.name + '</div>' +
              '<div style="font-size:11px;color:var(--muted);">' + plan.desc + ' · ' + plan.days + '</div>' +
              '<div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:8px;">' +
                plan.exercises.map(function(id) {
                  var ex = FORGE.EX.find(function(e){ return e.id === id; }); if (!ex) return '';
                  return '<span style="font-size:10px;background:var(--bg);border:1px solid var(--border);border-radius:5px;padding:2px 7px;color:var(--muted);">' + ex.name + '</span>';
                }).join('') +
              '</div>' +
            '</div>' +
            '<div style="display:flex;flex-direction:column;gap:7px;margin-left:12px;">' +
              '<button onclick="WORKOUT.addLibraryRoutine(\'' + plan.name.replace(/'/g, "\\'") + '\',' + exJSON + ')" ' +
                'style="background:' + cat.color + ';border:none;border-radius:9px;padding:7px 14px;color:#fff;font-size:11px;font-weight:700;cursor:pointer;white-space:nowrap;">+ Add</button>' +
              '<button onclick="WORKOUT.previewAndStart(\'' + plan.name.replace(/'/g, "\\'") + '\',' + exJSON + ')" ' +
                'style="background:transparent;border:1px solid ' + cat.color + '55;border-radius:9px;padding:7px 14px;color:' + cat.color + ';font-size:11px;font-weight:700;cursor:pointer;white-space:nowrap;">▶ Start</button>' +
            '</div>' +
          '</div>' +
        '</div>';
      });
      html += '</div>';
    });
    html += '</div>';
    modal.innerHTML = html;
    document.body.appendChild(modal);
    modal.onclick = function(e){ if (e.target === modal) modal.remove(); };
  }

  function addLibraryRoutine(name, exercises) {
    var user = FORGE.getUser();
    if (!user.routines) user.routines = [];
    if (user.routines.find(function(r){ return r.name === name; })) {
      FORGE.toast('"' + name + '" already in My Routines', 'err'); return;
    }
    user.routines.push({ name: name, exercises: exercises });
    FORGE.saveUser(user);
    FORGE.toast('"' + name + '" added to My Routines 💪');
    var modal = document.getElementById('library-modal'); if (modal) modal.remove();
    renderPanel(user);
  }

  function previewAndStart(name, exercises) {
    var exs = exercises.map(function(id){ return FORGE.EX.find(function(e){ return e.id === id; }); })
                       .filter(Boolean).map(makeActiveEx);
    var modal = document.getElementById('library-modal'); if (modal) modal.remove();
    begin(name, exs);
  }

  /* ══════════════════════════════════════════════════
     START WORKOUT
  ══════════════════════════════════════════════════ */
  function startBlank()  { begin('Empty Workout', []); }

  function startTemplate(name) {
    var t = TEMPLATES.find(function(x){ return x.name === name; }); if (!t) return;
    var exs = t.ex.map(function(id){ return FORGE.EX.find(function(e){ return e.id === id; }); })
                  .filter(Boolean).map(makeActiveEx);
    begin(name, exs);
  }

  function startRoutine(idx) {
    var user = FORGE.getUser(), r = (user.routines || [])[idx]; if (!r) return;
    var exs = (r.exercises || []).map(function(id){ return FORGE.EX.find(function(e){ return e.id === id; }); })
                                 .filter(Boolean).map(makeActiveEx);
    begin(r.name, exs);
  }

  function makeActiveEx(ex) {
    return { id:ex.id, name:ex.name, muscle:ex.muscle, equip:ex.equip, icon:ex.icon, sets:[makeSet()] };
  }
  function makeSet(w, r, type) {
    return { id:Math.random().toString(36).slice(2), weight:w||'', reps:r||'', type:type||'normal', done:false };
  }

  function begin(name, exs) {
    active = { name:name, exercises:exs, startTime:Date.now(), notes:'' };
    var ol = $('active-workout-overlay'); ol.classList.remove('hidden');
    var an = $('aw-name'); if (an) an.textContent = name.toUpperCase();
    var nt = $('aw-notes'); if (nt) nt.value = '';
    renderActiveExercises();
    startTimer();
    updateRexMsg();
    var ab = $('aw-body'); if (ab) ab.scrollTop = 0;
  }

  function startTimer() {
    clearInterval(workoutInterval);
    workoutInterval = setInterval(function() {
      if (!active) return;
      var s = Math.floor((Date.now() - active.startTime) / 1000);
      var mm = String(Math.floor(s / 60)).padStart(2, '0');
      var ss = String(s % 60).padStart(2, '0');
      var el = $('aw-timer'); if (el) el.textContent = mm + ':' + ss;
    }, 1000);
  }

  /* ══════════════════════════════════════════════════
     DEMO MODAL
  ══════════════════════════════════════════════════ */
  function showDemo(exId, exName) {
    var existing = document.getElementById('demo-modal'); if (existing) existing.remove();
    var demo = EX_DEMOS[exId];
    var muscle = '';
    FORGE.EX.forEach(function(e){ if (e.id === exId) muscle = e.muscle; });

    var tips = {
      bp:'Keep shoulder blades pinched. Bar to lower chest. Full ROM.',
      sq:'Knees track toes. Chest up. Break parallel if mobility allows.',
      dl:'Neutral spine. Bar over mid-foot. Drive hips forward at top.',
      ohp:'Core tight. Bar travels in straight line. Glutes squeezed.',
      bbr:'Hinge to ~45°. Pull elbows back. Squeeze shoulder blades.',
      pu:'Dead hang start. Pull chest to bar. Control the descent.',
      bc:'Elbows stay pinned. Full supination at top. Slow negative.',
      tpd:'Keep elbows tucked. Full extension. Squeeze at bottom.',
      lr:'Slight forward lean. Lead with elbows. Stop at shoulder height.',
      rdl:'Soft knee bend. Push hips back. Feel hamstring stretch.',
      plnk:'Straight line head to heel. Squeeze everything. Breathe.',
      dips:'Lean slightly forward for chest. Full dip below 90°.',
      hc:'Neutral grip. No shoulder swing. Squeeze bicep at top.',
      ibp:'Set bench 30–45°. Don\'t flare elbows wide. Full press up.',
    };
    var tip = tips[exId] || 'Focus on form and controlled movement throughout the full range of motion.';

    var modal = document.createElement('div');
    modal.id = 'demo-modal';
    modal.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.88);z-index:9999;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(10px);';
    modal.innerHTML =
      '<div style="background:var(--card);border:1px solid var(--border);border-radius:22px;padding:24px;width:90%;max-width:340px;animation:dropIn .4s cubic-bezier(.34,1.56,.64,1);">' +
        '<div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:16px;">' +
          '<div>' +
            '<div style="font-family:\'Bebas Neue\';font-size:26px;letter-spacing:2px;">' + exName + '</div>' +
            '<div style="font-size:11px;color:var(--accent);letter-spacing:2px;font-family:\'Space Mono\';">' + muscle.toUpperCase() + '</div>' +
          '</div>' +
          '<button onclick="document.getElementById(\'demo-modal\').remove()" style="background:var(--bg);border:1px solid var(--border);border-radius:8px;padding:6px 12px;color:var(--muted);cursor:pointer;font-size:14px;">✕</button>' +
        '</div>' +
        '<div style="background:#000;border-radius:16px;overflow:hidden;border:1px solid rgba(255,107,43,.2);margin-bottom:16px;padding:10px;">' +
          '<div style="width:100%;height:200px;display:flex;align-items:center;justify-content:center;">' +
            (demo.gifUrl
              ? '<img src="' + demo.gifUrl + '" style="max-width:100%;max-height:100%;border-radius:8px;" />'
              : (demo.svgFn
                ? '<div class="ex-svg-demo">' + demo.svgFn() + '</div>'
                : '<div style="color:var(--muted);font-size:13px;text-align:center;">Animation<br>coming soon</div>')) +
          '</div>' +
        '</div>' +
        '<div style="display:flex;align-items:flex-start;gap:8px;padding:12px;background:rgba(255,107,43,.06);border:1px solid rgba(255,107,43,.15);border-radius:12px;">' +
          '<span style="font-size:18px;flex-shrink:0;">🦬</span>' +
          '<div style="font-size:12px;color:rgba(255,255,255,.8);line-height:1.5;">' + tip + '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(modal);
    modal.onclick = function(e){ if (e.target === modal) modal.remove(); };
  }


  /* ══════════════════════════════════════════════════
     ACTIVE WORKOUT RENDERING
  ══════════════════════════════════════════════════ */
  function renderActiveExercises() {
    var el = $('ex-list'); if (!el || !active) return;
    var user = FORGE.getUser(), prevMap = buildPrevMap(user.workouts || []);
    el.innerHTML = active.exercises.map(function(ex, ei) {
      var prev = prevMap[ex.id];
      var hasDemo = !!(EX_DEMOS[ex.id] && EX_DEMOS[ex.id].gifUrl);
      var restPref = getRestPref(ex.id);
      var isCollapsed = !!exCollapsed[ex.id];

      // Progressive overload suggestion
      var overloadLine = '';
      if (prev && parseFloat(prev.weight) > 0 && parseFloat(prev.reps) > 0) {
        var sugW = Math.round((parseFloat(prev.weight) + 2.5) * 10) / 10;
        overloadLine = '<div class="overload-hint">🦬 Last: ' + prev.weight + '×' + prev.reps + ' · Try <strong>' + sugW + '×' + prev.reps + '</strong></div>';
      }

      // Collapse summary line
      var doneSets = ex.sets.filter(function(s){ return s.done; });
      var doneVol = doneSets.reduce(function(s,x){ return s+(parseFloat(x.weight)||0)*(parseFloat(x.reps)||0); }, 0);
      var summaryText = doneSets.length + '/' + ex.sets.length + ' sets' + (doneVol > 0 ? ' · ' + doneVol.toLocaleString() + ' kg' : '');

      var sets = ex.sets.map(function(s, si) {
        var ph = prev ? prev.weight + '×' + prev.reps : '';
        return '<div class="set-row" id="sr-' + ei + '-' + si + '">' +
          '<div class="set-num">' + (si + 1) + '</div>' +
          '<div>' +
            '<input class="set-inp" type="number" placeholder="kg" value="' + s.weight + '" oninput="WORKOUT.updSet(' + ei + ',' + si + ',\'weight\',this.value)" />' +
            (ph ? '<div class="prev-hint">' + ph + '</div>' : '') +
          '</div>' +
          '<input class="set-inp" type="number" placeholder="reps" value="' + s.reps + '" oninput="WORKOUT.updSet(' + ei + ',' + si + ',\'reps\',this.value)" />' +
          '<button class="set-check' + (s.done ? ' done' : '') + '" onclick="WORKOUT.toggleSet(' + ei + ',' + si + ')">' + (s.done ? '✓' : '') + '</button>' +
        '</div>';
      }).join('');

      var restRow = '<div class="rest-pref-row">' +
        '<span class="rest-pref-label">⏱️ REST</span>' +
        [60, 90, 120, 180].map(function(sec) {
          var lbl = sec === 60 ? '60s' : sec === 90 ? '90s' : sec === 120 ? '2m' : '3m';
          return '<button class="rest-pref-btn' + (restPref === sec ? ' active' : '') + '" data-sec="' + sec + '" onclick="WORKOUT.saveRestPref(\'' + ex.id + '\',' + sec + ',' + ei + ')">' + lbl + '</button>';
        }).join('') +
      '</div>';

      return '<div class="ex-card' + (isCollapsed ? ' ex-card-collapsed' : '') + '" id="ec-' + ei + '">' +
        '<div class="ex-card-head">' +
          '<div>' +
            '<div class="ex-card-name">' + (ex.icon || '💪') + ' ' + ex.name + '</div>' +
            '<div class="ex-card-meta">' + ex.muscle + ' · ' + ex.equip + '</div>' +
            overloadLine +
          '</div>' +
          '<div class="ex-card-actions">' +
            (hasDemo ? '<button class="ex-card-btn" onclick="WORKOUT.showDemo(\'' + ex.id + '\',\'' + ex.name.replace(/'/g,"\\'") + '\')" title="Watch demo">▶</button>' : '') +
            '<button class="ex-card-btn ex-collapse-btn" onclick="WORKOUT.toggleExCollapse(\'' + ex.id + '\')" title="Collapse">' + (isCollapsed ? '＋' : '－') + '</button>' +
            '<button class="ex-card-btn" onclick="WORKOUT.removeEx(' + ei + ')" title="Remove">✕</button>' +
          '</div>' +
        '</div>' +
        (isCollapsed ?
          '<div class="ex-collapsed-summary">' + summaryText + '</div>' :
          '<div class="set-col-headers">' +
            '<div class="set-col-hd">SET</div>' +
            '<div class="set-col-hd">KG</div>' +
            '<div class="set-col-hd">REPS</div>' +
            '<div></div>' +
          '</div>' +
          sets +
          '<button class="btn-add-set" onclick="WORKOUT.addSet(' + ei + ')">+ Add Set</button>' +
          restRow
        ) +
      '</div>';
    }).join('');
    updateVolDisplay();
  }

  function buildPrevMap(wk) {
    var map = {};
    wk.filter(function(w){ return !w.isRevive; })
      .sort(function(a,b){ return new Date(a.date) - new Date(b.date); })
      .forEach(function(w) {
        (w.exercises || []).forEach(function(ex) {
          var done = (ex.sets || []).filter(function(s){ return s.done && s.weight && s.reps; });
          if (done.length) {
            var best = done.reduce(function(b,s){ return parseFloat(s.weight) > parseFloat(b.weight) ? s : b; });
            map[ex.id] = { weight: best.weight, reps: best.reps };
          }
        });
      });
    return map;
  }

  function updSet(ei, si, field, val) {
    if (!active) return;
    active.exercises[ei].sets[si][field] = val;
    updateVolDisplay();
  }

  function toggleSet(ei, si) {
    if (!active) return;
    var s = active.exercises[ei].sets[si];
    s.done = !s.done;
    var btn = document.querySelector('#sr-' + ei + '-' + si + ' .set-check');
    if (btn) { btn.classList.toggle('done', s.done); btn.textContent = s.done ? '✓' : ''; }
    if (s.done) {
      if (navigator.vibrate) navigator.vibrate(50);
      startRest(getRestPref(active.exercises[ei].id));
    }
    updateVolDisplay(); updateRexMsg();
  }

  function addSet(ei) {
    if (!active) return;
    var ex = active.exercises[ei], last = ex.sets[ex.sets.length - 1];
    ex.sets.push(makeSet(last && last.weight || '', last && last.reps || ''));
    renderActiveExercises();
    var newSi = ex.sets.length - 1;
    var newRow = document.getElementById('sr-' + ei + '-' + newSi);
    if (newRow) { var inp = newRow.querySelector('.set-inp[placeholder="kg"]'); if (inp) inp.focus(); }
  }

  function removeEx(ei) {
    if (!active) return;
    active.exercises.splice(ei, 1);
    renderActiveExercises();
  }

  function updateVolDisplay() {
    if (!active) return;
    var vol = 0;
    active.exercises.forEach(function(ex) {
      ex.sets.forEach(function(s) {
        if (s.done && s.weight && s.reps) vol += parseFloat(s.weight) * parseFloat(s.reps);
      });
    });
    active._vol = vol;
    var el = $('aw-vol'); if (el) el.textContent = (vol > 0 ? vol.toLocaleString() : 0) + ' kg';
  }

  function startRest(sec) {
    clearInterval(restInterval);
    var bar = $('rest-bar'), disp = $('rest-time'), fill = $('rest-fill');
    if (!bar) return;
    bar.classList.remove('hidden');
    var rem = sec; fill.style.width = '100%'; disp.textContent = rem;
    restInterval = setInterval(function() {
      rem--;
      if (disp) disp.textContent = rem;
      if (fill) fill.style.width = (rem / sec * 100) + '%';
      if (rem <= 0) {
        clearInterval(restInterval);
        bar.classList.add('hidden');
        FORGE.toast('Rest over! Next set 💪', 'ok');
      }
    }, 1000);
  }

  function skipRest() { clearInterval(restInterval); var bar = $('rest-bar'); if (bar) bar.classList.add('hidden'); }

  var rexMsgs = [
    'Let\'s get it. First set — make it count.',
    'Stay tight. Every rep is data.',
    'Mind-muscle connection. Feel it.',
    'Progressive overload. More than last time.',
    'You don\'t feel like it? Good. Do it anyway.',
    'Consistency beats intensity every time.',
    'Every rep logged is a rep that counts. 🔥'
  ];

  function updateRexMsg() {
    var el = $('aw-rex-msg'); if (!el || !active) return;
    var done = active.exercises.reduce(function(s,ex){ return s + ex.sets.filter(function(x){ return x.done; }).length; }, 0);
    el.textContent = done === 0 ? rexMsgs[0] : rexMsgs[Math.min(done, rexMsgs.length - 1)];
  }

  /* ══════════════════════════════════════════════════
     FINISH WORKOUT
  ══════════════════════════════════════════════════ */
  function finish() {
    if (!active) return;
    var total = active.exercises.reduce(function(s,ex){ return s + ex.sets.filter(function(x){ return x.done; }).length; }, 0);
    if (total === 0 && !confirm('No sets logged. Finish anyway?')) return;
    clearInterval(workoutInterval); clearInterval(restInterval);
    var dur = Math.floor((Date.now() - active.startTime) / 1000);
    var vol = active._vol || 0;
    var entry = {
      id: Date.now(),
      date: new Date().toISOString(),
      name: active.name,
      exercises: active.exercises.map(function(ex) {
        return { id:ex.id, name:ex.name, muscle:ex.muscle, sets:ex.sets.filter(function(s){ return s.done; }) };
      }),
      totalVolume: vol,
      duration: dur,
      notes: ($('aw-notes') && $('aw-notes').value) || ''
    };
    var user = FORGE.getUser();
    if (!user.workouts) user.workouts = [];
    user.workouts.push(entry);
    var today = new Date().toISOString().slice(0,10);
    var prevWk = user.workouts.slice(-2,-1)[0];
    var prevDay = prevWk && prevWk.date ? prevWk.date.slice(0,10) : null;
    var yest = new Date(Date.now() - 86400000).toISOString().slice(0,10);
    if (prevDay === today) { /* same day */ }
    else if (prevDay === yest || !prevDay) { user.streak = (user.streak || 0) + 1; }
    else { user.streak = 1; }
    FORGE.saveUser(user);
    lastCompletedEntry = entry;
    showComplete(entry, user);
  }

  function showComplete(entry, user) {
    $('active-workout-overlay').classList.add('hidden');
    var modal = $('complete-modal'); modal.classList.remove('hidden');
    var dur = Math.floor((entry.duration || 0) / 60);
    var sets = entry.exercises.reduce(function(s,e){ return s + (e.sets && e.sets.length || 0); }, 0);
    var prevMap = buildPrevMap(user.workouts.slice(0,-1));
    var prs = 0;
    entry.exercises.forEach(function(ex) {
      var prev = prevMap[ex.id];
      var best = (ex.sets||[]).reduce(function(b,s){ return parseFloat(s.weight||0) > parseFloat(b.weight||0) ? s : b; }, {weight:0});
      if (prev && parseFloat(best.weight) > parseFloat(prev.weight)) prs++;
    });
    $('complete-emoji').textContent = prs > 0 ? '🏆' : user.streak >= 7 ? '🔥' : '💪';
    $('complete-sub').textContent = prs > 0 ? prs + ' PR' + (prs > 1 ? 's' : '') + ' this session!' : user.streak > 1 ? user.streak + '-day streak!' : 'Logged and saved.';
    $('complete-stats').innerHTML =
      '<div class="cs-box"><div class="cs-val">' + dur + 'm</div><div class="cs-label">Duration</div></div>' +
      '<div class="cs-box"><div class="cs-val">' + entry.totalVolume.toLocaleString() + '</div><div class="cs-label">kg Vol</div></div>' +
      '<div class="cs-box"><div class="cs-val">' + sets + '</div><div class="cs-label">Sets</div></div>';
    active = null;
    if (prs > 0) setTimeout(fireConfetti, 200);
    GAMIFY.onWorkoutComplete(user, entry, prs);
  }

  function toggleExCollapse(exId) {
    exCollapsed[exId] = !exCollapsed[exId];
    renderActiveExercises();
  }

  function fireConfetti() {
    var colors = ['#FF6B2B','#FF9A5C','#FFD700','#00E5FF','#B388FF','#69FF47'];
    var container = document.createElement('div');
    container.className = 'confetti-container';
    container.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:9999;overflow:hidden;';
    for (var i = 0; i < 60; i++) {
      var piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.cssText =
        'position:absolute;' +
        'width:' + (6 + Math.random() * 6) + 'px;' +
        'height:' + (6 + Math.random() * 6) + 'px;' +
        'background:' + colors[Math.floor(Math.random() * colors.length)] + ';' +
        'left:' + Math.random() * 100 + '%;' +
        'top:-12px;' +
        'border-radius:' + (Math.random() > 0.5 ? '50%' : '2px') + ';' +
        'opacity:' + (0.7 + Math.random() * 0.3) + ';' +
        'animation:confettiFall ' + (1.8 + Math.random() * 1.6) + 's ' + (Math.random() * 0.6) + 's ease-in forwards;' +
        'transform:rotate(' + Math.random() * 360 + 'deg);';
      container.appendChild(piece);
    }
    document.body.appendChild(container);
    setTimeout(function() { if (container.parentNode) container.parentNode.removeChild(container); }, 3500);
  }

  function closeComplete() {
    $('complete-modal').classList.add('hidden');
    FORGE.goTab('home');
  }

  function discard() {
    if (!confirm('Discard workout? Nothing will be saved.')) return;
    clearInterval(workoutInterval); clearInterval(restInterval);
    active = null;
    $('active-workout-overlay').classList.add('hidden');
    GAMIFY.onDiscard(FORGE.getUser());
  }

  /* ══════════════════════════════════════════════════
     EXERCISE PICKER
  ══════════════════════════════════════════════════ */
  function openPicker() {
    $('picker-modal').classList.remove('hidden');
    $('picker-search').value = '';
    muscleFilter = 'All';
    renderChips(); renderPickerList('', 'All');
  }
  function closePicker(e) { if (!e || e.target === $('picker-modal')) $('picker-modal').classList.add('hidden'); }

  function renderChips() {
    var muscles = ['All','Chest','Back','Shoulders','Legs','Arms','Core'];
    $('muscle-chips').innerHTML = muscles.map(function(m) {
      return '<button class="chip' + (m === muscleFilter ? ' active' : '') + '" onclick="WORKOUT.setFilter(\'' + m + '\')">' + m + '</button>';
    }).join('');
  }
  function setFilter(m) { muscleFilter = m; renderChips(); renderPickerList($('picker-search').value || '', m); }
  function filterEx(q) { renderPickerList(q, muscleFilter); }

  function renderPickerList(q, muscle) {
    var user = FORGE.getUser(), rec = getRecovery(user);
    var list = FORGE.EX.filter(function(e) {
      return (muscle === 'All' || e.muscle === muscle) && (!q || e.name.toLowerCase().includes(q.toLowerCase()));
    });
    var el = $('picker-list'); if (!el) return;
    if (!list.length) { el.innerHTML = '<div style="text-align:center;padding:24px;color:var(--muted);">No exercises found.</div>'; return; }
    el.innerHTML = list.map(function(ex) {
      var p = Math.round(rec[ex.muscle] || 100);
      var hasDemo = !!(EX_DEMOS[ex.id] && EX_DEMOS[ex.id].gifUrl);
      return '<div class="picker-item">' +
        '<div class="picker-item-icon" style="' + (hasDemo ? 'cursor:pointer;' : '') + '" ' +
          (hasDemo ? 'onclick="WORKOUT.showDemo(\'' + ex.id + '\',\'' + ex.name.replace(/'/g,"\\'") + '\')" title="Watch demo"' : '') + '>' +
          ex.icon + (hasDemo ? '<div style="font-size:8px;text-align:center;color:var(--accent);">▶</div>' : '') +
        '</div>' +
        '<div onclick="WORKOUT.addExFromPicker(\'' + ex.id + '\')" style="flex:1;cursor:pointer;">' +
          '<div class="picker-item-name">' + ex.name + '</div>' +
          '<div class="picker-item-sub">' + ex.muscle + ' · ' + ex.equip + '</div>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:8px;">' +
          (hasDemo ? '<button onclick="WORKOUT.showDemo(\'' + ex.id + '\',\'' + ex.name.replace(/'/g,"\\'") + '\')" style="background:rgba(255,107,43,.1);border:1px solid rgba(255,107,43,.25);border-radius:6px;padding:4px 8px;color:var(--accent);font-size:10px;font-weight:700;cursor:pointer;">▶ Demo</button>' : '') +
          '<div class="picker-item-rec" style="color:' + recColor(p) + '">' + (p >= 70 ? '✓' : p + '%') + '</div>' +
        '</div>' +
      '</div>';
    }).join('');
  }

  function addExFromPicker(id) {
    var ex = FORGE.EX.find(function(e){ return e.id === id; });
    if (!ex || !active) return;
    active.exercises.push(makeActiveEx(ex));
    renderActiveExercises();
    $('picker-modal').classList.add('hidden');
    FORGE.toast(ex.name + ' added!');
  }

  /* ══════════════════════════════════════════════════
     HISTORY
  ══════════════════════════════════════════════════ */
  function openHistory() {
    var user = FORGE.getUser();
    var wk = (user.workouts || []).filter(function(w){ return !w.isRevive; }).slice().reverse();
    var el = $('wk-panel-inner'); if (!el) return;
    el.innerHTML =
      '<div style="display:flex;align-items:center;gap:12px;margin-bottom:20px;">' +
        '<button onclick="WORKOUT.renderPanel()" style="background:var(--card);border:1px solid var(--border);border-radius:10px;padding:8px 12px;color:var(--muted);cursor:pointer;">←</button>' +
        '<div style="font-family:\'Bebas Neue\';font-size:30px;letter-spacing:2px;">HISTORY</div>' +
      '</div>' +
      (wk.length
        ? wk.map(function(w) {
            var d = new Date(w.date), dur = Math.floor((w.duration || 0) / 60);
            var muscles = [...new Set((w.exercises||[]).map(function(e){ return e.muscle; }))].slice(0,3).join(', ');
            return '<div class="history-item" onclick="WORKOUT.showDetail(\'' + w.id + '\')">' +
              '<div class="hi-row">' +
                '<div><div class="hi-name">' + w.name + '</div><div class="hi-date">' + d.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'}) + '</div></div>' +
                '<div style="text-align:right;"><div class="hi-vol">' + ((w.totalVolume||0).toLocaleString()) + ' kg</div><div class="hi-dur">' + dur + 'm</div></div>' +
              '</div>' +
              '<div class="hi-tags">' + ((w.exercises||[]).slice(0,4).map(function(e){ return '<span class="hi-tag">' + e.name + '</span>'; }).join('')) + (w.exercises && w.exercises.length > 4 ? '<span class="hi-tag">+' + (w.exercises.length-4) + ' more</span>' : '') + '</div>' +
              (muscles ? '<div class="hi-muscles">' + muscles + '</div>' : '') +
              '<button onclick="event.stopPropagation();SHARE && SHARE.openCard(\'' + w.id + '\')" class="share-history-btn" style="margin-top:8px;">✦ Share</button>' +
            '</div>';
          }).join('')
        : '<div style="text-align:center;padding:40px;color:var(--muted);">No workouts logged yet.</div>'
      );
  }

  function showDetail(id) {
    var user = FORGE.getUser(), w = (user.workouts||[]).find(function(x){ return String(x.id) === String(id); });
    if (!w) return;
    var d = new Date(w.date), dur = Math.floor((w.duration||0)/60);
    var modal = document.createElement('div');
    modal.style.cssText = 'position:fixed;inset:0;background:var(--bg);z-index:250;overflow-y:auto;';
    modal.innerHTML =
      '<div style="max-width:680px;margin:0 auto;padding:52px 18px 80px;">' +
        '<div style="display:flex;gap:12px;align-items:center;margin-bottom:20px;">' +
          '<button onclick="this.closest(\'[style*=fixed]\').remove()" style="background:var(--card);border:1px solid var(--border);border-radius:10px;padding:8px 12px;color:var(--muted);cursor:pointer;">←</button>' +
          '<div>' +
            '<div style="font-family:\'Bebas Neue\';font-size:26px;letter-spacing:2px;">' + w.name.toUpperCase() + '</div>' +
            '<div style="font-size:12px;color:var(--muted);">' + d.toLocaleDateString('en-US',{weekday:'long',year:'numeric',month:'long',day:'numeric'}) + '</div>' +
          '</div>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:9px;margin-bottom:18px;">' +
          '<div class="cs-box"><div class="cs-val">' + dur + 'm</div><div class="cs-label">Duration</div></div>' +
          '<div class="cs-box"><div class="cs-val">' + ((w.totalVolume||0).toLocaleString()) + '</div><div class="cs-label">kg Vol</div></div>' +
          '<div class="cs-box"><div class="cs-val">' + ((w.exercises||[]).reduce(function(s,e){ return s+(e.sets&&e.sets.length||0);},0)) + '</div><div class="cs-label">Sets</div></div>' +
        '</div>' +
        (w.exercises||[]).map(function(ex) {
          return '<div class="card mb-2">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:9px;">' +
              '<div style="font-size:14px;font-weight:700;">' + ex.name + '</div>' +
              (EX_DEMOS[ex.id] ? '<button onclick="WORKOUT.showDemo(\'' + ex.id + '\',\'' + ex.name.replace(/'/g,"\\'") + '\')" style="background:rgba(255,107,43,.1);border:1px solid rgba(255,107,43,.25);border-radius:6px;padding:4px 10px;color:var(--accent);font-size:10px;font-weight:700;cursor:pointer;">▶ Demo</button>' : '') +
            '</div>' +
            (ex.sets||[]).map(function(s,i) {
              return '<div style="display:flex;gap:12px;font-size:13px;padding:6px 0;border-bottom:1px solid var(--border);">' +
                '<span style="color:var(--muted);width:52px;">Set ' + (i+1) + '</span>' +
                '<span style="font-family:\'Space Mono\';">' + (s.weight||0) + ' kg</span>' +
                '<span style="color:var(--muted);">×</span>' +
                '<span style="font-family:\'Space Mono\';">' + (s.reps||0) + ' reps</span>' +
              '</div>';
            }).join('') +
          '</div>';
        }).join('') +
        (w.notes ? '<div class="card"><div style="font-size:11px;color:var(--muted);letter-spacing:1px;text-transform:uppercase;margin-bottom:7px;">Notes</div><div style="font-size:13px;line-height:1.5;">' + w.notes + '</div></div>' : '') +
      '</div>';
    document.body.appendChild(modal);
  }

  /* ══════════════════════════════════════════════════
     ROUTINES CRUD
  ══════════════════════════════════════════════════ */
  function openRoutineModal() {
    $('routine-modal').classList.remove('hidden');
    $('routine-name').value = '';
    var list = $('routine-ex-list');
    list.innerHTML = FORGE.EX.map(function(ex) {
      return '<label style="display:flex;align-items:center;gap:10px;padding:10px 12px;border-bottom:1px solid var(--border);cursor:pointer;">' +
        '<input type="checkbox" value="' + ex.id + '" style="accent-color:var(--accent);width:16px;height:16px;">' +
        '<span style="font-size:13px;">' + ex.icon + ' ' + ex.name + '</span>' +
        '<span style="font-size:11px;color:var(--muted);margin-left:auto;">' + ex.muscle + '</span>' +
      '</label>';
    }).join('');
  }
  function closeRoutineModal(e) { if (!e || e.target === $('routine-modal')) $('routine-modal').classList.add('hidden'); }
  function saveRoutine() {
    var name = $('routine-name').value.trim();
    if (!name) { FORGE.toast('Enter a routine name', 'err'); return; }
    var checked = [...document.querySelectorAll('#routine-ex-list input:checked')].map(function(i){ return i.value; });
    if (!checked.length) { FORGE.toast('Select at least one exercise', 'err'); return; }
    var user = FORGE.getUser();
    if (!user.routines) user.routines = [];
    user.routines.push({ name:name, exercises:checked });
    FORGE.saveUser(user);
    $('routine-modal').classList.add('hidden');
    FORGE.toast('"' + name + '" saved! 💪');
    renderPanel(user);
  }
  function deleteRoutine(idx) {
    if (!confirm('Delete this routine?')) return;
    var user = FORGE.getUser();
    user.routines.splice(idx, 1);
    FORGE.saveUser(user);
    renderPanel(user);
    FORGE.toast('Routine deleted.', 'err');
  }

  /* ══════════════════════════════════════════════════
     SHARE CARD (inline fallback if share.js not loaded)
  ══════════════════════════════════════════════════ */
  function shareFromHistory(id) {
    if (typeof SHARE !== 'undefined') { SHARE.openCard(id); return; }
    FORGE.toast('Share feature loading…', 'info');
  }

  /* ══════════════════════════════════════════════════
     REST TIMER PREFERENCES
  ══════════════════════════════════════════════════ */
  function getRestPref(exId) {
    try { return JSON.parse(localStorage.getItem('forge_rest_prefs') || '{}')[exId] || 90; } catch(e) { return 90; }
  }
  function setRestPref(exId, sec) {
    try {
      var p = JSON.parse(localStorage.getItem('forge_rest_prefs') || '{}');
      p[exId] = sec; localStorage.setItem('forge_rest_prefs', JSON.stringify(p));
    } catch(e) {}
  }
  function saveRestPref(exId, sec, ei) {
    setRestPref(exId, sec);
    var card = document.getElementById('ec-' + ei); if (!card) return;
    card.querySelectorAll('.rest-pref-btn').forEach(function(btn) {
      btn.classList.toggle('active', parseInt(btn.getAttribute('data-sec')) === sec);
    });
  }

  /* ── PUBLIC API ── */
  return {
    renderPanel: renderPanel,
    startBlank: startBlank, startTemplate: startTemplate, startRoutine: startRoutine,
    updSet: updSet, toggleSet: toggleSet, addSet: addSet, removeEx: removeEx,
    skipRest: skipRest, finish: finish, closeComplete: closeComplete, discard: discard,
    openPicker: openPicker, closePicker: closePicker, filterEx: filterEx, setFilter: setFilter, addExFromPicker: addExFromPicker,
    openHistory: openHistory, showDetail: showDetail, shareFromHistory: shareFromHistory,
    openRoutineModal: openRoutineModal, closeRoutineModal: closeRoutineModal, saveRoutine: saveRoutine, deleteRoutine: deleteRoutine,
    openLibrary: openLibrary, addLibraryRoutine: addLibraryRoutine, previewAndStart: previewAndStart,
    showDemo: showDemo,
    saveRestPref: saveRestPref,
    toggleExCollapse: toggleExCollapse
  };
})();