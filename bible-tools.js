/* 365일 성경통독 공통 기능 (듣기 · 글자 크기 · 이전/다음 날 · 읽음 표시)
   통독 페이지(J001~J365), 통독표(TABLE365.html), 목록(index.html)이 이 파일 하나를 불러 씁니다.
   기능을 고칠 때는 이 파일만 고쳐서 올리면 모든 페이지에 적용됩니다. */
(function () {
  'use strict';
  var FILES = ["J001G0102.html", "J002G0305.html", "J003G0609.html", "J004G1011.html", "J005G1214.html", "J006G1517.html", "J007G1821.html", "J008G2224.html", "J009G2527.html", "J010G2830.html", "J011G3133.html", "J012G3436.html", "J013G3738.html", "J014G3941.html", "J015G4244.html", "J016G4547.html", "J017G4850.html", "J018E0102.html", "J019E0304.html", "J020E0507.html", "J021E0810.html", "J022E1113.html", "J023E1415.html", "J024E1618.html", "J025E1920.html", "J026E2123.html", "J027E2427.html", "J028E2829.html", "J029E3031.html", "J030E3234.html", "J031E3538.html", "J032E3940.html", "J033R0105.html", "J034R0607.html", "J035R0810.html", "J036R1113.html", "J037R1415.html", "J038R1617.html", "J039R1820.html", "J040R2122.html", "J041R2325.html", "J042R2627.html", "J043N0102.html", "J044N0304.html", "J045N0506.html", "J046N0708.html", "J047N0910.html", "J048N1012.html", "J049N1314.html", "J050N1517.html", "J051N1819.html", "J052N2021.html", "J053N2225.html", "J054N2627.html", "J055N2830.html", "J056N3132.html", "J057N3336.html", "J058D0102.html", "J059D0304.html", "J060D0506.html", "J061D0709.html", "J062D1011.html", "J063D1214.html", "J064D1517.html", "J065D1821.html", "J066D2226.html", "J067D2728.html", "J068D2930.html", "J069D3132.html", "J070D3334.html", "J071J0102.html", "J072J0305.html", "J073J0608.html", "J074J0912.html", "J075J1317.html", "J076J1819.html", "J077J2022.html", "J078J2324.html", "J079J0102.html", "J080J0205.html", "J081J0607.html", "J082J0809.html", "J083J1012.html", "J084J1316.html", "J085J1718.html", "J086J1921.html", "J087R0104.html", "J088S0103.html", "J089S0407.html", "J090S0810.html", "J091S1112.html", "J092S1314.html", "J093S1516.html", "J094S1718.html", "J095S1900.html", "J096S2021.html", "J097S2200.html", "J098S2324.html", "J099S2526.html", "J100S2731.html", "J101S0102.html", "J102S0305.html", "J103S0506.html", "J104S0710.html", "J105S1112.html", "J106S1314.html", "J107S1500.html", "J108S1617.html", "J109S1820.html", "J110S2122.html", "J111S2324.html", "J112K0102.html", "J113K0304.html", "J114K0507.html", "J115K0800.html", "J116K0910.html", "J117P0105.html", "J118P0609.html", "J119P1015.html", "J120P1620.html", "J121P2124.html", "J122P2529.html", "J123P3031.html", "J124S0104.html", "J125S0508.html", "J126K1100.html", "J127E0103.html", "J128E0407.html", "J129E0812.html", "J130J0103.html", "J131J0407.html", "J132J0810.html", "J133J1114.html", "J134J1517.html", "J135J1819.html", "J136J2021.html", "J137J2224.html", "J138J2531.html", "J139J3237.html", "J140J3842.html", "J141P0109.html", "J142P1018.html", "J143P1927.html", "J144P2833.html", "J145P3541.html", "J146P4253.html", "J147P5566.html", "J148P6772.html", "J149P7378.html", "J150P7985.html", "J151P8689.html", "J152P91102.html", "J153P103106.html", "J154P107118.html", "J155P119.html", "J156P120134.html", "J157P135142.html", "J158P143150.html", "J159K1214.html", "J160K1516.html", "J161K1617.html", "J162K1819.html", "J163K2022.html", "J164K0102.html", "J165K0305.html", "J166K0608.html", "J167K0910.html", "J168K1114.html", "J169A0105.html", "J170A0609.html", "J171H0104.html", "J172H0509.html", "J173H1014.html", "J174J0104.html", "J175K1516.html", "J176K1718.html", "J177I0103.html", "J178I0407.html", "J179I0812.html", "J180I1317.html", "J181I1820.html", "J182I2124.html", "J183I2529.html", "J184I3035.html", "J185I3600.html", "J186I3700.html", "J187I3839.html", "J188I4042.html", "J189I4345.html", "J190I4650.html", "J191I5155.html", "J192I5659.html", "J193I6063.html", "J194I6466.html", "J195M0103.html", "J196M0407.html", "J197K2123.html", "J198S0103.html", "J199H0103.html", "J200N0103.html", "J201J0103.html", "J202J0103.html", "J203J0406.html", "J204J0709.html", "J205J1013.html", "J206J1416.html", "J207J1720.html", "J208J2123.html", "J209J2425.html", "J210J2628.html", "J211J2931.html", "J212J3233.html", "J213J3436.html", "J214J3738.html", "J215J3941.html", "J216J4245.html", "J217J4648.html", "J218J4950.html", "J219J5152.html", "J220J0102.html", "J221J0305.html", "J222O0100.html", "J223C0103.html", "J224C0405.html", "J225C0609.html", "J226C1012.html", "J227C1316.html", "J228C1720.html", "J229C2122.html", "J230C2326.html", "J231C2729.html", "J232C0104.html", "J233C0507.html", "J234C0809.html", "J235C1013.html", "J236C1417.html", "J237C1822.html", "J238C2325.html", "J239C2628.html", "J240C2931.html", "J241C3233.html", "J242C3436.html", "J243E0103.html", "J244E0407.html", "J245E0811.html", "J246E1214.html", "J247E1517.html", "J248E1820.html", "J249E2122.html", "J250E2324.html", "J251E2528.html", "J252E2932.html", "J253E3335.html", "J254E3637.html", "J255E3839.html", "J256E4041.html", "J257E4243.html", "J258E4446.html", "J259E4748.html", "J260D0102.html", "J261D0304.html", "J262D0506.html", "J263D0709.html", "J264D1012.html", "J265E0102.html", "J266E0304.html", "J267H0102.html", "J268Z0106.html", "J269Z0710.html", "J270Z1114.html", "J271E0506.html", "J272E0105.html", "J273E0610.html", "J274E0708.html", "J275E0910.html", "J276N0103.html", "J277N0407.html", "J278N0810.html", "J279N1113.html", "J280M0104.html", "J281M0104.html", "J282M0507.html", "J283M0810.html", "J284M1113.html", "J285M1416.html", "J286M1720.html", "J287M2123.html", "J288M2425.html", "J289M2628.html", "J290M0103.html", "J291M0406.html", "J292M0708.html", "J293M0910.html", "J294M1113.html", "J295M1416.html", "J296L0102.html", "J297L0304.html", "J298L0506.html", "J299L0708.html", "J300L0910.html", "J301L1113.html", "J302L1416.html", "J303L1718.html", "J304L1920.html", "J305L2122.html", "J306L2324.html", "J307J0103.html", "J308J0406.html", "J309J0708.html", "J310J0911.html", "J311J1213.html", "J312J1415.html", "J313J1617.html", "J314J1819.html", "J315J2021.html", "J316A0102.html", "J317A0305.html", "J318A0609.html", "J319A1012.html", "J320A1315.html", "J321A1518.html", "J322D0105.html", "J323D0103.html", "J324G0103.html", "J325G0406.html", "J326A1819.html", "J327C0104.html", "J328C0508.html", "J329C0911.html", "J330C1214.html", "J331C1516.html", "J332C0104.html", "J333C0509.html", "J334C1013.html", "J335R0103.html", "J336R0407.html", "J337R0811.html", "J338R1214.html", "J339R1516.html", "J340A2023.html", "J341A2426.html", "J342A2728.html", "J343E0103.html", "J344E0406.html", "J345B0104.html", "J346G0104.html", "J347B0100.html", "J348D0106.html", "J349D0103.html", "J350D0104.html", "J351H0104.html", "J352H0510.html", "J353H1113.html", "J354J0105.html", "J355P0105.html", "J356P0103.html", "J357Y0101.html", "J358J0105.html", "J359J0101.html", "J360R0103.html", "J361R0407.html", "J362R0811.html", "J363R1215.html", "J364R1618.html", "J365R1921.html"];
  /* ---------- 화면 모양 ---------- */
  var css = [
    '.bt-font{position:fixed;left:14px;bottom:16px;z-index:9999;display:flex;align-items:center;gap:4px;background:#fff;border:1px solid #cbd5e0;border-radius:30px;padding:4px;box-shadow:0 4px 12px rgba(0,0,0,.18);font-family:"Nanum Gothic","Malgun Gothic",sans-serif}',
    '.bt-font button{border:none;background:#edf2f7;color:#1a365d;font-weight:800;font-size:18px;width:48px;height:40px;border-radius:22px;cursor:pointer;font-family:inherit;line-height:1}',
    '.bt-font button small{font-size:14px;margin-left:1px}',
    '.bt-font span{font-size:13px;color:#4a5568;min-width:40px;text-align:center}',
    '.bt-listen{display:inline-block;margin-left:10px;padding:3px 14px;font-size:16px;line-height:1.6;border-radius:20px;border:1px solid #3182ce;background:#ebf8ff;color:#2b6cb0;cursor:pointer;vertical-align:middle;font-family:inherit;font-weight:700;text-decoration:none;white-space:nowrap}',
    '.bt-listen.on{background:#3182ce;color:#fff}',
    '.bt-bar{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:8px;margin:0 0 22px}',
    '.bt-bar .bt-listen{margin:0;font-size:17px;padding:6px 18px}',
    '.bt-bar .bt-rate{border-color:#a0aec0;background:#f7fafc;color:#2d3748}',
    '.verse.bt-now{background:#fefcbf;border-radius:6px;box-shadow:0 0 0 4px #fefcbf}',
    'body{padding-bottom:80px}',
    '.bt-nav{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:0 0 26px;font-family:"Nanum Gothic","Malgun Gothic",sans-serif}',
    '.bt-nav a{text-align:center;padding:9px 6px;border-radius:10px;background:#edf2f7;color:#1a365d;font-weight:800;font-size:16px;text-decoration:none;border:1px solid #cbd5e0;white-space:nowrap}',
    '@media (max-width:560px){.bt-nav{grid-template-columns:1fr 1fr}.bt-nav a.mid{order:2}}',
    '.bt-nav a.off{visibility:hidden}',
    '.bt-nav a.mid{background:#fff}',
    '.bt-nav-bottom{margin:30px 0 10px}',
    '.bt-read{display:block;margin:22px auto 6px;padding:12px 26px;font-size:19px;font-weight:800;border-radius:30px;border:2px solid #38a169;background:#fff;color:#2f855a;cursor:pointer;font-family:inherit}',
    '.bt-read.on{background:#38a169;color:#fff}',
    '.bt-badge{display:inline-block;margin-left:8px;padding:1px 9px;border-radius:12px;background:#38a169;color:#fff;font-size:13px;font-weight:800;vertical-align:middle}',
    '.bt-hl{outline:3px solid #f6ad55;border-radius:8px}',
    '.bt-prog{text-align:center;font-weight:800;color:#2f855a;margin:-4px 0 12px}'
  ].join('\n');
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  /* ---------- 읽음 표시 저장소 (이 기기에만 저장) ---------- */
  var RKEY_READ = 'bible-read';
  function getRead() { try { return JSON.parse(localStorage.getItem(RKEY_READ) || '[]'); } catch (e) { return []; } }
  function isRead(n) { return getRead().indexOf(n) >= 0; }
  function setRead(n, on) {
    var a = getRead().filter(function (x) { return x !== n; });
    if (on) a.push(n);
    try { localStorage.setItem(RKEY_READ, JSON.stringify(a)); } catch (e) {}
  }
  function dayOf(href) {
    var m = /J(\d{3})[^\/]*\.html/.exec(href || '');
    return m ? parseInt(m[1], 10) : 0;
  }
  function todayNo() {                       // 오늘 날짜의 통독 번호 (1월 1일 = 1)
    var t = new Date(), y = t.getFullYear();
    var n = Math.floor((new Date(y, t.getMonth(), t.getDate()) - new Date(y, 0, 1)) / 864e5) + 1;
    var leap = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
    if (leap && n > 59) n -= 1;               // 윤년 2월 29일은 2월 28일과 같은 날로
    return Math.min(n, 365);
  }
  var isIndex = !document.querySelector('.bible-section') && document.body.getAttribute('data-page') !== 'table365';
  var isTable = document.body.getAttribute('data-page') === 'table365';

  /* ---------- 목록(index) ---------- */
  if (isIndex) {
    var links = document.querySelectorAll('a[href*="J"]');
    var cnt = 0;
    links.forEach(function (a) {
      var n = dayOf(a.getAttribute('href'));
      if (!n || !/^\.?\/?J\d{3}/.test(a.getAttribute('href'))) return;
      a.id = a.id || ('J' + ('00' + n).slice(-3));
      if (isRead(n)) { var b = document.createElement('span'); b.className = 'bt-badge'; b.textContent = '✔ 읽음'; a.appendChild(b); cnt++; }
    });
    var st0 = document.createElement('style');
    st0.textContent = '.bt-badge{display:inline-block;margin-left:8px;padding:1px 9px;border-radius:12px;background:#38a169;color:#fff;font-size:13px;font-weight:800;vertical-align:middle}.bt-hl{outline:3px solid #f6ad55;border-radius:6px}.bt-prog{text-align:center;font-weight:800;color:#2f855a;margin:0 0 12px}';
    document.head.appendChild(st0);
    if (cnt) {
      var tbl = document.querySelector('.bt-table-link');
      var pg = document.createElement('p'); pg.className = 'bt-prog';
      pg.textContent = '✔ 지금까지 ' + cnt + '일 읽었습니다 (365일 중)';
      if (tbl) tbl.parentNode.insertBefore(pg, tbl); 
    }
    // 통독 페이지의 [목록]에서 돌아오면 그날이 있는 구간을 펼쳐 줍니다
    var h = location.hash && document.getElementById(location.hash.slice(1));
    if (h) {
      var det = h.closest('details'); if (det) det.open = true;
      var li = h.closest('li') || h;
      li.classList.add('bt-hl');
      setTimeout(function () { li.scrollIntoView({ block: 'center' }); }, 50);
    }
    return;
  }

  /* ---------- 글자 크기 (기기에 저장되어 다음에도 유지) ---------- */
  var box = document.querySelector('.container') || document.body;
  var LV = [0.85, 1, 1.15, 1.3, 1.5], KEY = 'bible-font';
  var lv = 1;
  try { lv = parseInt(localStorage.getItem(KEY) || '1', 10); } catch (e) {}
  if (!(lv >= 0 && lv < LV.length)) lv = 1;
  var fc = document.createElement('div');
  fc.className = 'bt-font';
  fc.setAttribute('aria-label', '글자 크기');
  fc.innerHTML = '<button type="button" aria-label="글자 작게">가<small>−</small></button>' +
                 '<span>100%</span>' +
                 '<button type="button" aria-label="글자 크게">가<small>+</small></button>';
  document.body.appendChild(fc);
  var lvText = fc.querySelector('span');
  function applyFont() {
    box.style.zoom = LV[lv];
    lvText.textContent = Math.round(LV[lv] * 100) + '%';
  }
  function fontStep(d) {
    lv = Math.max(0, Math.min(LV.length - 1, lv + d));
    try { localStorage.setItem(KEY, lv); } catch (e) {}
    applyFont();
  }
  fc.querySelectorAll('button')[0].onclick = function () { fontStep(-1); };
  fc.querySelectorAll('button')[1].onclick = function () { fontStep(1); };
  applyFont();

  /* ---------- 통독표 ---------- */
  if (isTable) {
    function prog() {
      var c = getRead().length, p = document.getElementById('btProgress');
      if (p) p.textContent = c ? '✔ 지금까지 ' + c + '일 읽었습니다 (365일 중)' : '';
    }
    document.querySelectorAll('.bt-ck').forEach(function (b) {
      var n = parseInt(b.getAttribute('data-n'), 10);
      if (isRead(n)) b.classList.add('on');
      b.onclick = function () { var on = !b.classList.contains('on'); b.classList.toggle('on', on); setRead(n, on); prog(); };
    });
    prog();
    var tr = document.getElementById('d' + ('00' + todayNo()).slice(-3));
    if (tr) tr.classList.add('today');
    var tg = location.hash && document.getElementById(location.hash.slice(1));
    if (tg) { tg.classList.add('target'); setTimeout(function () { tg.scrollIntoView({ block: 'center' }); }, 50); }
    else if (tr) { setTimeout(function () { tr.scrollIntoView({ block: 'center' }); }, 50); }
    return;
  }

  /* ---------- 이전 날 / 다음 날 / 목록 ---------- */
  var me = dayOf(location.pathname);
  var three = ('00' + me).slice(-3);
  function navBar(cls) {
    var d = document.createElement('div');
    d.className = 'bt-nav' + (cls ? ' ' + cls : '');
    var prev = me > 1 ? FILES[me - 2] : null, next = me && me < 365 ? FILES[me] : null;
    d.innerHTML =
      '<a class="' + (prev ? '' : 'off') + '" href="' + (prev || '#') + '">◀ 이전 날</a>' +
      '<a class="mid" href="TABLE365.html#d' + three + '">📅 통독표</a>' +
      '<a class="mid" href="index.html#J' + three + '">☰ 목록</a>' +
      '<a class="' + (next ? '' : 'off') + '" href="' + (next || '#') + '">다음 날 ▶</a>';
    return d;
  }
  if (me) {
    var hdr = document.querySelector('.header-section');
    if (hdr) hdr.parentNode.insertBefore(navBar(), hdr.nextSibling);
    var foot = document.querySelector('.footer');
    if (foot) foot.parentNode.insertBefore(navBar('bt-nav-bottom'), foot);
  }

  /* ---------- 성경 듣기 (기기의 음성 읽기 기능 사용) ---------- */
  var sec = document.querySelector('.bible-section');
  if (!sec) return;

  // 장별로 절 묶기: chapter-title 다음에 오는 verse 들
  var groups = [], cur = null;
  sec.querySelectorAll('.chapter-title, .verse').forEach(function (el) {
    if (el.classList.contains('chapter-title')) {
      cur = { title: el, verses: [] };
      groups.push(cur);
    } else if (cur) {
      cur.verses.push(el);
    }
  });
  if (!groups.length) return;

  var synth = window.speechSynthesis;
  var RATES = [0.8, 0.95, 1.1, 1.3], RKEY = 'bible-rate';
  var ri = 1;
  try { ri = parseInt(localStorage.getItem(RKEY) || '1', 10); } catch (e) {}
  if (!(ri >= 0 && ri < RATES.length)) ri = 1;
  var playing = null;   // 지금 눌려 있는 단추

  function verseText(v) {
    var c = v.cloneNode(true);
    var n = c.querySelector('.verse-num');
    if (n) n.remove();
    return c.textContent.replace(/\s+/g, ' ').trim();
  }
  function chapterName(g) {
    var c = g.title.cloneNode(true);
    c.querySelectorAll('button').forEach(function (b) { b.remove(); });
    return c.textContent.replace(/\(.*?\)/g, '').replace(/\s+/g, ' ').trim();
  }
  function clearNow() {
    document.querySelectorAll('.verse.bt-now').forEach(function (v) { v.classList.remove('bt-now'); });
  }
  function reset() {
    if (synth) synth.cancel();
    clearNow();
    document.querySelectorAll('.bt-listen.on').forEach(function (b) {
      b.classList.remove('on');
      b.textContent = b.dataset.label;
    });
    playing = null;
  }
  function play(btn, list) {
    if (!synth) { alert('이 기기에서는 음성 읽기를 지원하지 않습니다.'); return; }
    var again = (playing === btn);
    reset();
    if (again) return;                      // 같은 단추를 다시 누르면 멈춤
    playing = btn;
    btn.classList.add('on');
    btn.textContent = '⏹ 멈춤';
    var items = [];
    list.forEach(function (g) {
      items.push({ text: chapterName(g), el: null });
      g.verses.forEach(function (v) {
        var t = verseText(v);
        if (t && t !== '(없음)') items.push({ text: t, el: v });
      });
    });
    // 단추를 누른 순간에 모두 예약해야 아이폰에서도 끊기지 않습니다
    items.forEach(function (it, i) {
      var u = new SpeechSynthesisUtterance(it.text);
      u.lang = 'ko-KR';
      u.rate = RATES[ri];
      u.onstart = function () {
        if (playing !== btn) return;
        clearNow();
        if (it.el) {
          it.el.classList.add('bt-now');
          var r = it.el.getBoundingClientRect();
          if (r.top < 80 || r.bottom > window.innerHeight - 90) {
            it.el.scrollIntoView({ block: 'center', behavior: 'smooth' });
          }
        }
      };
      if (i === items.length - 1) {
        u.onend = function () { if (playing === btn) reset(); };
      }
      synth.speak(u);
    });
  }
  function makeBtn(label, cls) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'bt-listen' + (cls ? ' ' + cls : '');
    b.dataset.label = label;
    b.textContent = label;
    return b;
  }

  // 장마다 [듣기]
  groups.forEach(function (g) {
    var b = makeBtn('🔊 듣기');
    b.onclick = function () { play(b, [g]); };
    g.title.appendChild(b);
  });

  // 본문 맨 위: [전체 듣기] [속도]
  var bar = document.createElement('div');
  bar.className = 'bt-bar';
  var all = makeBtn('🔊 오늘 본문 전체 듣기');
  all.onclick = function () { play(all, groups); };
  var rate = makeBtn('', 'bt-rate');
  function rateLabel() {
    var names = ['느리게', '보통', '조금 빠르게', '빠르게'];
    rate.dataset.label = '속도: ' + names[ri];
    rate.textContent = rate.dataset.label;
  }
  rate.onclick = function () {
    ri = (ri + 1) % RATES.length;
    try { localStorage.setItem(RKEY, ri); } catch (e) {}
    rateLabel();
    if (playing) reset();                    // 바뀐 속도는 다음 듣기부터
  };
  rateLabel();
  bar.appendChild(all);
  bar.appendChild(rate);
  var head = sec.querySelector('.bible-main-title');
  if (head && head.nextSibling) sec.insertBefore(bar, head.nextSibling);
  else sec.insertBefore(bar, sec.firstChild);

  // 본문 끝: [오늘 통독 완료] 읽음 표시
  if (me) {
    var rb = document.createElement('button');
    rb.type = 'button'; rb.className = 'bt-read';
    function rbLabel() {
      var on = isRead(me);
      rb.classList.toggle('on', on);
      rb.textContent = on ? '✅ ' + three + '일 통독 완료 (취소하려면 누르세요)' : '✔ ' + three + '일 통독 완료 표시하기';
    }
    rb.onclick = function () { setRead(me, !isRead(me)); rbLabel(); };
    rbLabel();
    sec.appendChild(rb);
  }

  // 페이지를 떠나면 읽기 멈춤
  window.addEventListener('pagehide', function () { if (synth) synth.cancel(); });
})();
