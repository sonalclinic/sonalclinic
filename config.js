const C = { name:"Sonal Clinic", doctor:"Dr. Arjun Mahajan", whatsapp:"919913756109",
  api:"https://script.google.com/macros/s/AKfycbzJYRS51EArr2LzRd5XuaiJlvm9Qzy5Oj4vYvUsOqhv7_C7wqjl7coWVid8evewYL_Z/exec",
  hours:[["10:00","13:00"],["17:00","22:00"]], slot:15, days:14 };
const $ = id => document.getElementById(id), pad = n => String(n).padStart(2,"0");
const ymd = d => new Date(d.getTime()+19800000).toISOString().slice(0,10);
const at = (d,t) => new Date(`${d}T${t}:00+05:30`);
const nice = t => { const [h,m] = t.split(":").map(Number); return `${(h+11)%12+1}:${pad(m)} ${h<12?"AM":"PM"}`; };
const mins = t => +t.slice(0,2)*60 + +t.slice(3);
const slots = () => C.hours.flatMap(([a,b]) => { const r=[]; for (let m=mins(a); m+C.slot<=mins(b); m+=C.slot) r.push(`${pad(Math.floor(m/60))}:${pad(m%60)}`); return r; });
const wa = (num,text) => `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
async function api(data) {
  let r;
  try { r = await (await fetch(C.api, {method:"POST", body:JSON.stringify(data)})).json(); }
  catch(e) { alert("Could not reach the clinic system. Check your internet and try again."); throw e; }
  if (r.error) { alert(r.error); throw new Error(r.error); }
  return r;
}
