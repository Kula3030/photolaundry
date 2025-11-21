// 全局变量
let uploadedFile = null;
let originalImageUrl = null;

// DOM 元素
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const clothesPreview = document.getElementById('clothesPreview');
const clothesItem = document.getElementById('clothesItem');
const clothesImage = document.getElementById('clothesImage');
const washingMachine = document.getElementById('washingMachine');
const doorWindow = document.getElementById('doorWindow');
const washingImage = document.getElementById('washingImage');
const waterEffect = document.getElementById('waterEffect');
const processingStatus = document.getElementById('processingStatus');
const statusText = document.getElementById('statusText');
const resultArea = document.getElementById('resultArea');
const resultImage = document.getElementById('resultImage');
const downloadBtn = document.getElementById('downloadBtn');
const restartBtn = document.getElementById('restartBtn');
const washingSound = document.getElementById('washingSound');
const completeSound = document.getElementById('completeSound');

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    initEventListeners();
    createWashingSound();
    createCompleteSound();
});

// 初始化事件监听器
function initEventListeners() {
    // 点击上传区域
    uploadArea.addEventListener('click', () => {
        fileInput.click();
    });

    // 文件选择
    fileInput.addEventListener('change', handleFileSelect);

    // 拖拽上传
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.classList.add('dragover');
    });

    uploadArea.addEventListener('dragleave', () => {
        uploadArea.classList.remove('dragover');
    });

    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('dragover');
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
            handleFile(file);
        }
    });

    // 衣服拖拽到洗衣机
    clothesItem.addEventListener('dragstart', handleDragStart);
    clothesItem.addEventListener('dragend', handleDragEnd);

    washingMachine.addEventListener('dragover', handleDragOver);
    washingMachine.addEventListener('dragleave', handleDragLeave);
    washingMachine.addEventListener('drop', handleDrop);

    // 按钮事件
    downloadBtn.addEventListener('click', downloadResult);
    restartBtn.addEventListener('click', restart);
}

// 处理文件选择
function handleFileSelect(e) {
    const file = e.target.files[0];
    if (file) {
        handleFile(file);
    }
}

// 处理文件
function handleFile(file) {
    if (!file.type.startsWith('image/')) {
        alert('请上传图片文件！');
        return;
    }

    uploadedFile = file;
    const reader = new FileReader();

    reader.onload = (e) => {
        originalImageUrl = e.target.result;
        clothesImage.src = originalImageUrl;
        uploadArea.style.display = 'none';
        clothesPreview.style.display = 'block';
    };

    reader.readAsDataURL(file);
}

// 拖拽开始
function handleDragStart(e) {
    clothesItem.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
}

// 拖拽结束
function handleDragEnd(e) {
    clothesItem.classList.remove('dragging');
}

// 拖拽经过洗衣机
function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    washingMachine.classList.add('drag-over');
}

// 拖拽离开洗衣机
function handleDragLeave(e) {
    washingMachine.classList.remove('drag-over');
}

// 放入洗衣机
function handleDrop(e) {
    e.preventDefault();
    washingMachine.classList.remove('drag-over');

    // 隐藏衣服预览
    clothesPreview.style.display = 'none';

    // 开始洗衣服动画
    startWashing();
}

// 开始洗衣服
function startWashing() {
    // 显示图片在洗衣机里
    washingImage.src = originalImageUrl;
    washingImage.style.display = 'block';

    // 开始旋转动画
    doorWindow.classList.add('washing');

    // 播放音效
    playWashingSound();

    // 显示处理状态
    setTimeout(() => {
        processingStatus.style.display = 'block';
        statusText.textContent = '正在清洗中...';
    }, 500);

    // 模拟处理过程（3秒后）
    setTimeout(() => {
        statusText.textContent = '即将完成...';
    }, 2000);

    // 3秒后开始抠图处理
    setTimeout(() => {
        processImage();
    }, 3500);
}

// 处理图片（抠图）
async function processImage() {
    try {
        statusText.textContent = '正在精细处理...';

        // 使用客户端方案：RemoveBG API
        // 注意：这需要API密钥，用户需要在 https://www.remove.bg/api 获取
        const removedBgImage = await removeBackground(uploadedFile);

        // 停止动画和音效
        doorWindow.classList.remove('washing');
        stopWashingSound();
        playCompleteSound();

        // 显示结果
        showResult(removedBgImage);

    } catch (error) {
        console.error('处理失败:', error);
        statusText.textContent = '处理失败，请重试...';

        // 3秒后允许重试
        setTimeout(() => {
            restart();
        }, 3000);
    }
}

// 移除背景（使用本地后端API）
async function removeBackground(file) {
    try {
        // 使用本地Flask服务器进行抠图
        const API_URL = window.location.origin + '/remove-background';

        const formData = new FormData();
        formData.append('image', file);

        const response = await fetch(API_URL, {
            method: 'POST',
            body: formData,
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.error || 'API请求失败');
        }

        // 将响应转换为blob
        const blob = await response.blob();
        return URL.createObjectURL(blob);

    } catch (error) {
        console.error('抠图失败:', error);
        // 如果后端服务不可用，提示用户
        throw new Error('无法连接到服务器，请确保后端服务正在运行 (python server.py)');
    }
}

// 模拟背景移除效果（当没有API密钥时使用）
function simulateBackgroundRemoval() {
    return new Promise((resolve) => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const img = new Image();

        img.onload = () => {
            canvas.width = img.width;
            canvas.height = img.height;

            // 绘制原图
            ctx.drawImage(img, 0, 0);

            // 获取图像数据
            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const data = imageData.data;

            // 简单的边缘保留效果（模拟抠图）
            // 这只是一个演示，实际效果有限
            for (let i = 0; i < data.length; i += 4) {
                const r = data[i];
                const g = data[i + 1];
                const b = data[i + 2];

                // 简单的色度键控（这只是演示）
                const brightness = (r + g + b) / 3;
                if (brightness > 200) {
                    // 亮色部分变透明（模拟背景移除）
                    data[i + 3] = Math.max(0, 255 - brightness);
                }
            }

            ctx.putImageData(imageData, 0, 0);
            resolve(canvas.toDataURL('image/png'));
        };

        img.src = originalImageUrl;
    });
}

// 显示结果
function showResult(imageUrl) {
    processingStatus.style.display = 'none';
    washingImage.style.display = 'none';

    resultImage.src = imageUrl;
    resultArea.style.display = 'block';

    // 添加完成动画
    resultArea.style.animation = 'float 3s ease-in-out infinite';
}

// 下载结果
function downloadResult() {
    const link = document.createElement('a');
    link.href = resultImage.src;
    link.download = 'laundry-cleaned-' + Date.now() + '.png';
    link.click();
}

// 重新开始
function restart() {
    // 重置所有状态
    uploadedFile = null;
    originalImageUrl = null;

    // 重置显示
    uploadArea.style.display = 'block';
    clothesPreview.style.display = 'none';
    processingStatus.style.display = 'none';
    resultArea.style.display = 'none';
    washingImage.style.display = 'none';

    // 清空图片
    clothesImage.src = '';
    washingImage.src = '';
    resultImage.src = '';

    // 重置文件输入
    fileInput.value = '';

    // 停止所有动画
    doorWindow.classList.remove('washing');
}

// 创建洗衣机声音
function createWashingSound() {
    // 使用 Web Audio API 生成简单的洗衣机声音
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();

    window.playWashingAudio = () => {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.value = 100;
        oscillator.type = 'sine';

        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 2);

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 2);
    };
}

// 播放洗衣机音效
function playWashingSound() {
    if (window.playWashingAudio) {
        // 循环播放
        window.washingSoundInterval = setInterval(() => {
            window.playWashingAudio();
        }, 2000);
        window.playWashingAudio();
    }
}

// 停止洗衣机音效
function stopWashingSound() {
    if (window.washingSoundInterval) {
        clearInterval(window.washingSoundInterval);
    }
}

// 创建完成音效
function createCompleteSound() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();

    window.playCompleteAudio = () => {
        // 播放一个愉快的完成音效
        const frequencies = [523.25, 659.25, 783.99]; // C, E, G (C大调和弦)

        frequencies.forEach((freq, index) => {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            oscillator.frequency.value = freq;
            oscillator.type = 'sine';

            const startTime = audioContext.currentTime + index * 0.1;
            gainNode.gain.setValueAtTime(0.2, startTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + 0.5);

            oscillator.start(startTime);
            oscillator.stop(startTime + 0.5);
        });
    };
}

// 播放完成音效
function playCompleteSound() {
    if (window.playCompleteAudio) {
        window.playCompleteAudio();
    }
}

// 添加一些可爱的彩蛋效果
document.addEventListener('keydown', (e) => {
    // 按空格键显示彩蛋
    if (e.code === 'Space' && resultArea.style.display === 'block') {
        createConfetti();
    }
});

// 创建五彩纸屑效果
function createConfetti() {
    const colors = ['#ff6b6b', '#ffd93d', '#6bcf7f', '#667eea', '#764ba2'];

    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * window.innerWidth + 'px';
            confetti.style.top = '-10px';
            confetti.style.borderRadius = '50%';
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '9999';

            document.body.appendChild(confetti);

            const animation = confetti.animate([
                { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
                { transform: `translateY(${window.innerHeight + 10}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
            ], {
                duration: 2000 + Math.random() * 1000,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            });

            animation.onfinish = () => {
                confetti.remove();
            };
        }, i * 30);
    }
}
