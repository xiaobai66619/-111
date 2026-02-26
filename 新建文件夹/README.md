# 抽奖交互界面

本仓库包含一个简单的网页抽奖程序，用户先选择一个选项，再点击“抽奖”按钮开始抽奖；中奖与否会重定向到对应页面。

## 本地运行

1. 双击打开 `index.html` 或在浏览器中供本地服务器访问。
2. 也可运行：
   ```powershell
   cd "C:\Users\yuans\Desktop\新建文件夹"
   python -m http.server 8000
   ```
   然后访问 http://localhost:8000/index.html

## 在线部署（GitHub Pages）

1. 创建 GitHub 仓库并推送本项目。
2. 在仓库 `Settings` -> `Pages` 中选择 `main` 分支的根目录作为发布源。
3. 数分钟后访问 `https://<你的用户名>.github.io/<仓库名>/` 就可以打开网页。

页面包含：
- `index.html` 主页面
- `win.html` 中奖页
- `lose.html` 未中奖页
- `style.css` 样式
- `script.js` 逻辑代码

可根据需要修改权重或样式，提交后 GitHub Pages 会自动更新。
