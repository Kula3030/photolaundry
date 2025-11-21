@echo off
chcp 65001 >nul
echo 🧺 像素洗衣机启动脚本
echo ========================
echo.

REM 检查Python是否安装
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ 错误: 未找到Python
    echo 请先安装Python 3.8或更高版本
    echo 访问: https://www.python.org/downloads/
    pause
    exit /b 1
)

echo ✅ Python版本:
python --version
echo.

REM 检查是否存在虚拟环境
if not exist "venv\" (
    echo 📦 创建虚拟环境...
    python -m venv venv
    echo ✅ 虚拟环境创建完成
    echo.
)

REM 激活虚拟环境
echo 🔌 激活虚拟环境...
call venv\Scripts\activate.bat

REM 检查依赖是否安装
if not exist "venv\.installed" (
    echo 📥 安装依赖包...
    pip install -r requirements.txt
    echo installed > venv\.installed
    echo ✅ 依赖包安装完成
    echo.
)

REM 启动服务器
echo 🚀 启动服务器...
echo.
echo 📍 访问地址:
echo    - 网站: http://localhost:5000/index.html
echo    - API: http://localhost:5000/remove-background
echo.
echo 💡 按 Ctrl+C 停止服务器
echo ========================
echo.

python server.py
