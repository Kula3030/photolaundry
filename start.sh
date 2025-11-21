#!/bin/bash

# 像素洗衣机启动脚本

echo "🧺 像素洗衣机启动脚本"
echo "========================"
echo ""

# 检查Python是否安装
if ! command -v python3 &> /dev/null
then
    echo "❌ 错误: 未找到Python3"
    echo "请先安装Python 3.8或更高版本"
    echo "访问: https://www.python.org/downloads/"
    exit 1
fi

echo "✅ Python版本: $(python3 --version)"
echo ""

# 检查是否存在虚拟环境
if [ ! -d "venv" ]; then
    echo "📦 创建虚拟环境..."
    python3 -m venv venv
    echo "✅ 虚拟环境创建完成"
    echo ""
fi

# 激活虚拟环境
echo "🔌 激活虚拟环境..."
source venv/bin/activate

# 检查依赖是否安装
if [ ! -f "venv/.installed" ]; then
    echo "📥 安装依赖包..."
    pip install -r requirements.txt
    touch venv/.installed
    echo "✅ 依赖包安装完成"
    echo ""
fi

# 启动服务器
echo "🚀 启动服务器..."
echo ""
echo "📍 访问地址:"
echo "   - 网站: http://localhost:5000/index.html"
echo "   - API: http://localhost:5000/remove-background"
echo ""
echo "💡 按 Ctrl+C 停止服务器"
echo "========================"
echo ""

python3 server.py
