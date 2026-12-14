// بيانات عيادات رونق (نموذج تجريبي من ركن): الأسماء والأسعار والمواعيد تجريبية
const CLINIC = { review: 'https://maps.google.com/?q=18.2164,42.5053', name: 'عيادات رونق', en: 'Rawnaq Clinics', addr_en: 'Al Nakheel, King Fahd Road', wa: '966507409049', phone: '0507409049', addr: 'حي النخيل، طريق الملك فهد', map: 'https://maps.google.com/?q=18.2164,42.5053', review: 'https://maps.google.com/?q=18.2164,42.5053' };

const DEPTS = [
  { id: 'dent', name: 'الأسنان', en: 'Dental', icon: '🦷' },
  { id: 'derm', name: 'الجلدية والتجميل', en: 'Dermatology & Aesthetics', icon: '✨' }
];

const DOCS = [
  { id: 'd1', dept: 'dent', name: 'د. سارة العتيبي', en: 'Dr. Sarah Alotaibi', title: 'أخصائية تجميل الأسنان', title_en: 'Cosmetic Dentistry Specialist', exp: 9, ini: 'س', color: '#0e9f8e', room: 1, room: 1 },
  { id: 'd2', dept: 'dent', name: 'د. فهد القحطاني', en: 'Dr. Fahad Alqahtani', title: 'استشاري تقويم الأسنان', title_en: 'Orthodontics Consultant', exp: 14, ini: 'ف', color: '#2563eb', room: 2, room: 2 },
  { id: 'd3', dept: 'derm', name: 'د. ريم الشهري', en: 'Dr. Reem Alshehri', title: 'استشارية الأمراض الجلدية', title_en: 'Dermatology Consultant', exp: 12, ini: 'ر', color: '#c2417a', room: 3, room: 3 },
  { id: 'd4', dept: 'derm', name: 'د. خالد الزهراني', en: 'Dr. Khalid Alzahrani', title: 'أخصائي الليزر والتجميل غير الجراحي', title_en: 'Laser & Non-surgical Aesthetics Specialist', exp: 8, ini: 'خ', color: '#b7791f', room: 4, room: 4 }
];

const SVCS = [
  { id: 's1', dept: 'dent', name: 'كشف واستشارة', en: 'Check-up & Consultation', min: 30, price: 100, desc: 'فحص شامل وخطة علاج واضحة.', desc_en: 'Full exam and a clear treatment plan.' },
  { id: 's2', dept: 'dent', name: 'تنظيف وتلميع', en: 'Cleaning & Polishing', min: 30, price: 250, desc: 'إزالة الجير والتصبغات.', desc_en: 'Tartar and stain removal.' },
  { id: 's3', dept: 'dent', name: 'تبييض الأسنان', en: 'Teeth Whitening', min: 60, price: 900, desc: 'جلسة تبييض في العيادة.', desc_en: 'In-clinic whitening session.' },
  { id: 's4', dept: 'dent', name: 'حشوة تجميلية', en: 'Cosmetic Filling', min: 30, price: 300, desc: 'حشوة بلون السن.', desc_en: 'Tooth-coloured filling.' },
  { id: 's5', dept: 'dent', name: 'استشارة تقويم شفاف', en: 'Clear Aligners Consultation', min: 30, price: 150, desc: 'تقييم الحالة ومدة العلاج.', desc_en: 'Case assessment and treatment length.' },
  { id: 's6', dept: 'derm', name: 'استشارة جلدية', en: 'Dermatology Consultation', min: 30, price: 200, desc: 'تشخيص وخطة عناية.', desc_en: 'Diagnosis and a care plan.' },
  { id: 's7', dept: 'derm', name: 'ليزر إزالة الشعر', en: 'Laser Hair Removal', min: 30, price: 400, desc: 'جلسة لمنطقة واحدة.', desc_en: 'One area per session.' },
  { id: 's8', dept: 'derm', name: 'جلسة نضارة', en: 'Glow Facial', min: 60, price: 350, desc: 'تنظيف عميق وترطيب للبشرة.', desc_en: 'Deep cleansing and hydration.' },
  { id: 'p1', dept: 'dent', pkg: true, tag: 'الأكثر طلبًا', tag_en: 'Most popular', name: 'باقة الابتسامة', en: 'Smile Package', min: 90, price: 899, was: 1150, desc: 'تنظيف وتلميع مع تبييض في زيارة وحدة.', desc_en: 'Cleaning, polishing and whitening in one visit.', inc: [['تنظيف وتلميع', 'Cleaning & polishing'], ['تبييض الأسنان', 'Teeth whitening'], ['كشف مجاني', 'Free check-up']] },
  { id: 'p2', dept: 'derm', pkg: true, tag: 'عرض الشهر', tag_en: 'Offer of the month', name: 'باقة النضارة', en: 'Glow Package', min: 90, price: 449, was: 550, desc: 'استشارة جلدية وجلسة نضارة.', desc_en: 'Skin consultation plus a glow facial.', inc: [['استشارة جلدية', 'Skin consultation'], ['جلسة نضارة', 'Glow facial'], ['خطة عناية للبيت', 'Home-care plan']] },
  { id: 'p3', dept: 'derm', pkg: true, tag: 'وفّر 25%', tag_en: 'Save 25%', name: 'باقة ليزر 6 جلسات', en: 'Laser 6-Session Package', min: 30, price: 1799, was: 2400, desc: '6 جلسات ليزر لمنطقة وحدة، وتحجز أول جلسة الحين.', desc_en: '6 laser sessions for one area; book your first session now.', inc: [['6 جلسات ليزر', '6 laser sessions'], ['متابعة بعد كل جلسة', 'Follow-up after each session'], ['صالحة 8 شهور', 'Valid for 8 months']] },
  { id: 'p4', dept: 'dent', pkg: true, tag: 'للعائلة', tag_en: 'For families', name: 'فحص العائلة', en: 'Family Check-up', min: 60, price: 299, was: 400, desc: 'كشف أسنان لـ 4 أفراد في موعد واحد.', desc_en: 'Dental check-up for 4 people in one visit.', inc: [['4 كشوفات', '4 check-ups'], ['تنظيف للأطفال', 'Kids cleaning'], ['خطة علاج لكل فرد', 'A plan for each person']] },
  { id: 's9', dept: 'derm', name: 'متابعة علاج', en: 'Follow-up Visit', min: 30, price: 0, desc: 'للمراجعين خلال أسبوعين.', desc_en: 'For returning patients within two weeks.' }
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
// ما فيه مواعيد وهمية: الجدول يعرض الحجوزات الحقيقية بس
function fakeBooked(date, doc, time) { return false; }
function fakeAppt(date, doc, time) {
  const h = hash(date + doc + time), sv = SVCS.filter(s => s.dept === DOCS.find(d => d.id === doc).dept);
  return { no: 'R-' + (10000 + h % 90000), date, time, doc, svc: sv[h % sv.length].id, name: FN[h % FN.length] + ' ' + LN[(h >>> 4) % LN.length],
    phone: '05' + String(10000000 + h % 89999999), isNew: h % 4 === 0, ins: h % 3 === 0, note: '', st: 'مؤكد', fake: true };
}

// ⚙️ رابط سكربت قوقل للعيادة. فاضي = نموذج يحفظ في الجهاز بس
const API = '';
let LS = 'rawnaq-demo';
let TAKEN = null; const QI = {};
async function apiGet(o) { const r = await fetch(API + '?' + new URLSearchParams(o), { cache: 'no-store' }); return JSON.parse(await r.text()); }
async function apiPost(o) { const r = await fetch(API, { method: 'POST', body: JSON.stringify(o) }); return JSON.parse(await r.text()); }
// الأوقات المحجوزة من النظام (بدون أسماء)
async function syncTaken() { if (!API) return false; try { const j = await apiGet({ action: 'taken' }); if (j.ok) { TAKEN = j.rows; return true } } catch (e) { } return false; }
// حجز المريض من النظام: نحدّث نسخته في جهازه، ومكانه في الطابور
function upsertMine(b) { const D = loadDemo(), i = D.bookings.findIndex(x => x.no === b.no); if (i >= 0) D.bookings[i] = { ...D.bookings[i], ...b }; else D.bookings.push(b); D.st[b.no] = b.st; saveDemo(D); }
async function syncVisit(no, ph) { if (!API || !no) return false; try { const j = await apiGet({ action: 'visit', no, ph }); if (j.ok) { upsertMine(j.b); QI[no] = { ahead: j.ahead, busy: j.busy }; return true } } catch (e) { } return false; }
function loadDemo() { try { return JSON.parse(localStorage.getItem(LS)) || { bookings: [], st: {} }; } catch (e) { return { bookings: [], st: {} }; } }
function saveDemo(d) { try { localStorage.setItem(LS, JSON.stringify(d)); } catch (e) { } }
function isTaken(date, doc, time) { if (fakeBooked(date, doc, time)) return true; if (TAKEN && TAKEN.some(b => b.date === date && b.doc === doc && b.time === time)) return true; return loadDemo().bookings.some(b => b.date === date && b.doc === doc && b.time === time && b.st !== 'ملغي'); }

const EN_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const EN_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
function dayLabelL(s, en) { if (!en) return dayLabel(s); const d = new Date(s + 'T12:00'); return `${EN_DAYS[d.getDay()]} ${d.getDate()} ${EN_MONTHS[d.getMonth()]}`; }
function t12L(t, en) { if (!en) return t12(t); let [h, m] = t.split(':').map(Number); const ap = h < 12 ? 'AM' : 'PM'; h = h % 12 || 12; return `${h}:${pad(m)} ${ap}`; }

// كل مواعيد يوم معيّن (الوهمية والمحجوزة من الموقع) مع آخر حالة لكل موعد
function dayAppts(date) {
  const D = loadDemo(), out = [];
  for (const d of DOCS) for (const t of slotsFor()) if (fakeBooked(date, d.id, t)) { const a = fakeAppt(date, d.id, t); a.st = D.st[a.no] || a.st; out.push(a); }
  for (const b of D.bookings) if (b.date === date) out.push({ ...b, st: D.st[b.no] || b.st });
  return out.sort((a, b) => a.time.localeCompare(b.time) || a.doc.localeCompare(b.doc));
}
function findBooking(no) { const D = loadDemo(), b = D.bookings.find(x => x.no === no); return b ? { ...b, st: D.st[b.no] || b.st } : null; }
// كم مريض قدامك عند نفس الطبيب
function queueAhead(b) {
  const list = dayAppts(b.date).filter(a => a.doc === b.doc && a.no !== b.no);
  return list.filter(a => a.st === 'وصل' && a.time <= b.time).length + (list.some(a => a.st === 'عند الطبيب') ? 1 : 0);
}

function updBooking(no, f) { const D = loadDemo(), b = D.bookings.find(x => x.no === no); if (!b) return null; f(b); if (b.st) D.st[no] = b.st; saveDemo(D); return b; }
// مكانك في الطابور: كم مريض واصل قبلك عند نفس الطبيب، وهل الطبيب مشغول
function queueInfo(bk) { if (QI[bk.no]) return QI[bk.no]; const D = loadDemo(), stOf = a => D.st[a.no] || a.st; const all = [];
  for (const t of slotsFor()) if (fakeBooked(bk.date, bk.doc, t)) all.push(fakeAppt(bk.date, bk.doc, t));
  for (const b of D.bookings) if (b.date === bk.date && b.doc === bk.doc) all.push(b);
  const ahead = all.filter(a => a.no !== bk.no && stOf(a) === 'وصل' && a.time <= bk.time).length;
  const busy = all.some(a => a.no !== bk.no && stOf(a) === 'عند الطبيب');
  return { ahead, busy }; }

// صيغة العدد بالعربي: ساعة، ساعتين، 3 ساعات، 11 ساعة
function arN(n, one, two, few) { return n === 1 ? one : n === 2 ? two : n <= 10 ? `${n} ${few}` : `${n} ${one}`; }
