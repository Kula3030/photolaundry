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

### 方法一: 自动启动（推荐）

**Windows用户:**
```bash
双击运行 start.bat
```

**Mac/Linux用户:**
```bash
./start.sh
```

脚本会自动：
- 创建Python虚拟环境
- 安装所有依赖
- 启动后端服务器

然后在浏览器访问: `http://localhost:5000/index.html`

### 方法二: 手动启动

1. **安装Python依赖**
   ```bash
   pip install -r requirements.txt
   ```

2. **启动后端服务**
   ```bash
   python server.py
   ```

3. **打开浏览器访问**
   ```
   http://localhost:5000/index.html
   ```

### 系统要求

- Python 3.8 或更高版本
- 至少 2GB 可用内存
- 现代浏览器（Chrome、Firefox、Safari等）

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

## 🔧 技术架构

本项目使用**完全免费的开源方案**，无需任何API密钥！

### 后端服务

- **Flask**: 轻量级Web框架
- **rembg**: 基于深度学习的背景移除库（使用U²-Net模型）
- **PIL/Pillow**: 图像处理库

### 抠图原理

使用最先进的 U²-Net 深度学习模型：
- 自动识别图片主体
- 精确分割前景和背景
- 保留细节（如头发丝）
- 100%本地处理，保护隐私

## 📁 项目结构

```
photolaundry/
├── index.html          # 前端主页面
├── style.css           # 像素风格样式
├── script.js           # 前端交互逻辑
├── server.py           # Flask后端服务
├── requirements.txt    # Python依赖列表
├── start.sh            # Linux/Mac启动脚本
├── start.bat           # Windows启动脚本
├── test.html           # 服务器测试页面
└── README.md           # 项目说明文档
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

### 前端
- **HTML5 + CSS3 + Vanilla JavaScript**: 纯原生技术，无框架依赖
- **现代Web API**:
  - File API (文件上传)
  - Drag and Drop API (拖拽交互)
  - Canvas API (图像预处理)
  - Web Audio API (音效生成)
  - Fetch API (与后端通信)

### 后端
- **Python 3.8+**: 主要编程语言
- **Flask 3.0**: Web框架
- **rembg 2.0**: AI抠图引擎（基于U²-Net）
- **Pillow**: 图像处理库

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
- [ ] 添加更多图片处理选项（压缩、裁剪、滤镜等）
- [ ] PWA支持，可以安装到桌面
- [ ] 多语言支持（英文、日文等）
- [ ] Docker容器化部署
- [ ] 云端部署教程（Heroku、Vercel等）

## 🔍 故障排除

### 问题：启动时提示找不到模块

**解决方案：**
```bash
# 确保在虚拟环境中安装依赖
pip install -r requirements.txt
```

### 问题：首次运行很慢

**原因：** rembg需要下载AI模型（约170MB），首次运行时会自动下载。

**解决方案：** 耐心等待，后续使用会很快。

### 问题：处理图片时出错

**可能原因：**
1. 图片文件太大（建议小于10MB）
2. 图片格式不支持（支持：JPG、PNG、WebP）
3. 内存不足

**解决方案：**
- 压缩图片后重试
- 确保系统有足够可用内存

### 问题：无法访问网页

**解决方案：**
1. 确认后端服务已启动
2. 检查端口5000是否被占用
3. 尝试访问 `http://127.0.0.1:5000/health` 检查服务状态

## 📞 联系方式

如果你有任何问题或建议，欢迎提Issue！

---

Made with 💖 and pixels

**Enjoy your pixel laundry! 🧺✨**
