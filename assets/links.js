// روابط التنزيل. حط الرابط بين العلامتين وبيشتغل الزر لحاله بكل الصفحة.
// إذا فاضي، بيضل الزر مكتوب عليه «قريباً».
const LINKS = {
  apk: 'https://img.4buyapp.com/app/4Buy.apk',
  tg: 'https://t.me/forbuy_app', // قناة تيليغرام: فيها ملف APK وكل نسخة جديدة
  ios: '',   // مثال: https://apps.apple.com/app/id0000000000
  play: '',  // مثال: https://play.google.com/store/apps/details?id=com.ahmad.forbuy
};

const LIVE = { apk: 'للأندرويد', tg: 'أو نزّله من', ios: 'نزّله من', play: 'نزّله من' };

for (const el of document.querySelectorAll('[data-get]')) {
  const key = el.dataset.get;
  if (!LINKS[key]) continue;
  const a = document.createElement('a');
  a.className = el.className;
  a.href = LINKS[key];
  a.append(...el.childNodes);
  a.querySelector('small').textContent = LIVE[key];
  if (key === 'apk') a.querySelector('span').textContent = 'نزّل ملف APK';
  if (key === 'tg') { a.target = '_blank'; a.rel = 'noopener'; }
  el.replaceWith(a);
}
