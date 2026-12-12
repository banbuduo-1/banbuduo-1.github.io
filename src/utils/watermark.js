// ============================================================
// 图片水印核心工具（从独立 HTML 页面抽取，保持纯函数，无 DOM 依赖）
// 说明：所有处理均在浏览器本地 Canvas 完成，不上传任何数据。
// ============================================================

/**
 * 格式化时间戳为“yyyy年MM月dd日 HH:mm:ss”中文格式。
 * 支持多种格式：14/16 位数字串、长串内嵌时间、已有格式字符串等。
 * @param {*} value 时间值
 * @returns {string} 格式化后的日期时间字符串
 */
export function formatHtldDatetime(value) {
  const raw = String(value || "").trim();
  if (!raw) return "";
  // 已经是“年月日”中文格式，直接返回
  if (/^\d{4}年\d{2}月\d{2}日\s+\d{2}:\d{2}:\d{2}$/.test(raw)) return raw;
  // 已经是标准横杠格式，直接返回
  if (/^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}:\d{2}$/.test(raw)) return raw;

  const fixed = raw.length >= 28 ? raw.slice(14, 30) : "";
  const fixedDigits = fixed && /^\d{16}$/.test(fixed) ? fixed.slice(0, 14) : "";
  const match = raw.match(/(\d{16})/) || raw.match(/(\d{14})/) || raw.match(/(\d{8})(\d{6})/);
  const matchDigits = match
    ? match[1] ? String(match[1]).slice(0, 14) : match[2] + match[3]
    : "";
  const digits = fixedDigits || matchDigits;
  if (!/^\d{14}$/.test(digits)) return raw;

  const yyyy = digits.slice(0, 4);
  const mm = digits.slice(4, 6);
  const dd = digits.slice(6, 8);
  const hh = digits.slice(8, 10);
  const mi = digits.slice(10, 12);
  const ss = digits.slice(12, 14);
  return `${yyyy}年${mm}月${dd}日 ${hh}:${mi}:${ss}`;
}

/**
 * 构建审核水印文本行。
 * @param {*} timeValue 时间值
 * @returns {string[]} 水印文本行数组
 */
export function buildAuditWatermarkLines(timeValue) {
  const timeText = formatHtldDatetime(timeValue);
  return ["4501032039558", "仅用于电信业务办理", String(timeText || "")].filter(Boolean);
}

/**
 * 计算动态字体大小（基于画布最小边，横竖屏均适配）。
 * @param {number} canvasWidth 画布宽度
 * @param {number} canvasHeight 画布高度
 * @param {object} options 配置项
 * @returns {number} 计算后的字体大小
 */
export function calcDynamicFontSize(canvasWidth, canvasHeight, options = {}) {
  const baseSize = Math.min(canvasWidth, canvasHeight);
  // 小图（宽或高小于 300px）使用更小的比例，防止水印遮挡图片
  const isSmallImage = canvasWidth < 300 || canvasHeight < 300;
  const defaultRatio = isSmallImage ? 0.025 : 0.045;
  const fontSizeRatio = Number.isFinite(options.fontSizeRatio) ? options.fontSizeRatio : defaultRatio;
  const minFontSize = Number.isFinite(options.minFontSize) ? options.minFontSize : (isSmallImage ? 8 : 14);
  const maxFontSize = Number.isFinite(options.maxFontSize) ? options.maxFontSize : 48;
  return Math.max(minFontSize, Math.min(maxFontSize, Math.round(baseSize * fontSizeRatio)));
}

/**
 * 给图片添加倾斜水印并返回新的 data URL。
 * @param {string} dataUrl 原图 data URL
 * @param {string[]} watermarkLines 水印文本行
 * @param {object} options 配置项（透明度、角度、位置、字体等）
 * @returns {Promise<string>} 水印后的 data URL
 */
export function addWatermarkToImageDataUrl(dataUrl, watermarkLines, options = {}) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const srcW = img.naturalWidth || img.width;
      const srcH = img.naturalHeight || img.height;

      // 低分辨率图片上采样：较短边低于 250px 时等比放大至 1000px，避免字体模糊
      const upscaleTrigger = Number.isFinite(options.upscaleTrigger) ? options.upscaleTrigger : 250;
      const upscaleTarget = Number.isFinite(options.upscaleTarget) ? options.upscaleTarget : 1000;
      const shorterSide = Math.min(srcW, srcH);
      const scale = shorterSide > 0 && shorterSide < upscaleTrigger ? upscaleTarget / shorterSide : 1;

      const canvas = document.createElement("canvas");
      canvas.width = Math.round(srcW * scale);
      canvas.height = Math.round(srcH * scale);
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        resolve(dataUrl);
        return;
      }

      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      const paddingRatio = Number.isFinite(options.paddingRatio) ? options.paddingRatio : 0;
      const paddingRatioY = Number.isFinite(options.paddingRatioY) ? options.paddingRatioY : paddingRatio;
      const alpha = Number.isFinite(options.alpha) ? options.alpha : 0.45;
      const color = typeof options.color === "string" ? options.color : "#ff0000";
      const fontFamily = typeof options.fontFamily === "string" ? options.fontFamily : "sans-serif";
      const fontWeight = typeof options.fontWeight === "string" ? options.fontWeight : "normal";
      const angle = Number.isFinite(options.angle) ? options.angle : 30;

      const padding = Math.max(4, Math.round(canvas.width * paddingRatio));
      const paddingY = Math.max(4, Math.round(canvas.height * paddingRatioY));
      const fontSize = calcDynamicFontSize(canvas.width, canvas.height, options);
      const lineGap = Math.max(4, Math.round(fontSize * 0.15));
      const lineHeight = fontSize + lineGap;

      const lines = Array.isArray(watermarkLines) ? watermarkLines : [String(watermarkLines || "")];
      const safeLines = lines.map((v) => String(v || "").trim()).filter(Boolean);
      if (!safeLines.length) {
        resolve(dataUrl);
        return;
      }

      ctx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;

      // 旋转前计算文本块尺寸，确保旋转后不溢出
      const blockHeight = safeLines.length * lineHeight - lineGap;
      let maxTextWidth = 0;
      safeLines.forEach((line) => {
        const w = ctx.measureText(line).width;
        if (w > maxTextWidth) maxTextWidth = w;
      });
      const angleRad = (angle * Math.PI) / 180;
      const rotatedWidth = Math.abs(maxTextWidth * Math.cos(angleRad)) + Math.abs(blockHeight * Math.sin(angleRad));
      const rotatedHeight = Math.abs(maxTextWidth * Math.sin(angleRad)) + Math.abs(blockHeight * Math.cos(angleRad));

      const position = typeof options.position === "string" && options.position ? options.position : "bottom-right";
      const posH = position.includes("left") ? "left" : position.includes("right") ? "right" : "center";
      const posV = position.includes("top") ? "top" : position.includes("bottom") ? "bottom" : "center";

      let startX, startY;
      if (posH === "left") startX = padding + rotatedWidth / 2;
      else if (posH === "right") startX = canvas.width - padding - rotatedWidth / 2;
      else startX = canvas.width / 2;

      if (posV === "top") startY = paddingY + rotatedHeight / 2;
      else if (posV === "bottom") startY = canvas.height - paddingY - rotatedHeight / 2;
      else startY = canvas.height / 2;

      ctx.save();
      ctx.translate(startX, startY);
      ctx.rotate(-angleRad);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;

      safeLines.forEach((line, i) => {
        const yOffset = i * lineHeight - blockHeight / 2 + lineHeight / 2;
        ctx.fillText(line, 0, yOffset);
      });

      ctx.restore();
      resolve(canvas.toDataURL("image/jpeg", 0.92));
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

/**
 * 将图片按指定角度做像素级旋转，返回新的 data URL。
 * 90°/270° 时自动交换画布宽高，确保最终图片尺寸正确。
 * @param {string} dataUrl 原图 data URL
 * @param {number} degrees 旋转角度
 * @returns {Promise<string>} 旋转后的 data URL
 */
export function rotateImageDataUrl(dataUrl, degrees) {
  return new Promise((resolve) => {
    const normalized = ((Number(degrees) || 0) % 360 + 360) % 360;
    if (normalized === 0) {
      resolve(dataUrl);
      return;
    }
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const srcW = img.naturalWidth || img.width;
      const srcH = img.naturalHeight || img.height;
      const angleRad = (normalized * Math.PI) / 180;
      const swap = normalized === 90 || normalized === 270;
      const canvas = document.createElement("canvas");
      canvas.width = swap ? srcH : srcW;
      canvas.height = swap ? srcW : srcH;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        resolve(dataUrl);
        return;
      }
      ctx.save();
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate(angleRad);
      ctx.drawImage(img, -srcW / 2, -srcH / 2, srcW, srcH);
      ctx.restore();
      resolve(canvas.toDataURL("image/jpeg", 0.92));
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

/**
 * 将 data URL 转换为 Blob，解决 JPEG 另存为 .jfif 的问题。
 * @param {string} dataUrl data URL
 * @returns {Blob} 二进制对象
 */
export function dataUrlToBlob(dataUrl) {
  const parts = dataUrl.split(",");
  const mime = (parts[0].match(/:(.*?);/) || [])[1] || "image/jpeg";
  const bstr = atob(parts[1]);
  const n = bstr.length;
  const u8arr = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    u8arr[i] = bstr.charCodeAt(i);
  }
  return new Blob([u8arr], { type: mime });
}
