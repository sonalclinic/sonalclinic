// Change clinic details here
const C = {
  name: "Sonal Clinic",
  doctor: "Dr. Arjun Mahajan",
  whatsapp: "919913756109",
  hours: [["10:00","13:00"],["17:00","20:00"]], // open, close (24-hour)
  slot: 15, // minutes
  pin: "1234"
};
const $ = id => document.getElementById(id);
const pad = n => String(n).padStart(2,"0");
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const mins = t => { const [h,m] = t.split(":").map(Number); return h*60+m; };
const at = (d,t) => new Date(`${d}T${t}:00`);
const nice = t => { const m = mins(t); return `${(Math.floor(m/60)+11)%12+1}:${pad(m%60)} ${m<720?"AM":"PM"}`; };
const slots = () => C.hours.flatMap(([a,b]) => { const r=[]; for (let m=mins(a); m+C.slot<=mins(b); m+=C.slot) r.push(`${pad(Math.floor(m/60))}:${pad(m%60)}`); return r; });
const left = ms => { const s = Math.max(0, Math.floor(ms/1000)); return `${pad(Math.floor(s/3600))}:${pad(Math.floor(s/60)%60)}:${pad(s%60)}`; };
const words = ms => { const m = Math.ceil(ms/60000); if (m<=0) return "now"; const h = Math.floor(m/60); return "in " + (h ? h+" hr " : "") + (m%60)+" min"; };
const wa = (num,text) => `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
const page = (file,params) => new URL(file, location.href).href.split("?")[0] + "?" + new URLSearchParams(params);
function fillSlots(sel, date, taken=[]) {
  const free = slots().filter(t => at(date,t) > new Date() && !taken.includes(t));
  sel.replaceChildren(...(free.length ? free.map(t => new Option(nice(t), t)) : [new Option("No slots left, pick another date", "")]));
}
