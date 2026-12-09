window.appStore = 'https://apps.apple.com/app/id6759589474';
window.playStore = 'https://play.google.com/store/apps/details?id=nz.benbushell.keepsake';
(() => {
  const ua = navigator.userAgent;
  // An iPad's Safari says Mac, but has touch.
  window.phone = /iPhone|iPad/.test(ua) || (/Mac/.test(ua) && navigator.maxTouchPoints > 1) ? 'ios' : /Android/.test(ua) ? 'android' : '';
  window.stores = [
    { phone: 'ios', link: window.appStore, label: 'Get Keepsake on the App Store' },
    { phone: 'android', link: window.playStore, label: 'Get Keepsake on Google Play' },
  ].filter((store) => store.link && (!window.phone || store.phone === window.phone));
})();
