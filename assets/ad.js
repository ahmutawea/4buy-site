// زر «افتح الإعلان بالتطبيق»: من جوّا المتصفح الرابط العادي ما بيفتح التطبيق، فمنستعمل رابط خاص فيه
{
  const ad = document.querySelector('[data-ad]').dataset.ad;
  const a = document.getElementById('openApp');
  if (/android/i.test(navigator.userAgent)) {
    const back = encodeURIComponent(location.origin + '/#download');
    a.href = `intent://4buyapp.com/ad/${ad}#Intent;scheme=https;package=com.ahmad.forbuy;S.browser_fallback_url=${back};end`;
  } else if (/iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /mac/i.test(navigator.userAgent))) {
    a.href = `forbuy:///ad/${ad}`;
  } else {
    // كمبيوتر: التطبيق للجوال بس
    a.href = '/#download';
    a.textContent = 'نزّل التطبيق على جوالك';
  }
}
