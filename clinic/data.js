// بيانات عيادات رونق (نموذج تجريبي من ركن): الأسماء والأسعار والمواعيد تجريبية
const CLINIC = { name: 'عيادات رونق', wa: '966507409049', phone: '0507409049', addr: 'حي النخيل، طريق الملك فهد', map: 'https://maps.google.com/?q=18.2164,42.5053' };

const DEPTS = [
  { id: 'dent', name: 'الأسنان', icon: '🦷' },
  { id: 'derm', name: 'الجلدية والتجميل', icon: '✨' }
];

const DOCS = [
  { id: 'd1', dept: 'dent', name: 'د. سارة العتيبي', title: 'أخصائية تجميل الأسنان', exp: 9, ini: 'س', color: '#0e9f8e' },
  { id: 'd2', dept: 'dent', name: 'د. فهد القحطاني', title: 'استشاري تقويم الأسنان', exp: 14, ini: 'ف', color: '#2563eb' },
  { id: 'd3', dept: 'derm', name: 'د. ريم الشهري', title: 'استشارية الأمراض الجلدية', exp: 12, ini: 'ر', color: '#c2417a' },
  { id: 'd4', dept: 'derm', name: 'د. خالد الزهراني', title: 'أخصائي الليزر والتجميل غير الجراحي', exp: 8, ini: 'خ', color: '#b7791f' }
];

const SVCS = [
  { id: 's1', dept: 'dent', name: 'كشف واستشارة', min: 30, price: 100, desc: 'فحص شامل وخطة علاج واضحة.' },
  { id: 's2', dept: 'dent', name: 'تنظيف وتلميع', min: 30, price: 250, desc: 'إزالة الجير والتصبغات.' },
  { id: 's3', dept: 'dent', name: 'تبييض الأسنان', min: 60, price: 900, desc: 'جلسة تبييض في العيادة.' },
  { id: 's4', dept: 'dent', name: 'حشوة تجميلية', min: 30, price: 300, desc: 'حشوة بلون السن.' },
  { id: 's5', dept: 'dent', name: 'استشارة تقويم شفاف', min: 30, price: 150, desc: 'تقييم الحالة ومدة العلاج.' },
  { id: 's6', dept: 'derm', name: 'استشارة جلدية', min: 30, price: 200, desc: 'تشخيص وخطة عناية.' },
  { id: 's7', dept: 'derm', name: 'ليزر إزالة الشعر', min: 30, price: 400, desc: 'جلسة لمنطقة واحدة.' },
  { id: 's8', dept: 'derm', name: 'جلسة نضارة', min: 60, price: 350, desc: 'تنظيف عميق وترطيب للبشرة.' },
  { id: 's9', dept: 'derm', name: 'متابعة علاج', min: 30, price: 0, desc: 'للمراجعين خلال أسبوعين.' }
];

// أوقات الدوام: السبت إلى الخميس، والجمعة إجازة
const SHIFTS = [[10, 14], [16, 22]];
const STATUSES = ['مؤكد', 'وصل', 'عند الطبيب', 'انتهى', 'لم يحضر', 'ملغي'];

const pad = n => String(n).padStart(2, '0');
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const AR_DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
const AR_MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
function dayLabel(s) { const d = new Date(s + 'T12:00'); return `${AR_DAYS[d.getDay()]} ${d.getDate()} ${AR_MONTHS[d.getMonth()]}`; }
function t12(t) { let [h, m] = t.split(':').map(Number); const ap = h < 12 ? 'ص' : 'م'; h = h % 12 || 12; return `${h}:${pad(m)} ${ap}`; }
function slotsFor() { const out = []; for (const [a, b] of SHIFTS) for (let h = a; h < b; h++) for (const m of [0, 30]) out.push(`${pad(h)}:${pad(m)}`); return out; }

// مواعيد وهمية ثابتة عشان النموذج يبين واقعي (نفسها في صفحة الحجز وشاشة الاستقبال)
function hash(s) { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
const FN = ['نورة', 'عبدالله', 'ريم', 'فهد', 'سارة', 'خالد', 'لمى', 'تركي', 'هيا', 'ماجد', 'جود', 'سلمان', 'منيرة', 'نايف', 'شهد', 'بندر'];
const LN = ['الشهري', 'القحطاني', 'العسيري', 'الغامدي', 'الحربي', 'الدوسري', 'العتيبي', 'الزهراني'];
function fakeBooked(date, doc, time) { return hash(date + doc + time) % 3 === 0; }
function fakeAppt(date, doc, time) {
  const h = hash(date + doc + time), sv = SVCS.filter(s => s.dept === DOCS.find(d => d.id === doc).dept);
  return { no: 'R-' + (10000 + h % 90000), date, time, doc, svc: sv[h % sv.length].id, name: FN[h % FN.length] + ' ' + LN[(h >> 4) % LN.length],
    phone: '05' + String(10000000 + h % 89999999), isNew: h % 4 === 0, ins: h % 3 === 0, note: '', st: 'مؤكد', fake: true };
}

const LS = 'rawnaq-demo';
function loadDemo() { try { return JSON.parse(localStorage.getItem(LS)) || { bookings: [], st: {} }; } catch (e) { return { bookings: [], st: {} }; } }
function saveDemo(d) { try { localStorage.setItem(LS, JSON.stringify(d)); } catch (e) { } }
function isTaken(date, doc, time) { if (fakeBooked(date, doc, time)) return true; return loadDemo().bookings.some(b => b.date === date && b.doc === doc && b.time === time && b.st !== 'ملغي'); }
