// ============================================================
// 全局共享状态与线路工具
// 说明：线路选择在所有页面生效，故状态独立于此文件，
//       通过 Vue.observable 实现跨组件响应式共享。
// ============================================================
import Vue from "vue";
import DATA from "./data";

// localStorage 键：全局线路 id（所有账号共用同一条线路）
const LS_KEY = "bm.line";
// localStorage 键：主题皮肤 id
const LS_THEME = "bm.theme";

// 可选主题皮肤列表（样式定义见 assets/style.css 中对应的 body.theme-xxx 块）
export const THEMES = [
  { id: "sakura", name: "樱花粉", color: "#e0699a" },
  { id: "dark", name: "暗夜蓝", color: "#4f8cff" },
  { id: "ocean", name: "海洋蓝", color: "#2f9be8" },
];

/** 按 id 查找主题；找不到返回 null */
function themeById(id) {
  for (let i = 0; i < THEMES.length; i++) {
    if (THEMES[i].id === id) return THEMES[i];
  }
  return null;
}

/** 把主题 class 应用到 body（与其余页面专用 body class 互不干扰） */
function applyTheme(id) {
  const all = THEMES.map((t) => "theme-" + t.id);
  document.body.classList.remove(...all);
  document.body.classList.add("theme-" + id);
}

/** 按 id 查找线路；找不到则回退到第一条 */
export function lineById(id) {
  if (!id) return DATA.lines[0];
  for (let i = 0; i < DATA.lines.length; i++) {
    if (DATA.lines[i].id === id) return DATA.lines[i];
  }
  return DATA.lines[0];
}

/** 按域名查找线路；找不到返回 null */
function lineByHost(host) {
  for (let i = 0; i < DATA.lines.length; i++) {
    if (DATA.lines[i].host === host) return DATA.lines[i];
  }
  return null;
}

/** 从账号 url 域名推断线路 id（首次打开兜底） */
function defaultLineId(acct) {
  try {
    const u = new URL(acct.url);
    const line = lineByHost(u.host);
    return line ? line.id : DATA.lines[0].id;
  } catch (e) {
    return DATA.lines[0].id;
  }
}

/** 安全读取 localStorage（异常时返回 null） */
function lsGet(key) {
  try { return localStorage.getItem(key); } catch (e) { return null; }
}

/** 安全写入 localStorage */
function lsSet(key, val) {
  try { localStorage.setItem(key, val); } catch (e) { /* 忽略 */ }
}

// 初始化线路 id：优先本地缓存，否则按第一个账号的域名推断
const saved = lsGet(LS_KEY);
const first = DATA.groups[0] && DATA.groups[0].accounts[0];
const initialLineId = saved && lineById(saved).id === saved
  ? saved
  : (first ? defaultLineId(first) : DATA.lines[0].id);

// 初始化主题 id：优先本地缓存，否则用第一套（樱花粉）
const savedTheme = lsGet(LS_THEME);
const initialThemeId = savedTheme && themeById(savedTheme)
  ? savedTheme
  : THEMES[0].id;

// 全局响应式状态：当前线路 id + 当前主题 id
export const store = Vue.observable({
  lineId: initialLineId,
  themeId: initialThemeId,
});

// 启动时立即应用主题，避免页面闪烁
applyTheme(initialThemeId);

/** 获取当前线路对象（含 id / name / host / path / color） */
export function currentLine() {
  return lineById(store.lineId);
}

/** 切换线路并持久化到 localStorage */
export function setLine(id) {
  store.lineId = id;      // 更新响应式状态，所有页面自动刷新
  lsSet(LS_KEY, id);      // 持久化，下次打开仍生效
}

/** 切换主题皮肤并持久化到 localStorage */
export function setTheme(id) {
  store.themeId = id;     // 更新响应式状态，弹窗选中态自动刷新
  lsSet(LS_THEME, id);    // 持久化，下次打开仍生效
  applyTheme(id);         // 立即应用到 body，整站换肤
}

/** 把账号 url 的域名和入口路径都替换成当前线路，查询参数原样保留 */
export function buildUrl(url) {
  try {
    const u = new URL(url);
    const line = currentLine();
    u.host = line.host;
    u.pathname = line.path || "/"; // 兜底：path 没配就用根路径
    return u.toString();
  } catch (e) {
    return url;
  }
}
