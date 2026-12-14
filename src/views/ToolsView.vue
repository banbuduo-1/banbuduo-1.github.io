<template>
  <!-- 工具箱独立入口：水印 + Base64 转换，与游戏书签页面互不关联 -->
  <main class="tools-page">
    <!-- 页面头部与模块切换 -->
    <header class="tools-head">
      <div class="tools-title">工具</div>
      <div class="tools-sub">本地处理，数据不会上传到服务器</div>

      <nav class="tools-tabs">
        <button :class="{ active: tab === 'wm' }" @click="switchTab('wm')">图片水印</button>
        <button :class="{ active: tab === 'b64' }" @click="switchTab('b64')">Base64 转换</button>
      </nav>
    </header>

    <!-- 模块内容：按页签切换 -->
    <WatermarkTool v-if="tab === 'wm'" />
    <Base64Tool v-else />
  </main>
</template>

<script>
// 两个工具模块
import WatermarkTool from "./WatermarkView.vue";
import Base64Tool from "../components/Base64Tool.vue";

export default {
  name: "ToolsView",

  components: { WatermarkTool, Base64Tool },

  data() {
    return {
      tab: "wm", // 当前工具：wm 水印 / b64 Base64
    };
  },

  created() {
    // 支持 /#/tools?tab=b64 直接定位到指定工具
    const t = this.$route && this.$route.query && this.$route.query.tab;
    if (t === "b64" || t === "wm") this.tab = t;
  },

  mounted() {
    // 独立浅色页面，统一 body 底色
    document.body.classList.add("tools-body");
  },

  beforeDestroy() {
    document.body.classList.remove("tools-body");
  },

  methods: {
    /** 切换工具模块，同时同步到地址栏便于分享 */
    switchTab(t) {
      this.tab = t;
      if (this.$route.query.tab !== t) {
        this.$router.replace({ path: "/tools", query: { tab: t } }).catch(() => {});
      }
    },
  },
};
</script>

<style scoped>
/* 页面容器：居中定宽 */
.tools-page {
  max-width: 1100px;
  margin: 0 auto;
  padding: 24px 16px 32px;
}

/* 头部标题区 */
.tools-head {
  margin-bottom: 16px;
}
.tools-title {
  font-size: 20px;
  font-weight: 700;
  color: #111827;
}
.tools-sub {
  margin-top: 4px;
  font-size: 12px;
  color: #6b7280;
}

/* 模块切换页签：胶囊按钮 */
.tools-tabs {
  display: flex;
  gap: 8px;
  margin-top: 14px;
}
.tools-tabs button {
  padding: 8px 16px;
  border: 1px solid #d1d5db;
  border-radius: 999px;
  background: #fff;
  font-size: 13px;
  color: #374151;
  cursor: pointer;
}
.tools-tabs button.active {
  border-color: #111827;
  background: #111827;
  color: #fff;
  font-weight: 600;
}
</style>
