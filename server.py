#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
像素洗衣机后端服务
使用 Flask + rembg 提供图片抠图API
"""

from flask import Flask, request, send_file, send_from_directory, jsonify
from flask_cors import CORS
from rembg import remove
from PIL import Image
import io
import os
import logging

# 配置日志
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# 获取当前脚本所在目录
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# 创建Flask应用，设置静态文件夹为当前目录
app = Flask(__name__, static_folder=BASE_DIR, static_url_path='')
CORS(app)  # 允许跨域请求

@app.route('/')
def index():
    """主页"""
    return '''
    <html>
        <head>
            <meta charset="UTF-8">
            <title>像素洗衣机 API</title>
            <style>
                body {
                    font-family: 'Courier New', monospace;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    padding: 40px;
                    text-align: center;
                }
                h1 { font-size: 48px; text-shadow: 4px 4px 0 #000; }
                .status { color: #6bcf7f; font-size: 24px; }
                .endpoint { background: rgba(0,0,0,0.3); padding: 20px; margin: 20px auto; max-width: 600px; border-radius: 10px; }
                code { color: #ffd93d; }
                a { color: #6bcf7f; text-decoration: none; font-weight: bold; }
            </style>
        </head>
        <body>
            <h1>🧺 像素洗衣机 API</h1>
            <p class="status">✅ 服务运行正常</p>

            <div class="endpoint">
                <h3>📍 API 端点</h3>
                <p><code>POST /remove-background</code></p>
                <p>上传图片文件进行背景移除</p>
            </div>

            <div class="endpoint">
                <h3>🎨 访问网站</h3>
                <p><a href="/index.html">👉 点击这里打开洗衣机网站</a></p>
            </div>

            <p style="margin-top: 40px; color: #ffd93d;">Made with 💖 and Python</p>
        </body>
    </html>
    '''

@app.route('/remove-background', methods=['POST'])
def remove_background():
    """
    抠图API端点
    接收图片文件，返回移除背景后的PNG图片
    """
    try:
        # 检查是否有文件上传
        if 'image' not in request.files:
            logger.error('没有找到image字段')
            return jsonify({'error': '没有上传图片文件'}), 400

        file = request.files['image']

        # 检查文件名
        if file.filename == '':
            logger.error('文件名为空')
            return jsonify({'error': '文件名为空'}), 400

        # 读取上传的图片
        logger.info(f'收到文件: {file.filename}')
        input_image = file.read()

        # 使用rembg移除背景
        logger.info('开始处理图片...')
        output_image = remove(input_image)

        # 转换为PIL Image以便进一步处理
        output_pil = Image.open(io.BytesIO(output_image))

        # 保存到内存中的字节流
        img_io = io.BytesIO()
        output_pil.save(img_io, 'PNG', quality=95)
        img_io.seek(0)

        logger.info('图片处理完成')

        # 返回处理后的图片
        return send_file(
            img_io,
            mimetype='image/png',
            as_attachment=True,
            download_name='removed_background.png'
        )

    except Exception as e:
        logger.error(f'处理图片时出错: {str(e)}', exc_info=True)
        return jsonify({'error': f'处理失败: {str(e)}'}), 500

@app.route('/health')
def health():
    """健康检查端点"""
    return jsonify({
        'status': 'healthy',
        'service': '像素洗衣机 API',
        'version': '1.0.0'
    })

# 静态文件会自动通过 static_url_path='' 提供
# 所以 /index.html, /style.css, /script.js 等都可以直接访问

if __name__ == '__main__':
    logger.info('🧺 启动像素洗衣机服务器...')
    logger.info('📍 API端点: http://localhost:5000/remove-background')
    logger.info('🌐 网站地址: http://localhost:5000/index.html')

    # 运行服务器
    app.run(
        host='0.0.0.0',  # 允许外部访问
        port=5000,
        debug=True,  # 开发模式
        threaded=True  # 多线程处理
    )
