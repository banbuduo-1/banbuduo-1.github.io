// ============================================================
// 路由配置
// 说明：使用默认 hash 模式，GitHub Pages 等静态托管无需额外配置
//       Layout 为全局布局页（悬浮栏/弹窗），业务页面作为其子路由
//       页面标题统一由路由 meta / 路由参数派生，不在各页面硬编码
// ============================================================
import Vue from "vue";
import VueRouter from "vue-router";
import Layout from "../views/Layout.vue";
import Home from "../views/Home.vue";
import GroupView from "../views/GroupView.vue";
import EtfView from "../views/EtfView.vue";
import ToolsView from "../views/ToolsView.vue";
// 书签数据：用于按分组下标解析分组页标题
import DATA from "../data";

// 安装路由插件
Vue.use(VueRouter);

// 默认标题：未命中路由专属标题时回退使用
const DEFAULT_TITLE = "游戏书签";

/**
 * 根据目标路由解析页面标题
 * - 优先取路由 meta.title
 * - 分组页动态拼接分组名，保证每个分组标题不同
 */
function resolveTitle(to) {
  if (to.name === "group") {
    const gi = Number(to.params.gi);
    const g = DATA.groups && DATA.groups[gi];
    return g ? g.name + " - " + DEFAULT_TITLE : DEFAULT_TITLE;
  }
  return (to.meta && to.meta.title) || DEFAULT_TITLE;
}

const router = new VueRouter({
  routes: [
    {
      // 布局路由：承载全局 UI，内部再渲染子页面
      path: "/",
      component: Layout,
      redirect: "/home",
      children: [
        // 主页面：模块（分组）选择
        { path: "home", name: "home", component: Home, meta: { title: "游戏书签" } },
        // 分组子页面：按分组下标进入（大号/小号…），标题动态拼接
        { path: "group/:gi", name: "group", component: GroupView, meta: { title: DEFAULT_TITLE } },
      ],
    },
    // ETF 数据查询页：无首页入口，直接访问 /#/etf 进入
    { path: "/etf", name: "etf", component: EtfView, meta: { title: "ETF数据查询" } },
    // 工具箱独立入口：图片水印 + Base64 转换，/#/tools 进入
    { path: "/tools", name: "tools", component: ToolsView, meta: { title: "工具箱" } },
    // 未知路径一律回主页面
    { path: "*", redirect: "/" },
  ],
});

// 路由切换后统一更新文档标题：单一来源，避免各页面散落硬编码
router.afterEach((to) => {
  document.title = resolveTitle(to);
});

export default router;
