const $ = (id) => document.getElementById(id);
const count = (list, key) => list.reduce((m, d) => ((m[d[key]] = (m[d[key]] || 0) + 1), m), {});
const bars = (obj) => {
  const max = Math.max(...Object.values(obj));
  return Object.entries(obj).sort((a, b) => b[1] - a[1])
    .map(([k, v]) => `<div class="bar"><span style="width:84px">${k}</span><i style="width:${(v / max) * 60}%"></i><em>${v}</em></div>`).join("");
};
fetch("api/defects").then((r) => r.json()).then((list) => {
  const open = list.filter((d) => d.status !== "已解决");
  const critical = open.filter((d) => d.severity === "致命");
  $("kpis").innerHTML = [["缺陷总数", list.length], ["未关闭", open.length], ["致命未关闭", critical.length], ["已解决", list.length - open.length]]
    .map(([t, v]) => `<div class="kpi"><b>${v}</b><span>${t}</span></div>`).join("");
  $("cats").innerHTML = bars(count(list, "category"));
  $("mods").innerHTML = bars(count(list, "module"));
  const risks = [];
  for (const [mod, n] of Object.entries(count(open, "module"))) if (n >= 2) risks.push(`「${mod}」有 ${n} 个未关闭缺陷，建议安排专项排查`);
  for (const d of critical) risks.push(`${d.id} ${d.title}（致命，已 ${d.days} 天），需优先处理`);
  $("risks").innerHTML = risks.map((r) => `<li>${r}</li>`).join("");
  $("rows").innerHTML = list.map((d) => `<tr><td>${d.id}</td><td>${d.title}</td><td>${d.module}</td><td class="sev-${d.severity}">${d.severity}</td><td>${d.category}</td><td>${d.status}</td><td>${d.reporter}</td></tr>`).join("");
});
