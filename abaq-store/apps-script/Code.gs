// عبق · لوحة المتجر — الصق هالكود بـ Apps Script ونشّره كـ Web app
const SHEET_ID = '1A_ULetAtbWLUQ3nXNHuMAmOsK5mNON5PAganQ0ZwwPM';
const GIFT_PRICE = 39; // سعر علبة الهدية (3 عطور 10ml)
const book = () => SpreadsheetApp.openById(SHEET_ID);
const rows = name => { const v = book().getSheetByName(name).getDataRange().getValues(); const h = v.shift(); return v.filter(r => r[0] !== '').map(r => Object.fromEntries(h.map((k, i) => [k, r[i]]))); };
const out = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);

function products() {
  return rows('المنتجات').map(r => ({
    id: String(r['الرمز']), n: r['الاسم'], c: r['القسم'], d: r['الوصف'],
    notes: String(r['النوتات']).split(/[،,]/).map(s => s.trim()).filter(Boolean),
    pr: [Number(r['سعر 50ml']), Number(r['سعر 100ml'])], tag: r['شارة'] || '',
    stock: r['متوفر'] !== 'لا', mood: String(r['الطابع']).split(/[،,]/).map(s => s.trim()).filter(Boolean),
    img: r['الصورة'] || ''
  }));
}
function coupon(code) {
  const c = rows('الكوبونات').find(r => String(r['الكود']).toUpperCase() === String(code || '').toUpperCase() && r['فعّال'] !== 'لا');
  return c ? Number(c['الخصم %']) : 0;
}
// كم قطعة انطلبت من كل عطر بآخر 7 أيام (من الطلبات الحقيقية بس)
function sold7() {
  const since = Date.now() - 7 * 864e5, n = {};
  rows('الطلبات').forEach(r => {
    if (r['الحالة'] === 'ملغي' || new Date(r['التاريخ']).getTime() < since) return;
    String(r['الرموز']).split(',').forEach(x => { const [id, q] = x.split(':'); if (id) n[id] = (n[id] || 0) + Number(q || 1); });
  });
  return n;
}

function doGet(e) {
  const p = e.parameter || {};
  if (p.coupon !== undefined) return out({pct: coupon(p.coupon)});
  return out({products: products(), sold7: sold7(), gift: GIFT_PRICE});
}

function doPost(e) {
  const p = e.parameter || {};
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const list = products(), items = JSON.parse(p.items || '[]');
    let sub = 0; const names = [], codes = [];
    items.forEach(it => {
      if (it.gift) { const q = Math.max(1, Math.min(10, Number(it.q) || 1)); sub += GIFT_PRICE * q; names.push('علبة هدية × ' + q + ': ' + String(it.label || '').slice(0, 300)); String(it.ids || '').split(',').forEach(id => id && codes.push(id + ':' + q)); return; }
      const pr = list.find(x => x.id === it.id); if (!pr) return;
      const q = Math.max(1, Math.min(20, Number(it.q) || 1));
      const price = pr.pr[it.s ? 1 : 0];
      sub += price * q; names.push((pr.n + ' ' + (it.s ? '100ml' : '50ml') + ' × ' + q)); codes.push(pr.id + ':' + q);
    });
    const pct = coupon(p.coupon), total = Math.round(sub * (100 - pct)) / 100;
    book().getSheetByName('الطلبات').appendRow([p.order || '', new Date(), p.name || '', p.address || '', names.join('\n'), codes.join(','), sub, pct ? (String(p.coupon).toUpperCase() + ' -' + pct + '%') : '', total, p.note || '', 'جديد']);
  } finally { lock.releaseLock(); }
  return out({ok: true});
}
