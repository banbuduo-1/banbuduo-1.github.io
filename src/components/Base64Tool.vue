<template>
  <!-- Base64 转换模块：文本 / 图片双向转换，全部在浏览器本地完成 -->
  <div class="b64-app">
    <!-- 左侧操作面板 -->
    <div class="b64-panel">
      <label for="b64Mode">转换模式</label>
      <select id="b64Mode" v-model="mode">
        <option value="text2b64">文本 → Base64</option>
        <option value="b64totext">Base64 → 文本</option>
        <option value="img2b64">图片 → Base64</option>
        <option value="b64toimg">Base64 → 图片</option>
      </select>

      <!-- 文本 to Base64 -->
      <template v-if="mode === 'text2b64'">
        <label for="b64TextIn">原始文本</label>
        <textarea id="b64TextIn" v-model="textIn" class="b64-textarea" rows="6"
                  placeholder="输入需要编码的文本，支持中文"></textarea>
        <div class="b64-btns">
          <button class="b64-btn" @click="encodeText">编码</button>
          <button class="b64-btn b64-btn-plain" @click="clearAll">清空</button>
        </div>
      </template>

      <!-- Base64 to 文本 -->
      <template v-else-if="mode === 'b64totext'">
        <label for="b64TextIn">Base64 字符串</label>
        <textarea id="b64TextIn" v-model="textIn" class="b64-textarea" rows="6"
                  placeholder="粘贴 Base64 字符串，换行和空格会自动忽略"></textarea>
        <div class="b64-btns">
          <button class="b64-btn" @click="decodeText">解码</button>
          <button class="b64-btn b64-btn-plain" @click="clearAll">清空</button>
        </div>
      </template>

      <!-- 图片 to Base64 -->
      <template v-else-if="mode === 'img2b64'">
        <label for="b64File">选择图片</label>
        <input id="b64File" ref="fileInput" type="file" accept="image/*" @change="onFileChange" />
        <div class="b64-hint">也可以直接 Ctrl+V 粘贴剪贴板中的图片</div>
        <button class="b64-btn b64-btn-plain" @click="clearAll">清空</button>
      </template>

      <!-- Base64 to 图片 -->
      <template v-else>
        <label for="b64TextIn">Base64 图片数据</label>
        <textarea id="b64TextIn" v-model="textIn" class="b64-textarea" rows="6"
                  placeholder="粘贴 data:image/...;base64,... 或纯 base64 字符串"></textarea>
        <div class="b64-btns">
          <button class="b64-btn" @click="decodeImage">解析预览</button>
          <button class="b64-btn b64-btn-plain" @click="clearAll">清空</button>
        </div>
      </template>

      <div class="b64-status">{{ status }}</div>
    </div>

    <!-- 右侧结果面板 -->
    <div class="b64-panel b64-result">
      <div class="b64-result-head">
        <span>结果</span>
        <button v-if="output" class="b64-copy" @click="copyOutput">复制</button>
      </div>

      <!-- 图片预览 -->
      <div v-if="mode === 'b64toimg'">
        <img v-if="imageUrl" class="b64-img" :src="imageUrl" alt="Base64 图片预览" />
        <div v-else class="b64-placeholder">解析成功后在此预览</div>
        <a v-if="imageUrl" class="b64-download" :href="imageUrl" :download="imageName">下载图片</a>
      </div>

      <!-- 文本结果 -->
      <template v-else>
        <textarea class="b64-textarea b64-output" rows="12" readonly
                  :value="output" placeholder="转换结果会显示在这里"></textarea>
        <div v-if="byteInfo" class="b64-hint">{{ byteInfo }}</div>
      </template>
    </div>
  </div>
</template>

<script>
export default {
  name: "Base64Tool",

  data() {
    return {
      mode: "text2b64",   // 当前转换模式
      textIn: "",         // 输入文本 / Base64 字符串
      output: "",         // 转换结果（文本类）
      imageUrl: "",       // Base64 解析出的图片 data URL
      imageName: "base64-image.png", // 下载文件名
      byteInfo: "",       // 结果体积提示
      status: "",         // 状态提示
    };
  },

  watch: {
    // 切换模式时清空输入输出，避免不同模式数据串用
    mode() {
      this.clearAll();
    },
  },

  mounted() {
    // 支持直接粘贴图片（仅图片转 Base64 模式）
    document.addEventListener("paste", this.onPaste);
  },

  beforeDestroy() {
    document.removeEventListener("paste", this.onPaste);
  },

  methods: {
    /** 文本 → Base64：先用 TextEncoder 取 UTF-8 字节，保证中文不乱码 */
    encodeText() {
      if (!this.textIn) {
        this.status = "请先输入文本";
        return;
      }
      try {
        const bytes = new TextEncoder().encode(this.textIn);
        let bin = "";
        // 分块拼接，避免超大文本触发参数长度上限
        for (let i = 0; i < bytes.length; i += 8192) {
          bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 8192));
        }
        this.output = btoa(bin);
        this.byteInfo = "Base64 长度：" + this.output.length + " 字符";
        this.status = "编码成功";
      } catch (e) {
        this.status = "编码失败：" + (e.message || "文本无法编码");
      }
    },

    /** Base64 → 文本：先剔除空白字符，再按 UTF-8 解码 */
    decodeText() {
      const raw = String(this.textIn || "").replace(/\s/g, "");
      if (!raw) {
        this.status = "请先粘贴 Base64 字符串";
        return;
      }
      try {
        const bin = atob(raw);
        const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
        this.output = new TextDecoder("utf-8", { fatal: false }).decode(bytes);
        this.byteInfo = "解码后长度：" + this.output.length + " 字符";
        this.status = "解码成功";
      } catch (e) {
        this.output = "";
        this.byteInfo = "";
        this.status = "Base64 格式无效，无法解码";
      }
    },

    /** 选择本地图片，读取为 data URL */
    onFileChange(e) {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      this.readImageFile(file);
    },

    /** 读取图片文件并输出 Base64（含 data URL 前缀） */
    readImageFile(file) {
      if (!/^image\//.test(file.type)) {
        this.status = "请选择图片文件";
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        this.output = String(reader.result || "");
        this.imageName = "base64-image." + (file.type.split("/")[1] || "png");
        // 体积换算为 KB，便于判断数据大小
        this.byteInfo = "原图大小：" + (file.size / 1024).toFixed(1) + " KB";
        this.status = "图片已转为 Base64";
      };
      reader.onerror = () => {
        this.status = "读取图片失败";
      };
      reader.readAsDataURL(file);
    },

    /** Base64 → 图片：补全前缀后用 Image 校验能否解析 */
    decodeImage() {
      const raw = String(this.textIn || "").trim();
      if (!raw) {
        this.status = "请先粘贴 Base64 图片数据";
        return;
      }
      // 纯 base64 时默认按 png 补全前缀
      const dataUrl = raw.startsWith("data:image/") ? raw : "data:image/png;base64," + raw.replace(/\s/g, "");
      const img = new Image();
      img.onload = () => {
        this.imageUrl = dataUrl;
        // 从 data URL 中提取图片格式作为扩展名
        const mime = (dataUrl.match(/^data:image\/([a-zA-Z0-9.+-]+)/) || [])[1] || "png";
        this.imageName = "base64-image-" + Date.now() + "." + mime.replace("jpeg", "jpg");
        this.byteInfo = "图片尺寸：" + img.width + " × " + img.height;
        this.status = "解析成功";
      };
      img.onerror = () => {
        this.imageUrl = "";
        this.byteInfo = "";
        this.status = "Base64 数据无效，无法解析为图片";
      };
      img.src = dataUrl;
    },

    /** 剪贴板粘贴图片：仅在图片转 Base64 模式下接管 */
    onPaste(e) {
      if (this.mode !== "img2b64") return;
      const items = e.clipboardData && e.clipboardData.items;
      if (!items) return;
      for (const item of items) {
        if (item.kind !== "file" || !/^image\//.test(item.type)) continue;
        const file = item.getAsFile();
        if (file) {
          e.preventDefault();
          this.readImageFile(file);
        }
        break;
      }
    },

    /** 复制结果：优先使用剪贴板 API，失败时回退到选中复制 */
    copyOutput() {
      const text = this.output;
      if (!text) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          () => { this.status = "已复制到剪贴板"; },
          () => { this.fallbackCopy(text); }
        );
      } else {
        this.fallbackCopy(text);
      }
    },

    /** 兼容旧浏览器的复制方式 */
    fallbackCopy(text) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        this.status = "已复制到剪贴板";
      } catch (e) {
        this.status = "复制失败，请手动选择复制";
      }
      document.body.removeChild(ta);
    },

    /** 清空全部输入输出 */
    clearAll() {
      this.textIn = "";
      this.output = "";
      this.imageUrl = "";
      this.byteInfo = "";
      this.status = "";
      // 重置文件选择，保证同一文件可再次选择
      if (this.$refs.fileInput) this.$refs.fileInput.value = "";
    },
  },
};
</script>

<style scoped>
/* 两栏布局：左侧操作，右侧结果 */
.b64-app {
  display: grid;
  grid-template-columns: 380px 1fr;
  gap: 18px;
  align-items: start;
}

.b64-panel {
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 14px;
  background: #fff;
}

label {
  display: block;
  font-size: 12px;
  color: #374151;
  margin: 10px 0 6px;
}
label:first-child {
  margin-top: 0;
}

select,
input[type="file"],
.b64-textarea {
  width: 100%;
  box-sizing: border-box;
  padding: 10px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  outline: none;
  background: #fff;
  font-size: 14px;
}

.b64-textarea {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 12px;
  line-height: 1.6;
  resize: vertical;
  word-break: break-all;
}

/* 结果区等高展示，避免空白面板过矮 */
.b64-output {
  min-height: 220px;
  background: #f9fafb;
}

.b64-btns {
  display: flex;
  gap: 8px;
  margin-top: 10px;
}

.b64-btn {
  flex: 1;
  padding: 10px 12px;
  border: 1px solid #111827;
  border-radius: 8px;
  background: #111827;
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}
.b64-btn-plain {
  background: #fff;
  color: #111827;
}

.b64-hint {
  margin-top: 6px;
  font-size: 12px;
  color: #6b7280;
  line-height: 1.5;
}

.b64-status {
  margin-top: 10px;
  min-height: 18px;
  font-size: 12px;
  color: #111827;
  word-break: break-word;
}

/* 结果面板 */
.b64-result-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
  font-size: 12px;
  color: #374151;
}

.b64-copy {
  padding: 4px 10px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  background: #fff;
  font-size: 12px;
  color: #111827;
  cursor: pointer;
}

.b64-img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 8px;
  background: #f3f4f6;
}

.b64-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  aspect-ratio: 4 / 3;
  border-radius: 8px;
  background: #f3f4f6;
  font-size: 13px;
  color: #9ca3af;
}

.b64-download {
  display: block;
  margin-top: 12px;
  padding: 10px 12px;
  border: 1px solid #111827;
  border-radius: 8px;
  text-align: center;
  font-size: 14px;
  font-weight: 600;
  color: #111827;
  text-decoration: none;
}

/* 窄屏改为上下排列 */
@media (max-width: 980px) {
  .b64-app {
    grid-template-columns: 1fr;
  }
}
</style>
