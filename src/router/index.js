// ============================================================
// 路由配置
// 说明：使用默认 hash 模式，GitHub Pages 等静态托管无需额外配置
//       Layout 为全局布局页（悬浮栏/弹窗），业务页面作为其子路由
// ============================================================
import Vue from "vue";
import VueRouter from "vue-router";
import Layout from "../views/Layout.vue";
import Home from "../views/Home.vue";
import GroupView from "../views/GroupView.vue";
import EtfView from "../views/EtfView.vue";
import ToolsView from "../views/ToolsView.vue";

// 安装路由插件
Vue.use(VueRouter);

export default new VueRouter({
  routes: [
    {
      // 布局路由：承载全局 UI，内部再渲染子页面
      path: "/",
      component: Layout,
      redirect: "/home",
      children: [
        // 主页面：模块（分组）选择
        { path: "home", name: "home", component: Home },
        // 分组子页面：按分组下标进入（大号/小号…）
        { path: "group/:gi", name: "group", component: GroupView },
      ],
    },
    // ETF 数据查询页：无首页入口，直接访问 /#/etf 进入
    { path: "/etf", name: "etf", component: EtfView ,title:"ETF数据查询"},
    // 工具箱独立入口：图片水印 + Base64 转换，/#/tools 进入
    { path: "/tools", name: "tools", component: ToolsView, title: "工具箱" },
    // 未知路径一律回主页面
    { path: "*", redirect: "/" },
  ],
});
