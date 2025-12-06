# MERN Stack 消息应用

一个完整的 MERN（MongoDB + Express + React + Node.js）技术栈示例项目。

## 项目结构

```
MERN/
├── client/          # React 前端
├── server/         # Express 后端
└── README.md       # 项目说明
```

## 技术栈

- **前端**: React 19.2.1
- **后端**: Node.js + Express 4.18.2
- **数据库**: MongoDB + Mongoose 9.0.0
- **HTTP 客户端**: Axios

## 功能特性

- ✅ 消息列表显示
- ✅ 创建新消息
- ✅ MongoDB 数据持久化
- ✅ RESTful API
- ✅ 前后端分离架构

## 快速开始

### 前置要求

- Node.js (v14+)
- MongoDB (Docker 或本地安装)
- npm 或 yarn

### 安装步骤

1. **克隆项目**
   ```bash
   git clone <repository-url>
   cd MERN
   ```

2. **安装后端依赖**
   ```bash
   cd server
   npm install
   ```

3. **安装前端依赖**
   ```bash
   cd ../client
   npm install
   ```

4. **配置 MongoDB**
   - 确保 MongoDB 运行在 `localhost:27017`
   - 或修改 `server/server.js` 中的连接字符串

5. **启动后端服务器**
   ```bash
   cd server
   npm start
   ```
   服务器运行在 `http://localhost:3001`

6. **启动前端应用**
   ```bash
   cd client
   npm start
   ```
   应用运行在 `http://localhost:3000`

## API 端点

- `GET /api/messages` - 获取所有消息
- `POST /api/messages` - 创建新消息

## 项目说明

这是一个学习 MERN 技术栈的示例项目，展示了：
- React 组件和状态管理
- Express 路由和中间件
- MongoDB 数据模型和查询
- 前后端 API 通信

## 作者

创建于 2024 年

