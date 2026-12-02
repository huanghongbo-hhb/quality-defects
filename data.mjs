// 演示数据：近两周的质量缺陷记录
export const defects = [
  { id: "QD-2611", title: "仪表盘偶发黑屏，重启后恢复", module: "座舱显示", severity: "严重", status: "处理中", reporter: "测试三组", days: 3 },
  { id: "QD-2608", title: "倒车影像延迟约 800ms", module: "泊车辅助", severity: "严重", status: "待分析", reporter: "路试组", days: 5 },
  { id: "QD-2604", title: "低温下车窗升降电机异响", module: "车身电子", severity: "一般", status: "处理中", reporter: "寒区试验", days: 7 },
  { id: "QD-2599", title: "OTA 升级包校验失败后未回滚", module: "远程升级", severity: "致命", status: "处理中", reporter: "软件测试", days: 2 },
  { id: "QD-2596", title: "语音助手唤醒词误触发", module: "智能座舱", severity: "一般", status: "已解决", reporter: "用户反馈", days: 9 },
  { id: "QD-2593", title: "充电口盖锁止信号丢失", module: "车身电子", severity: "严重", status: "待分析", reporter: "产线检验", days: 4 },
  { id: "QD-2590", title: "导航路线重算耗时过长", module: "智能座舱", severity: "一般", status: "处理中", reporter: "路试组", days: 6 },
  { id: "QD-2587", title: "雷达在雨天误报前车", module: "泊车辅助", severity: "严重", status: "处理中", reporter: "路试组", days: 8 },
  { id: "QD-2584", title: "座椅加热档位记忆失效", module: "车身电子", severity: "轻微", status: "已解决", reporter: "用户反馈", days: 12 },
  { id: "QD-2581", title: "蓝牙电话切换至车机后无声", module: "智能座舱", severity: "一般", status: "待分析", reporter: "测试三组", days: 3 },
  { id: "QD-2577", title: "升级过程中仪表提示文案错误", module: "远程升级", severity: "轻微", status: "已解决", reporter: "软件测试", days: 10 },
  { id: "QD-2574", title: "BMS 温度采样偶发跳变", module: "三电系统", severity: "致命", status: "处理中", reporter: "台架试验", days: 1 },
  { id: "QD-2570", title: "快充时功率波动超出阈值", module: "三电系统", severity: "严重", status: "待分析", reporter: "台架试验", days: 2 },
  { id: "QD-2566", title: "空调出风口模式切换卡顿", module: "热管理", severity: "一般", status: "处理中", reporter: "测试三组", days: 6 },
];

// 按关键词把缺陷归入失效类别
const rules = [
  ["软件逻辑", ["回滚", "校验", "文案", "记忆", "重算", "误触发"]],
  ["信号与通信", ["信号", "蓝牙", "延迟", "无声", "误报"]],
  ["硬件与机械", ["异响", "电机", "卡顿", "黑屏"]],
  ["电气与能量", ["温度", "功率", "充电", "BMS"]],
];
export function classify(d) {
  for (const [name, words] of rules) if (words.some((w) => d.title.includes(w))) return name;
  return "待人工判定";
}
