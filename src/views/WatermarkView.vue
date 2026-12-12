<template>
  <!-- 图片水印工具页：从独立 HTML 改造为 Vue 单文件组件，全部处理在浏览器本地完成 -->
  <main class="watermark-app">
    <!-- 左侧控制面板 -->
    <div class="panel">
      <router-link to="/home" class="wm-back">← 返回首页</router-link>
      <h1>图片水印</h1>

      <label for="fileInput">选择图片</label>
      <input id="fileInput" ref="fileInput" type="file" accept="image/*"
             :disabled="processing" @change="onFileChange" />

      <!-- Base64 图片输入 -->
      <label for="base64Input">或粘贴 Base64 图片数据</label>
      <textarea id="base64Input" ref="base64Input" v-model="base64Input" rows="3"
                class="wm-textarea" :disabled="processing"
                placeholder="粘贴 base64 图片数据（支持 data:image/...;base64,... 或纯 base64 字符串）"></textarea>
      <button class="wm-btn wm-btn-sub" :disabled="processing" @click="loadBase64">加载 Base64 图片</button>

      <label for="timeInput">输入时间</label>
      <input id="timeInput" v-model.trim="form.time" type="text" inputmode="numeric"
             :disabled="processing" placeholder="例如：20260304170622588" />

      <!-- 字体粗细 -->
      <label for="wmFontWeight">水印字体粗细</label>
      <select id="wmFontWeight" v-model="form.fontWeight" :disabled="processing">
        <option value="lighter">细体 (300)</option>
        <option value="normal">正常 (400)</option>
        <option value="500">中等 (500)</option>
        <option value="600">半粗 (600)</option>
        <option value="bold">加粗 (700)</option>
        <option value="800">特粗 (800)</option>
      </select>

      <!-- 透明度 -->
      <label for="wmAlpha">水印透明度</label>
      <input id="wmAlpha" ref="wmAlpha" v-model.number="form.alpha" type="range"
             min="0.1" max="0.8" step="0.05" :disabled="processing" />
      <div class="hint">{{ alphaText }}</div>

      <!-- 水印位置 -->
      <label for="wmPosition">水印位置</label>
      <select id="wmPosition" v-model="form.position" :disabled="processing">
        <option value="top-left">左上</option>
        <option value="top-center">上中</option>
        <option value="top-right">右上</option>
        <option value="center-left">左中</option>
        <option value="center">正中</option>
        <option value="center-right">右中</option>
        <option value="bottom-left">左下</option>
        <option value="bottom-center">下中</option>
        <option value="bottom-right">右下</option>
      </select>

      <!-- 倾斜角度 -->
      <label for="wmAngle">倾斜角度</label>
      <input id="wmAngle" ref="wmAngle" v-model.number="form.angle" type="range"
             min="-360" max="360" step="5" :disabled="processing" />
      <div class="hint">{{ angleText }}</div>

      <!-- 字体缩放 -->
      <label for="wmFontScale">字体缩放（%）</label>
      <input id="wmFontScale" ref="wmFontScale" v-model.number="form.fontScale" type="range"
             min="50" max="200" step="10" :disabled="processing" />
      <div class="hint">{{ fontScaleText }}</div>

      <!-- 左右边缘间距 -->
      <label for="wmPaddingX">左右边缘间距（%）</label>
      <input id="wmPaddingX" ref="wmPaddingX" v-model.number="form.paddingX" type="range"
             min="0" max="30" step="1" :disabled="processing" />
      <div class="hint">{{ paddingXText }}</div>

      <!-- 上下边缘间距 -->
      <label for="wmPaddingY">上下边缘间距（%）</label>
      <input id="wmPaddingY" ref="wmPaddingY" v-model.number="form.paddingY" type="range"
             min="0" max="30" step="1" :disabled="processing" />
      <div class="hint">{{ paddingYText }}</div>

      <!-- 图片旋转：每次 90° -->
      <label>图片旋转</label>
      <div class="rotate-group">
        <button :disabled="!canRotate" @click="rotateLeft">↺ 逆时针 90°</button>
        <button :disabled="!canRotate" @click="rotateRight">↻ 顺时针 90°</button>
      </div>
      <div class="rotate-degree-hint">{{ rotateHint }}</div>

      <button class="wm-btn" :disabled="!canApply" @click="applyWatermark">
        {{ processing ? '处理中...' : '生成带水印图片' }}
      </button>
      <div class="hint">{{ angleHint }}</div>
      <div class="status">{{ status }}</div>
    </div>

    <!-- 右侧预览区 -->
    <div class="preview">
      <div class="preview-grid">
        <figure>
          <figcaption>原图预览</figcaption>
          <img v-if="originalDataUrl" :src="originalDataUrl" :style="{ transform: originalTransform }"
               alt="原图预览" />
          <div v-else class="placeholder">请选择图片，或按 Ctrl+V 粘贴</div>
        </figure>
        <figure>
          <figcaption>水印后预览</figcaption>
          <img v-if="watermarkedDataUrl" :src="watermarkedDataUrl" alt="水印后预览" />
          <div v-else class="placeholder" :class="{ processing: processing }">
            {{ processing ? '处理中...' : '生成后在此预览' }}
          </div>
        </figure>
      </div>

      <div v-if="downloadUrl" class="actions">
        <a :href="downloadUrl" :download="downloadName">下载水印图</a>
      </div>
    </div>
  </main>
</template>

<script>
// 水印核心纯函数（保持与独立 HTML 一致的处理逻辑）
import {
  buildAuditWatermarkLines,
  addWatermarkToImageDataUrl,
  rotateImageDataUrl,
  dataUrlToBlob,
} from "../utils/watermark";

// 本地缓存键名，带前缀避免与同域其它页面冲突
const CACHE_KEY = "wmTool.config.v1";

// 需要缓存的字段名与默认值
const CACHE_FIELDS = [
  { key: "time", def: "" },
  { key: "fontWeight", def: "normal" },
  { key: "alpha", def: 0.8 },
  { key: "position", def: "bottom-right" },
  { key: "angle", def: 30 },
  { key: "fontScale", def: 100 },
  { key: "paddingX", def: 5 },
  { key: "paddingY", def: 5 },
];

// 非响应式的防抖时间戳与滚轮事件清理函数
let lastSaveTs = 0;

export default {
  name: "WatermarkView",

  data() {
    return {
      form: {
        time: "",
        fontWeight: "normal",
        alpha: 0.8,
        position: "bottom-right",
        angle: 30,
        fontScale: 100,
        paddingX: 5,
        paddingY: 5,
      },
      rotationDegrees: 0,   // 累计旋转角度（0/90/180/270，按 360 取模）
      base64Input: "",      // Base64 输入框内容
      originalDataUrl: "",  // 原图 data URL
      watermarkedDataUrl: "", // 水印后 data URL
      processing: false,    // 是否正在生成
      status: "",           // 状态提示
      downloadUrl: "",      // 下载用的 blob URL
      downloadName: "watermarked.jpg",
    };
  },

  computed: {
    alphaText() {
      return Math.round(Number(this.form.alpha) * 100) + "%";
    },
    angleText() {
      return this.form.angle + "°";
    },
    fontScaleText() {
      return this.form.fontScale + "%";
    },
    paddingXText() {
      return this.form.paddingX + "%";
    },
    paddingYText() {
      return this.form.paddingY + "%";
    },
    angleHint() {
      return `倾斜 ${this.form.angle}°。水印位置可调，所有处理均在本地浏览器完成。`;
    },
    rotateHint() {
      return "当前旋转 " + this.rotationDegrees + "°";
    },
    // 原图预览的视觉旋转（仅 CSS transform，不改变像素）
    originalTransform() {
      return this.rotationDegrees === 0 ? "" : `rotate(${this.rotationDegrees}deg)`;
    },
    canApply() {
      return Boolean(this.originalDataUrl) && !this.processing;
    },
    canRotate() {
      return Boolean(this.originalDataUrl) && !this.processing;
    },
  },

  watch: {
    // 表单任一参数变化：300ms 防抖保存，连续拖动滑块只写最后一次
    form: {
      handler() {
        this.autoSaveConfig();
      },
      deep: true,
    },
    // 旋转角度变化：一次性操作，立即保存
    rotationDegrees() {
      this.saveConfigNow();
    },
  },

  mounted() {
    // 标记独立页面，交给全局样式统一底色
    document.body.classList.add("wm-body");
    this.loadConfigFromCache();
    // 绑定滑块滚轮调节与剪贴板粘贴
    this.bindRangeWheel(this.$refs.wmAlpha, "alpha");
    this.bindRangeWheel(this.$refs.wmAngle, "angle");
    this.bindRangeWheel(this.$refs.wmFontScale, "fontScale");
    this.bindRangeWheel(this.$refs.wmPaddingX, "paddingX");
    this.bindRangeWheel(this.$refs.wmPaddingY, "paddingY");
    document.addEventListener("paste", this.onPaste);
  },

  beforeDestroy() {
    document.body.classList.remove("wm-body");
    document.removeEventListener("paste", this.onPaste);
    this._wheelCleanups.forEach((fn) => fn());
    this.revokeDownload();
  },

  created() {
    this._wheelCleanups = [];
  },

  methods: {
    // ---------- 配置缓存 ----------
    collectConfig() {
      const cfg = {};
      CACHE_FIELDS.forEach(({ key }) => {
        cfg[key] = this.form[key];
      });
      cfg.rotation = this.rotationDegrees;
      return cfg;
    },

    applyConfig(cfg) {
      if (!cfg || typeof cfg !== "object") return;
      CACHE_FIELDS.forEach(({ key }) => {
        if (cfg[key] !== undefined && cfg[key] !== null) {
          this.form[key] = cfg[key];
        }
      });
      const rot = Number(cfg.rotation);
      if ([0, 90, 180, 270].includes(rot)) this.rotationDegrees = rot;
    },

    autoSaveConfig() {
      const now = Date.now();
      if (now - lastSaveTs < 300) return;
      lastSaveTs = now;
      this.writeConfig();
    },

    saveConfigNow() {
      lastSaveTs = Date.now();
      this.writeConfig();
    },

    writeConfig() {
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify(this.collectConfig()));
      } catch (e) {
        /* 隐私模式 / 容量超限时静默忽略 */
      }
    },

    loadConfigFromCache() {
      try {
        const raw = localStorage.getItem(CACHE_KEY);
        if (!raw) return;
        this.applyConfig(JSON.parse(raw));
      } catch (e) {
        /* 损坏的缓存直接丢弃，不阻塞页面 */
      }
    },

    // ---------- 滑块滚轮调节 ----------
    bindRangeWheel(el, key) {
      if (!el) return;
      const handler = (e) => {
        e.preventDefault();
        const min = Number(el.min);
        const max = Number(el.max);
        const step = Number(el.step) || 1;
        const cur = Number(this.form[key]);
        const unit = e.shiftKey ? step * 10 : step;
        const next = Math.max(min, Math.min(max, cur + (e.deltaY < 0 ? unit : -unit)));
        // 修正浮点误差，避免出现 0.7500000001
        this.form[key] = Math.round(next / step) * step;
      };
      el.addEventListener("wheel", handler, { passive: false });
      this._wheelCleanups.push(() => el.removeEventListener("wheel", handler));
    },

    // ---------- 图片来源 ----------
    clearFileInput() {
      if (this.$refs.fileInput) this.$refs.fileInput.value = "";
    },

    clearWatermarkResult() {
      this.watermarkedDataUrl = "";
      this.revokeDownload();
    },

    revokeDownload() {
      if (this.downloadUrl) URL.revokeObjectURL(this.downloadUrl);
      this.downloadUrl = "";
    },

    resetRotation() {
      this.rotationDegrees = 0;
    },

    /** 文件选择 */
    onFileChange(e) {
      const file = e.target.files && e.target.files[0];
      if (!file) {
        this.originalDataUrl = "";
        this.clearWatermarkResult();
        this.resetRotation();
        return;
      }
      this.base64Input = "";
      this.clearWatermarkResult();
      this.status = "";

      const reader = new FileReader();
      reader.onload = () => {
        this.originalDataUrl = String(reader.result || "");
        this.resetRotation();
      };
      reader.onerror = () => {
        this.status = "读取文件失败";
      };
      reader.readAsDataURL(file);
    },

    /** Base64 图片加载 */
    loadBase64() {
      const raw = String(this.base64Input || "").trim();
      if (!raw) {
        this.status = "请粘贴 base64 图片数据";
        return;
      }
      this.clearWatermarkResult();
      this.status = "";

      // 未带 data:image 前缀时自动补全为 png
      const dataUrl = raw.startsWith("data:image/") ? raw : "data:image/png;base64," + raw;
      const testImg = new Image();
      testImg.onload = () => {
        this.originalDataUrl = dataUrl;
        this.clearFileInput();
        this.resetRotation();
        this.status = "Base64 图片加载成功";
      };
      testImg.onerror = () => {
        this.status = "Base64 数据无效，无法解析为图片";
      };
      testImg.src = dataUrl;
    },

    /** Ctrl+V 粘贴剪贴板图片 */
    onPaste(e) {
      const items = e.clipboardData && e.clipboardData.items;
      if (!items) return;
      for (const item of items) {
        if (item.kind !== "file" || !/^image\//.test(item.type)) continue;
        const file = item.getAsFile();
        if (!file) continue;
        e.preventDefault();

        this.clearFileInput();
        this.base64Input = "";
        this.clearWatermarkResult();

        const reader = new FileReader();
        reader.onload = () => {
          this.originalDataUrl = String(reader.result || "");
          this.resetRotation();
          this.status = '已粘贴图片，点击"生成带水印图片"';
        };
        reader.onerror = () => {
          this.status = "读取粘贴的图片失败";
        };
        reader.readAsDataURL(file);
        break;
      }
    },

    // ---------- 旋转 ----------
    rotateLeft() {
      this.rotationDegrees = ((this.rotationDegrees - 90) % 360 + 360) % 360;
    },
    rotateRight() {
      this.rotationDegrees = (this.rotationDegrees + 90) % 360;
    },

    // ---------- 生成水印 ----------
    async applyWatermark() {
      if (!this.originalDataUrl) {
        this.status = "请先选择图片或按 Ctrl+V 粘贴";
        return;
      }

      this.processing = true;
      this.status = "处理中...";

      try {
        const lines = buildAuditWatermarkLines(this.form.time);

        // 字体缩放百分比映射到字号比例
        const fontScaleVal = Number(this.form.fontScale);
        const fontSizeRatio = 0.045 * (fontScaleVal / 100);
        const minFontSize = Math.round(12 * fontScaleVal / 100);
        const maxFontSize = Math.round(48 * fontScaleVal / 100);

        // 先像素级旋转，再在旋转后的图片上加水印
        let baseDataUrl = this.originalDataUrl;
        if (this.rotationDegrees !== 0) {
          this.status = "旋转图片中...";
          baseDataUrl = await rotateImageDataUrl(baseDataUrl, this.rotationDegrees);
        }

        this.status = "添加水印中...";
        this.watermarkedDataUrl = await addWatermarkToImageDataUrl(baseDataUrl, lines, {
          fontWeight: this.form.fontWeight,
          alpha: Number(this.form.alpha),
          position: this.form.position,
          angle: Number(this.form.angle),
          paddingRatio: Number(this.form.paddingX) / 100,
          paddingRatioY: Number(this.form.paddingY) / 100,
          fontSizeRatio,
          minFontSize: Math.max(8, minFontSize),
          maxFontSize: Math.min(72, maxFontSize),
        });

        // 转 Blob 生成下载链接，避免另存为 .jfif
        const blob = dataUrlToBlob(this.watermarkedDataUrl);
        this.revokeDownload();
        this.downloadUrl = URL.createObjectURL(blob);
        this.downloadName = "watermarked-" + Date.now() + ".jpg";
        this.status = "完成";
      } catch (e) {
        this.status = e && e.message ? e.message : "生成失败";
      } finally {
        this.processing = false;
      }
    },
  },
};
</script>

<style scoped>
/* ---------- 页面容器 ---------- */
.watermark-app {
  max-width: 1100px;
  margin: 24px auto;
  display: grid;
  grid-template-columns: 380px 1fr;
  gap: 18px;
  align-items: start;
  padding: 0 16px 24px;
}

/* 返回首页 */
.wm-back {
  display: inline-block;
  font-size: 12px;
  color: #8a7b88;
  text-decoration: none;
  margin-bottom: 10px;
}
.wm-back:hover {
  color: #c25685;
}

/* ---------- 左侧面板 ---------- */
.panel {
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 14px;
  background: #fff;
}

h1 {
  font-size: 18px;
  margin: 0 0 12px;
}

label {
  display: block;
  font-size: 12px;
  color: #374151;
  margin: 10px 0 6px;
}

input[type="file"],
input[type="text"],
select,
.wm-textarea {
  width: 100%;
  box-sizing: border-box;
  padding: 10px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  outline: none;
  background: #fff;
  font-size: 14px;
}

input[type="text"],
.wm-textarea {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 12px;
}
.wm-textarea {
  resize: vertical;
}

input[type="range"] {
  width: 100%;
  cursor: ns-resize;
}

.hint {
  font-size: 12px;
  color: #6b7280;
  margin-top: 4px;
  line-height: 1.4;
}

/* 主按钮 */
.wm-btn {
  width: 100%;
  margin-top: 12px;
  padding: 10px 12px;
  border: 1px solid #111827;
  background: #111827;
  color: #fff;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  font-size: 14px;
}
.wm-btn-sub {
  margin-top: 6px;
  background: #374151;
  border-color: #374151;
}
.wm-btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.status {
  margin-top: 10px;
  font-size: 12px;
  color: #111827;
  white-space: pre-wrap;
  word-break: break-word;
}

/* ---------- 右侧预览区 ---------- */
.preview {
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 14px;
  background: #fff;
}

.preview-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

figure {
  margin: 0;
}

figcaption {
  font-size: 12px;
  color: #374151;
  margin-bottom: 8px;
}

img {
  width: 100%;
  height: auto;
  border-radius: 8px;
  background: #f3f4f6;
  display: block;
}

.placeholder {
  width: 100%;
  aspect-ratio: 4 / 3;
  border-radius: 8px;
  background: #f3f4f6;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  color: #9ca3af;
}
.placeholder.processing {
  color: #374151;
}

/* ---------- 操作按钮 ---------- */
.actions {
  display: flex;
  gap: 10px;
  margin-top: 12px;
}
.actions a {
  flex: 1;
  text-align: center;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid #111827;
  color: #111827;
  text-decoration: none;
  font-weight: 600;
}

/* ---------- 旋转按钮组 ---------- */
.rotate-group {
  display: flex;
  gap: 8px;
  margin-top: 8px;
  align-items: center;
}
.rotate-group button {
  width: auto;
  flex: 1;
  margin-top: 0;
  padding: 10px 8px;
  background: #fff;
  color: #111827;
  border: 1px solid #111827;
  border-radius: 8px;
  cursor: pointer;
  font-size: 13px;
}
.rotate-group button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.rotate-degree-hint {
  font-size: 12px;
  color: #6b7280;
  text-align: center;
  margin-top: 4px;
}

/* ---------- 响应式 ---------- */
@media (max-width: 980px) {
  .watermark-app {
    grid-template-columns: 1fr;
  }
  .preview-grid {
    grid-template-columns: 1fr;
  }
}
</style>
