# 🧺 像素洗衣机 - Pixel Laundry

一个超可爱的像素风格抠图网站！把你的图片丢进洗衣机，让它焕然一新！✨

## 🎮 功能特点

- 🎨 **可爱的像素风格设计** - 8-bit游戏风格的界面，满满的童趣
- 📸 **简单的图片上传** - 点击或拖拽上传，操作超简单
- 🎯 **拖拽交互** - 把图片变成衣服，拖进洗衣机里
- 🌀 **洗衣机动画** - 逼真的旋转动画，仿佛真的在洗衣服
- 🔊 **可爱音效** - 洗衣机运转声音和完成提示音
- 🎭 **智能抠图** - 自动移除图片背景
- 💾 **一键下载** - 处理完成后直接下载PNG格式
- 🎊 **隐藏彩蛋** - 完成后按空格键有惊喜！

## 🚀 快速开始

### 本地运行

1. 克隆或下载这个项目
2. 用浏览器打开 `index.html`
3. 开始使用！

就这么简单！不需要安装任何依赖。

### 使用方法

1. **上传图片**
   - 点击上传区域选择图片
   - 或者直接拖拽图片到上传区域

2. **拖进洗衣机**
   - 图片会变成一件挂着的"衣服"
   - 用鼠标拖动衣服到洗衣机里

3. **等待处理**
   - 洗衣机会开始旋转
   - 播放可爱的音效
   - 大约3-5秒完成处理

4. **下载结果**
   - 处理完成后可以下载抠好的图片
   - 点击"再洗一张"可以继续处理新图片

## 🔧 配置抠图 API

项目默认使用模拟的抠图效果。如果想要更好的抠图效果，可以配置以下任一API：

### 方案1: Remove.bg (推荐)

1. 访问 [remove.bg](https://www.remove.bg/api) 注册账号
2. 获取免费的 API Key（每月50次免费）
3. 在 `script.js` 中找到这一行：
   ```javascript
   const API_KEY = 'YOUR_REMOVE_BG_API_KEY';
   ```
4. 替换为你的真实 API Key

### 方案2: 使用其他抠图API

你也可以替换成其他抠图服务，只需修改 `script.js` 中的 `removeBackground()` 函数。

流行的替代方案：
- **Clipdrop API**: https://clipdrop.co/apis
- **PhotoRoom API**: https://www.photoroom.com/api
- **本地部署**: 使用开源方案如 [rembg](https://github.com/danielgatis/rembg)

## 📁 项目结构

```
photolaundry/
├── index.html      # 主页面
├── style.css       # 像素风格样式
├── script.js       # 交互逻辑和抠图功能
└── README.md       # 项目说明
```

## 🎨 自定义

### 修改颜色主题

在 `style.css` 中修改这些变量：

```css
/* 主要渐变色 */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* 按钮颜色 */
.button-red { background: #ff6b6b; }
.button-yellow { background: #ffd93d; }
.button-green { background: #6bcf7f; }
```

### 调整动画速度

在 `style.css` 中找到对应的动画：

```css
.door-window.washing {
    animation: spin 2s linear infinite; /* 修改这里的 2s */
}
```

### 修改处理时间

在 `script.js` 的 `startWashing()` 函数中：

```javascript
setTimeout(() => {
    processImage();
}, 3500); // 修改这里的毫秒数
```

## 🌟 特色功能

### 彩蛋效果

处理完成后，在结果页面按下**空格键**，会有五彩纸屑效果！🎊

### 音效系统

项目使用 Web Audio API 生成音效，无需外部音频文件：
- 洗衣机运转声：低频循环声音
- 完成提示音：C大调和弦（C-E-G）

### 响应式设计

完美支持手机和平板设备，自适应屏幕尺寸。

## 🛠️ 技术栈

- **纯原生技术**: HTML5 + CSS3 + Vanilla JavaScript
- **无框架依赖**: 不需要React、Vue等框架
- **现代Web API**:
  - File API (文件上传)
  - Drag and Drop API (拖拽)
  - Canvas API (图像处理)
  - Web Audio API (音效)
  - Fetch API (网络请求)

## 📱 浏览器支持

- ✅ Chrome/Edge (推荐)
- ✅ Firefox
- ✅ Safari
- ✅ 移动端浏览器

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License - 随意使用和修改！

## 💡 灵感来源

这个项目结合了：
- 像素艺术的复古美学
- 游戏化的用户体验
- 实用的抠图工具

让枯燥的抠图工作变得有趣起来！

## 🎯 未来计划

- [ ] 添加更多洗衣机主题（科幻风、卡通风等）
- [ ] 支持批量处理多张图片
- [ ] 添加更多图片处理选项（压缩、裁剪等）
- [ ] PWA支持，可以安装到桌面
- [ ] 多语言支持

## 📞 联系方式

如果你有任何问题或建议，欢迎提Issue！

---

Made with 💖 and pixels

**Enjoy your pixel laundry! 🧺✨**
