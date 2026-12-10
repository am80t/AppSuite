/* Shared Feedback Shell for am80t Web Apps */
(function () {

  /* Shared Feedback & GA4 Analytics Shell for am80t Web Apps */
(function () {
  var appPath = (window.location.pathname.split('/').filter(Boolean)[0]) || 'AppSuite';
  var gaId = 'G-08EBC8G0PL'; // <-- Replace with your GA4 Measurement ID
  if (!window.gtag) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    var gs = document.createElement('script');
    gs.async = true;
    gs.src = 'https://www.googletagmanager.com/gtag/js?id=' + gaId;
    document.head.appendChild(gs);
    window.gtag('js', new Date());
    window.gtag('config', gaId, { app_name: appPath });
  }
  
  if (document.getElementById('aw-fb-btn') || document.getElementById('feedback-fab') || document.getElementById('feedback-modal')) {
    return; // App already has its own feedback widget
  }
  var repoName = (window.location.pathname.split('/').filter(Boolean)[0]) || 'AppSuite';
  var btn = document.createElement('button');
  btn.id = 'aw-fb-btn';
  btn.type = 'button';
  btn.className = 'no-print';
  btn.style.cssText = 'position:fixed;bottom:16px;left:16px;z-index:40;display:inline-flex;align-items:center;gap:7px;padding:9px 14px;border-radius:999px;background:#1f2937;color:#fff;font-size:12px;font-weight:700;border:1.5px solid #374151;box-shadow:0 8px 20px rgba(0,0,0,0.22);cursor:pointer;';
  btn.innerHTML = '<span>💬</span><span>Feedback</span>';

  var modal = document.createElement('div');
  modal.id = 'aw-fb-modal';
  modal.className = 'no-print';
  modal.style.cssText = 'display:none;position:fixed;inset:0;z-index:50;background:rgba(15,23,42,0.6);backdrop-filter:blur(4px);align-items:center;justify-content:center;padding:16px;';
  modal.innerHTML = '<div style="background:#fff;border-radius:20px;max-width:420px;width:100%;padding:20px;border:2px solid #f1e4d1;box-shadow:0 20px 44px rgba(15,23,42,0.25);">' +
    '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">' +
    '<div><h3 style="margin:0;font-size:16px;font-weight:800;color:#1f2937;">Feedback &amp; Questions</h3><p style="margin:2px 0 0;font-size:12px;color:#6b7280;">' + repoName + ' • Opens a pre-filled GitHub issue</p></div>' +
    '<button type="button" id="aw-shell-close" style="background:none;border:none;font-size:18px;cursor:pointer;color:#6b7280;">✕</button></div>' +
    '<select id="aw-shell-type" style="width:100%;border:1.5px solid #e5e7eb;border-radius:10px;padding:8px 10px;font-size:13px;margin-bottom:10px;"><option value="Feedback">💡 Feedback</option><option value="Question">❓ Question</option><option value="Bug">🐛 Bug</option></select>' +
    '<textarea id="aw-shell-msg" rows="4" placeholder="Share your feedback..." style="width:100%;border:1.5px solid #e5e7eb;border-radius:10px;padding:8px 10px;font-size:13px;margin-bottom:10px;"></textarea>' +
    '<div style="display:flex;justify-content:flex-end;gap:8px;"><button type="button" id="aw-shell-cancel" style="padding:8px 12px;border-radius:10px;border:1px solid #d1d5db;background:#fff;font-size:12px;font-weight:700;cursor:pointer;">Close</button>' +
    '<button type="button" id="aw-shell-send" style="padding:8px 14px;border-radius:10px;border:none;background:#ff6b35;color:#fff;font-size:12px;font-weight:800;cursor:pointer;">Submit on GitHub →</button></div></div>';

  document.body.appendChild(btn);
  document.body.appendChild(modal);
  btn.onclick = function () { modal.style.display = 'flex'; };
  document.getElementById('aw-shell-close').onclick = function () { modal.style.display = 'none'; };
  document.getElementById('aw-shell-cancel').onclick = function () { modal.style.display = 'none'; };
  document.getElementById('aw-shell-send').onclick = function () {
    var t = document.getElementById('aw-shell-type').value;
    var m = (document.getElementById('aw-shell-msg').value || '').trim();
    if (!m) return;
    var title = '[' + t + '] ' + repoName + ': ' + m.slice(0, 60).replace(/\s+/g, ' ');
    window.open('https://github.com/am80t/' + repoName + '/issues/new?title=' + encodeURIComponent(title) + '&body=' + encodeURIComponent(m), '_blank', 'noopener');
    modal.style.display = 'none';
  };
})();
