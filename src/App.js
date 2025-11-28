<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>WeSoughtIt — Search</title>
  <meta name="description" content="Fast local search — sponsored & related results. Mobile-first."/>
  <style>
    :root{
      --bg:#0f1720; --card:#111827; --muted:#9ca3af; --accent:#22c55e; --tile:#a8ff2b;
      --glass: rgba(255,255,255,0.03);
    }
    *{box-sizing:border-box}
    html,body{height:100%}
    body{
      margin:0; background:var(--bg); color:#e6eef6; font-family:Inter, system-ui, Arial, sans-serif;
      -webkit-font-smoothing:antialiased; -moz-osx-font-smoothing:grayscale;
      display:flex; align-items:flex-start; justify-content:center; padding:18px;
    }
    .wrap{width:100%; max-width:420px;}
    .card{background:linear-gradient(180deg,var(--card), #0b1220); border-radius:12px; overflow:hidden; box-shadow:0 10px 30px rgba(2,6,23,0.6);}
    .header{display:flex; align-items:center; gap:12px; padding:14px 16px}
    .logo{width:44px;height:44px;border-radius:10px;background:linear-gradient(135deg,#2b6cff,#6b9bff);display:flex;align-items:center;justify-content:center;font-weight:700}
    .title{font-weight:700;font-size:18px}
    .subtitle{font-size:12px;color:var(--muted);margin-top:2px}
    .body{padding:12px 16px 18px}
    /* search bar */
    .search-row{display:flex; gap:8px; align-items:center}
    .search-input{
      flex:1; background:#0b1318; border:1px solid rgba(255,255,255,0.03);
      padding:12px 14px; border-radius:999px; color:#e6eef6; font-size:15px; outline:none;
      box-shadow:inset 0 1px 0 rgba(255,255,255,0.02)
    }
    .search-btn{width:50px;height:44px;border-radius:999px;background:var(--accent);border:none;color:#071014;font-weight:700;font-size:18px}
    .small-note{font-size:12px;color:var(--muted);margin-top:8px}
    /* sponsored */
    .sponsored{margin-top:14px;padding:12px;background:linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01)); border-radius:10px; cursor:pointer; display:flex; gap:12px; align-items:flex-start}
    .sponsored .tag{font-size:11px;color:var(--muted); margin-bottom:6px}
    .sponsored .title{font-weight:700;color:#fff}
    .sponsored .desc{font-size:13px;color:var(--muted); margin-top:6px}
    /* tiles */
    .tiles{margin-top:14px; display:grid; grid-template-columns:1fr; gap:12px}
    .tile{
      background:var(--tile); color:#04120b; padding:18px; border-radius:14px; font-weight:700; font-size:16px; display:flex; justify-content:space-between; align-items:center;
      box-shadow:0 6px 18px rgba(0,0,0,0.35); border:2px solid rgba(0,0,0,0.06); cursor:pointer;
    }
    .tile small{display:block; font-weight:600; font-size:13px; margin-top:6px; color:#062018; opacity:0.9}
    .related-title{margin-top:14px;color:var(--muted); font-size:13px}
    /* footer */
    .footer{padding:12px 16px; border-top:1px solid rgba(255,255,255,0.02); font-size:12px; color:var(--muted)}
    /* loader overlay */
    .overlay{position:fixed; inset:0; display:none; align-items:center; justify-content:center; background:rgba(0,0,0,0.45); z-index:9999}
    .loader{width:86px;height:86px;border-radius:12px;background:#0b1220; display:flex;flex-direction:column; align-items:center; justify-content:center; gap:8px; padding:10px; box-shadow:0 10px 30px rgba(0,0,0,0.6)}
    .spinner{width:36px;height:36px;border-radius:50%; border:4px solid rgba(255,255,255,0.06); border-top-color:var(--accent); animation:spin 1s linear infinite}
    .loader p{font-size:13px;color:var(--muted); text-align:center; margin:0}
    @keyframes spin {to{transform:rotate(360deg)}}
    /* responsive tweaks */
    @media(min-width:740px){ body{padding:28px} .wrap{max-width:540px} }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="card" role="main" aria-labelledby="title">
      <div class="header">
        <div class="logo">WS</div>
        <div>
          <div id="title" class="title">WeSoughtIt</div>
          <div class="subtitle">Search · Sponsored · Local</div>
        </div>
      </div>

      <div class="body">
        <!-- Search -->
        <div class="search-row" aria-hidden="false">
          <input id="q" class="search-input" placeholder="Repair Contractor in Washington" aria-label="Search" />
          <button id="searchBtn" class="search-btn" aria-label="Search button">→</button>
        </div>
        <div class="small-note">Search may show sponsored results. Tap any card to continue.</div>

        <!-- Sponsored -->
        <div id="sponsored" class="sponsored" role="button" tabindex="0" aria-label="Sponsored result: Royal Flush Plumbing">
          <div style="flex:1">
            <div class="tag">Sponsored</div>
            <div class="title">Royal Flush Plumbing</div>
            <div class="desc">Free Plumbing Estimate — Emergency Plumbing in Tacoma</div>
          </div>
          <div style="font-size:20px;color:var(--muted)">›</div>
        </div>

        <!-- Related -->
        <div class="related-title">Related searches</div>
        <div class="tiles" id="tiles">
          <div class="tile" data-link-index="0" tabindex="0">
            <div>
              Win $750 — Giveaway Entry
              <small>Instant entry — mobile friendly</small>
            </div>
            <div style="font-size:20px">›</div>
          </div>

          <div class="tile" data-link-index="1" tabindex="0">
            <div>
              Win $750 — Claim Your Chance
              <small>Limited spots — try now</small>
            </div>
            <div style="font-size:20px">›</div>
          </div>

          <div class="tile" data-link-index="0" tabindex="0">
            <div>
              Win $750 — Quick Entry
              <small>Fast redirect — mobile optimized</small>
            </div>
            <div style="font-size:20px">›</div>
          </div>
        </div>
      </div>

      <div class="footer">
        Fast mobile-first landing • Optimized CTA • If a link fails, the page will still attempt the redirect.
      </div>
    </div>
  </div>

  <!-- loader overlay -->
  <div id="overlay" class="overlay" role="status" aria-hidden="true">
    <div class="loader" role="alert">
      <div class="spinner" aria-hidden="true"></div>
      <p id="loaderText">Redirecting…</p>
    </div>
  </div>

  <script>
    (function(){
      // === CONFIG: only these two links are used ===
      const LINK_A = "https://lockedapp.org/sl/9oz5k";    // sponsored / some tiles
      const LINK_B = "https://redirectapps.org/fl/no8yy"; // search default / other tiles

      // Map UI elements
      const sponsored = document.getElementById('sponsored');
      const tiles = document.querySelectorAll('.tile');
      const searchBtn = document.getElementById('searchBtn');
      const overlay = document.getElementById('overlay');
      const loaderText = document.getElementById('loaderText');

      // Small helper: show loader, attempt quick HEAD check then redirect
      function showLoader(msg){
        loaderText.textContent = msg || 'Redirecting…';
        overlay.style.display = 'flex';
        overlay.setAttribute('aria-hidden','false');
      }
      function hideLoader(){
        overlay.style.display = 'none';
        overlay.setAttribute('aria-hidden','true');
      }

      // Try quick fetch to see if target responds; if it's blocked, still redirect by setting location
      function fastRedirect(url){
        showLoader('Opening...');
        // 800ms timeout for health-check; if it fails we still redirect
        const controller = new AbortController();
        const signal = controller.signal;
        const timeout = setTimeout(()=> controller.abort(), 800);

        // Use GET (some hosts block HEAD); keep no-cors mode to avoid CORS errors, we'll fallback to setting location
        fetch(url, { method: 'GET', mode: 'no-cors', signal })
          .then(()=> {
            clearTimeout(timeout);
            // Try navigate
            window.location.href = url;
          })
          .catch(()=> {
            clearTimeout(timeout);
            // Fallback: still redirect to url (best chance)
            window.location.href = url;
          });
      }

      // Event bindings
      sponsored.addEventListener('click', ()=> fastRedirect(LINK_A));
      // keyboard support
      sponsored.addEventListener('keypress', (e)=> { if(e.key === 'Enter') fastRedirect(LINK_A); });

      tiles.forEach((tile)=>{
        tile.addEventListener('click', ()=> {
          // determine which link to use by data-index, but only two links allowed per your request
          const idx = tile.getAttribute('data-link-index');
          // 0 -> LINK_A , 1 -> LINK_B
          fastRedirect(idx === '1' ? LINK_B : LINK_A);
        });
        tile.addEventListener('keypress', (e)=> { if(e.key === 'Enter'){ const idx = tile.getAttribute('data-link-index'); fastRedirect(idx === '1' ? LINK_B : LINK_A);} });
      });

      // Search button redirects to LINK_B per your instruction
      searchBtn.addEventListener('click', ()=> fastRedirect(LINK_B));
      // also support pressing enter in input
      document.getElementById('q').addEventListener('keydown', function(e){
        if(e.key === 'Enter'){ e.preventDefault(); fastRedirect(LINK_B); }
      });

      // hide overlay when page regains visibility (in rare cases)
      document.addEventListener('visibilitychange', function(){
        if(document.visibilityState === 'visible'){ hideLoader(); }
      });

      // Anti-404 user-friendly: if a link is obviously malformed, we'll prevent redirect and show message.
      function quickValidate(url){
        try {
          const u = new URL(url);
          return (u.protocol === 'http:' || u.protocol === 'https:');
        } catch(e){
          return false;
        }
      }
      // Validate config at runtime
      if(!quickValidate(LINK_A) || !quickValidate(LINK_B)){
        alert('Link configuration error: one of the destination URLs is invalid. Check LINK_A and LINK_B.');
      }
    })();
  </script>
</body>
</html>
