# 📚 图书管理系统

一个现代化的前后端分离的图书管理系统，使用 Node.js + Express + SQLite 作为后端，HTML + CSS + JavaScript + Tailwind CSS 作为前端。

## ✨ 功能特性

- 📖 **图书管理**：查看、添加、删除图书
- 🔍 **智能搜索**：按书名快速搜索图书
- 🎨 **现代化界面**：使用 Tailwind CSS 构建的响应式设计
- 💾 **本地数据库**：使用 SQLite 存储数据，无需额外安装
- 📱 **跨平台兼容**：支持桌面和移动设备
- ✅ **实时反馈**：操作成功后显示状态消息

## 🛠️ 技术栈

### 后端
- **Node.js**：JavaScript 运行时环境
- **Express**：Web 应用框架
- **SQLite3**：轻量级数据库
- **CORS**：跨域资源共享中间件

### 前端
- **HTML5**：页面结构
- **CSS3 + Tailwind CSS**：样式设计
- **原生 JavaScript**：交互逻辑
- **Font Awesome**：图标库

## 📁 项目结构

```
booksSystem/
├── backend/                    # 后端目录
│   ├── package.json           # 项目依赖配置
│   ├── server.js              # 后端主程序
│   ├── books.db               # SQLite 数据库文件（运行时生成）
│   └── node_modules/          # 依赖包目录
├── frontend/                  # 前端目录
│   ├── index.html             # 主页面
│   ├── style.css              # 自定义样式
│   └── script.js              # 前端逻辑
└── README.md                  # 项目说明文档
```

## 🚀 快速开始

### 1. 启动后端服务器

```bash
# 进入后端目录
cd backend

# 安装依赖（首次运行）
npm install

# 启动服务器
npm start
# 或者使用 nodemon 进行开发（热重载）
npm run dev
```

后端服务器将运行在：`http://localhost:3000`

### 2. 启动前端服务器

```bash
# 进入前端目录
cd frontend

# 启动 HTTP 服务器（多种方式任选其一）

# 方式一：使用 Python
python -m http.server 8080

# 方式二：使用 Node.js（如果已全局安装 http-server）
npx http-server -p 8080

# 方式三：使用 PHP
php -S localhost:8080
```

前端页面将运行在：`http://localhost:8080`

### 3. 访问系统

打开浏览器，访问：`http://localhost:8080`

## 📡 API 文档

后端提供以下 RESTful API 接口：

### 获取所有图书
```http
GET /api/books
```

**响应示例：**
```json
[
  {
    "id": 1,
    "title": "JavaScript 高级程序设计",
    "author": "Nicholas C. Zakas",
    "isbn": "9787115275790",
    "created_at": "2026-04-20 12:00:19"
  }
]
```

### 添加新书
```http
POST /api/books
Content-Type: application/json

{
  "title": "书名",
  "author": "作者",
  "isbn": "ISBN编号"
}
```

**响应示例：**
```json
{
  "id": 2,
  "title": "书名",
  "author": "作者",
  "isbn": "ISBN编号"
}
```

### 删除图书
```http
DELETE /api/books/{id}
```

**响应示例：**
```json
{
  "message": "图书删除成功"
}
```

### 搜索图书
```http
GET /api/books/search?q={搜索词}
```

**响应示例：**
```json
[
  {
    "id": 1,
    "title": "JavaScript 高级程序设计",
    "author": "Nicholas C. Zakas",
    "isbn": "9787115275790",
    "created_at": "2026-04-20 12:00:19"
  }
]
```

## 🖥️ 使用说明

### 添加图书
1. 在左侧"添加新书"表单中填写：
   - **书名**：图书标题（必填）
   - **作者**：作者姓名（必填）
   - **ISBN**：国际标准书号（必填）
2. 点击"添加图书"按钮
3. 成功后会看到确认消息，图书列表自动刷新

### 搜索图书
1. 在搜索框中输入书名关键词
2. 点击搜索按钮或按 Enter 键
3. 图书列表将显示匹配结果
4. 点击"清除搜索"返回完整列表

### 删除图书
1. 在图书列表中找到要删除的图书
2. 点击该行右侧的"删除"按钮
3. 在弹出的确认对话框中点击"删除"
4. 图书将被永久删除，列表自动刷新

### 刷新列表
点击"刷新列表"按钮可手动更新图书列表。

## 🔧 故障排除

### 常见问题

1. **后端无法启动**
   - 检查是否已安装 Node.js：`node --version`
   - 确保在 `backend` 目录中运行 `npm install`
   - 检查端口 3000 是否被占用

2. **前端无法访问后端**
   - 确认后端服务器正在运行（`http://localhost:3000`）
   - 检查浏览器控制台是否有 CORS 错误
   - 确保后端 CORS 中间件已正确配置

3. **数据库问题**
   - 确保有写入 `backend` 目录的权限
   - 检查 `books.db` 文件是否生成
   - 重启服务器以重新初始化数据库

4. **页面样式异常**
   - 检查网络连接，确保能加载 Tailwind CSS
   - 刷新页面或清除浏览器缓存

### 端口冲突解决方案

如果端口被占用，可以修改端口号：

**修改后端端口**（编辑 `backend/server.js`）：
```javascript
const PORT = 3001; // 改为其他端口
```

**修改前端 API 地址**（编辑 `frontend/script.js`）：
```javascript
const API_BASE_URL = 'http://localhost:3001/api'; // 同步修改
```

## 📱 响应式设计

系统支持各种屏幕尺寸：
- **桌面**：两栏布局，左侧表单右侧列表
- **平板**：自适应布局
- **手机**：单栏垂直布局，表格可水平滚动

## 📝 开发说明

### 添加新功能
1. **后端扩展**：在 `backend/server.js` 中添加新的路由
2. **前端扩展**：在 `frontend/script.js` 中添加新的函数
3. **样式调整**：修改 `frontend/style.css` 或直接使用 Tailwind 类

### 数据库迁移
如果需要修改数据库结构：
1. 删除 `backend/books.db` 文件
2. 修改 `backend/server.js` 中的 CREATE TABLE 语句
3. 重启服务器

### 部署建议
- **后端**：可部署到 Heroku、Railway、Vercel 等平台
- **前端**：可部署到 GitHub Pages、Netlify、Vercel 等平台
- **数据库**：生产环境建议使用 PostgreSQL 或 MySQL

## 📄 许可证

本项目仅供学习使用，遵循 MIT 许可证。

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request 来改进本项目。

---

**开始使用**：按照上面的"快速开始"步骤启动系统，享受管理图书的乐趣！



Gemini生成的prompt(仅供学习)
我想要开发一个“图书管理系统”，要求采用【前后端分离】的架构。请帮我完成以下任务：

1. **项目结构**：
   - 创建 `backend` 文件夹，使用 Node.js (Express) 搭建 RESTful API。
   - 创建 `frontend` 文件夹，使用简单的 HTML + CSS + JavaScript (可以使用 Tailwind CSS 美化)。
   - 使用 SQLite 作为数据库（直接在 backend 生成文件即可）。

2. **核心功能**：
   - 图书列表显示（从数据库读取）。
   - 添加新书（输入书名、作者、ISBN）。
   - 删除图书。
   - 搜索功能（按书名搜索）。

3. **自动化要求**：
   - 请自动在终端运行必要的安装命令（如 npm install express, cors, sqlite3）。
   - 请帮我写好前后端连接的逻辑（确保前端能成功访问后端接口）。
   - 在项目根目录创建一个 `README.md` 告诉我会如何运行这个系统。

现在，请开始分步骤构建这个项目，每完成一个重要阶段请停下来让我确认。