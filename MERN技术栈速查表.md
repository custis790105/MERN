# MERN 技术栈速查表

> 用于快速查阅 React、Express、MongoDB 常用语法

---

## 🚀 从零开始创建 MERN 应用

### 步骤 1：创建项目文件夹

```bash
# 创建项目根目录
mkdir MERN
cd MERN

# 创建前后端文件夹
mkdir server
mkdir client
```

### 步骤 2：初始化后端（Node.js + Express）

```bash
# 进入 server 目录
cd server

# 初始化 npm 项目
npm init -y

# 安装依赖
npm install express mongoose cors

# 安装 nanoid（用于生成唯一 ID，可选）
npm install nanoid

# 安装 Express 4.x（推荐稳定版本）
npm install express@4.18.2
```

### 步骤 3：创建后端基础文件

#### 3.1 创建 server.js（主服务器文件）

```javascript
// server/server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// 中间件
app.use(cors());
app.use(express.json());

// MongoDB 连接
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/my-database';
mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ MongoDB连接成功！'))
  .catch(error => console.error('❌ MongoDB连接失败:', error.message));

// 端口
const PORT = process.env.PORT || 3001;

// 路由
app.get('/', (req, res) => {
  res.json({ message: 'Hello World from MERN Server! 🚀' });
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`🚀 服务器运行在 http://localhost:${PORT}`);
});
```

#### 3.2 修改 package.json

```json
{
  "name": "server",
  "version": "1.0.0",
  "main": "server.js",
  "scripts": {
    "start": "node server.js"
  },
  "dependencies": {
    "express": "^4.18.2",
    "mongoose": "^9.0.0",
    "cors": "^2.8.5"
  }
}
```

### 步骤 4：创建后端项目结构

```bash
# 在 server 目录下创建
mkdir models      # 数据模型
mkdir routes      # 路由
mkdir controllers # 控制器（可选）
```

#### 4.1 创建数据模型（models/Message.js）

```javascript
// server/models/Message.js
const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  text: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Message', messageSchema);
```

#### 4.2 创建路由（routes/messages.js）

```javascript
// server/routes/messages.js
const express = require('express');
const router = express.Router();
const messageController = require('../controllers/messageController');

router.get('/', messageController.getMessages);
router.post('/', messageController.createMessage);

module.exports = router;
```

#### 4.3 创建控制器（controllers/messageController.js）

```javascript
// server/controllers/messageController.js
const Message = require('../models/Message');

const getMessages = async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.json({ success: true, data: messages });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const createMessage = async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) {
      return res.status(400).json({ success: false, message: '消息内容不能为空' });
    }
    const message = await Message.create({ text });
    res.status(201).json({ success: true, data: message });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getMessages, createMessage };
```

#### 4.4 创建路由索引（routes/index.js）

```javascript
// server/routes/index.js
const express = require('express');
const router = express.Router();
const messagesRouter = require('./messages');

router.use('/messages', messagesRouter);

module.exports = router;
```

#### 4.5 更新 server.js 使用路由

```javascript
// server/server.js
const apiRoutes = require('./routes');
app.use('/api', apiRoutes);
```

### 步骤 5：初始化前端（React）

#### ⭐ 方式 1：使用 create-react-app（考试强烈推荐）

```bash
# 进入 client 目录
cd ../client

# 创建 React 应用
npx create-react-app . --yes

# 安装 axios（用于 API 调用）
npm install axios
```

**为什么考试推荐 create-react-app**：
- ✅ **稳定可靠**：经过长期验证，不容易出错
- ✅ **配置简单**：开箱即用，不需要额外配置
- ✅ **调试容易**：错误信息清晰，问题容易定位
- ✅ **文档丰富**：遇到问题容易找到解决方案
- ✅ **兼容性好**：与 Express 后端配合良好
- ✅ **时间友好**：考试时间有限，简单稳定最重要

**注意**：虽然 React 官网现在推荐使用 Vite 或 Next.js，但 `create-react-app` 仍然完全可用，并且更适合考试场景。

#### 方式 2：使用 Vite（官方推荐，但考试不推荐）

根据 [React 官网](https://zh-hans.react.dev/learn/creating-a-react-app)，现在推荐使用框架或构建工具：

```bash
# 进入 client 目录
cd ../client

# 使用 Vite 创建 React 应用（推荐）
npm create vite@latest . -- --template react

# 安装依赖
npm install

# 安装 axios
npm install axios
```

**说明**：
- Vite 是更现代的构建工具，速度更快
- React 官网推荐的方式
- 适合生产环境

**为什么不推荐用于考试**：
- ⚠️ 配置可能更复杂
- ⚠️ 错误信息可能不如 create-react-app 清晰
- ⚠️ 需要更多时间调试

#### 方式 3：使用 Next.js（全栈框架，考试不推荐）

```bash
# 如果要使用 Next.js（全栈框架）
npx create-next-app@latest client
```

**说明**：
- Next.js 是 React 官方推荐的全栈框架
- 功能更强大，但学习曲线更陡
- 适合大型项目

**为什么不推荐用于考试**：
- ⚠️ 学习曲线陡峭
- ⚠️ 概念更复杂（服务端组件等）
- ⚠️ 可能超出考试范围

#### 推荐选择

- **⭐ 考试场景**：强烈推荐方式 1（create-react-app）- 稳定可靠，不容易出错
- **学习 MERN 技术栈**：推荐方式 1（create-react-app）- 简单直接
- **生产环境项目**：可以使用方式 2（Vite）- 更现代，性能更好
- **需要服务端渲染**：可以使用方式 3（Next.js）- 全栈框架

**本速查表默认使用方式 1（create-react-app）**，因为更简单，适合学习和考试。

### 步骤 6：创建前端基础文件

#### 6.1 创建 API 服务（src/api.js）

```javascript
// client/src/api.js
import axios from 'axios';

const API_URL = 'http://localhost:3001/api/messages';

export const getMessages = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const createMessage = async (text) => {
  const response = await axios.post(API_URL, { text });
  return response.data;
};
```

#### 6.2 修改 App.js

```javascript
// client/src/App.js
import React, { useState, useEffect } from 'react';
import { getMessages, createMessage } from './api';

function App() {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      setLoading(true);
      const result = await getMessages();
      if (result.success) {
        setMessages(result.data);
      }
    } catch (error) {
      console.error('获取消息失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    try {
      setLoading(true);
      const result = await createMessage(newMessage);
      if (result.success) {
        setNewMessage('');
        fetchMessages();
      }
    } catch (error) {
      console.error('创建消息失败:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <h1>MERN Stack 消息应用</h1>
      <form onSubmit={handleSubmit}>
        <input
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="输入新消息..."
        />
        <button type="submit" disabled={loading}>
          {loading ? '发送中...' : '发送'}
        </button>
      </form>
      <div>
        {loading && messages.length === 0 ? (
          <p>加载中...</p>
        ) : messages.length === 0 ? (
          <p>还没有消息</p>
        ) : (
          <ul>
            {messages.map((message) => (
              <li key={message._id}>
                <p>{message.text}</p>
                <small>{new Date(message.createdAt).toLocaleString()}</small>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;
```

### 步骤 7：配置 MongoDB

#### 7.1 使用 Docker 启动 MongoDB

```bash
docker run -d \
  --name my-mongo \
  -p 27017:27017 \
  -e MONGO_INITDB_ROOT_USERNAME=root \
  -e MONGO_INITDB_ROOT_PASSWORD=example \
  mongo:latest
```

#### 7.2 更新 server.js 中的连接字符串

```javascript
const MONGODB_URI = 'mongodb://root:example@localhost:27017/my-database?authSource=admin';
```

### 步骤 8：创建 .gitignore

```bash
# 在项目根目录创建 .gitignore
```

```gitignore
# 依赖包
node_modules/
client/node_modules/
server/node_modules/

# 构建输出
client/build/
server/dist/

# 环境变量
.env
.env.local

# 日志
*.log

# 操作系统文件
.DS_Store
Thumbs.db

# IDE 文件
.vscode/
.idea/
```

### 步骤 9：启动应用

```bash
# 终端 1：启动后端
cd server
npm start

# 终端 2：启动前端
cd client
npm start
```

### 步骤 10：测试应用

1. 后端：访问 `http://localhost:3001` 应该看到 JSON 响应
2. 前端：访问 `http://localhost:3000` 应该看到 React 应用
3. API 测试：使用 Postman 或 curl 测试 `/api/messages`

---

## 📁 完整项目结构

```
MERN/
├── server/                    # 后端
│   ├── models/               # 数据模型
│   │   └── Message.js
│   ├── routes/               # 路由
│   │   ├── index.js
│   │   └── messages.js
│   ├── controllers/          # 控制器
│   │   └── messageController.js
│   ├── server.js             # 主服务器文件
│   ├── package.json
│   └── package-lock.json
├── client/                    # 前端
│   ├── src/
│   │   ├── api.js           # API 调用
│   │   ├── App.js           # 主组件
│   │   └── index.js         # 入口文件
│   ├── public/
│   │   └── index.html
│   ├── package.json
│   └── package-lock.json
├── .gitignore
└── README.md
```

---

## 🔧 常用命令速查

### 后端命令

```bash
# 初始化项目
npm init -y

# 安装依赖
npm install express mongoose cors

# 启动服务器
npm start

# 开发模式（如果有 nodemon）
npm install -g nodemon
nodemon server.js
```

### 前端命令

```bash
# 创建 React 应用
npx create-react-app . --yes

# 安装依赖
npm install axios

# 启动开发服务器
npm start

# 构建生产版本
npm run build
```

### MongoDB 命令

```bash
# 启动 MongoDB（Docker）
docker run -d --name my-mongo -p 27017:27017 \
  -e MONGO_INITDB_ROOT_USERNAME=root \
  -e MONGO_INITDB_ROOT_PASSWORD=example \
  mongo:latest

# 查看容器状态
docker ps

# 停止容器
docker stop my-mongo

# 启动容器
docker start my-mongo
```

---

## 📱 React 前端语法

### 1. 组件定义

```javascript
// 函数组件
function App() {
  return <div>Hello</div>;
}

// 箭头函数组件
const App = () => {
  return <div>Hello</div>;
};

// 导出组件
export default App;
```

### 2. useState（状态管理）

```javascript
import { useState } from 'react';

// 定义状态
const [count, setCount] = useState(0);
const [name, setName] = useState('');
const [items, setItems] = useState([]);

// 更新状态
setCount(1);
setName('张三');
setItems([...items, newItem]);
```

### 3. useEffect（副作用处理）

```javascript
import { useEffect } from 'react';

// 组件加载时执行一次
useEffect(() => {
  fetchData();
}, []);  // 空数组 = 只执行一次

// 依赖变化时执行
useEffect(() => {
  fetchData(userId);
}, [userId]);  // userId 变化时执行

// 清理函数
useEffect(() => {
  const timer = setInterval(() => {}, 1000);
  return () => clearInterval(timer);
}, []);
```

### 4. 事件处理

```javascript
// 点击事件
const handleClick = (e) => {
  e.preventDefault();  // 阻止默认行为
  console.log('点击了');
};

<button onClick={handleClick}>点击</button>

// 表单提交
const handleSubmit = async (e) => {
  e.preventDefault();
  await submitForm();
};

<form onSubmit={handleSubmit}>...</form>

// 输入变化
const handleChange = (e) => {
  setValue(e.target.value);
};

<input onChange={handleChange} value={value} />
```

### 5. 条件渲染

```javascript
// 三元运算符
{loading ? <p>加载中</p> : <p>完成</p>}

// && 运算符
{isLoggedIn && <Dashboard />}

// 多个条件
{loading && items.length === 0 ? (
  <p>加载中...</p>
) : items.length === 0 ? (
  <p>没有数据</p>
) : (
  <ul>{items.map(...)}</ul>
)}
```

### 6. 列表渲染

```javascript
{items.map((item) => (
  <li key={item.id}>{item.name}</li>
))}

// 带索引
{items.map((item, index) => (
  <li key={index}>{item.name}</li>
))}
```

### 7. 样式

```javascript
// 内联样式（对象）
<div style={{ color: 'red', fontSize: '20px' }}>

// CSS 类
<div className="container">

// 动态类名
<div className={`base ${isActive ? 'active' : ''}`}>
```

### 8. Props（属性）

```javascript
// 定义组件
function Greeting({ name, age }) {
  return <h1>Hello, {name}!</h1>;
}

// 使用组件
<Greeting name="张三" age={25} />
```

### 9. API 调用（axios）

```javascript
import axios from 'axios';

// GET 请求
const response = await axios.get('http://localhost:3001/api/messages');
const data = response.data;

// POST 请求
const response = await axios.post('http://localhost:3001/api/messages', {
  text: 'Hello'
});

// 封装 API 函数
export const getMessages = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};
```

### 10. 常用 Hooks

```javascript
// useState - 状态管理
const [state, setState] = useState(initialValue);

// useEffect - 副作用
useEffect(() => { /* code */ }, [dependencies]);

// useRef - 引用（不常用）
const inputRef = useRef(null);
```

---

## 🚀 Express 后端语法

### 1. 创建服务器

```javascript
const express = require('express');
const app = express();

// 启动服务器
const PORT = 3001;
app.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
});
```

### 2. 中间件

```javascript
// CORS（跨域）
app.use(cors());

// JSON 解析
app.use(express.json());

// 自定义中间件
app.use((req, res, next) => {
  console.log('请求:', req.method, req.url);
  next();
});
```

### 3. 路由定义

```javascript
// GET 请求
app.get('/', (req, res) => {
  res.json({ message: 'Hello' });
});

// POST 请求
app.post('/api/messages', (req, res) => {
  res.json({ success: true });
});

// PUT 请求
app.put('/api/messages/:id', (req, res) => {
  const id = req.params.id;
  res.json({ success: true });
});

// DELETE 请求
app.delete('/api/messages/:id', (req, res) => {
  res.json({ success: true });
});
```

### 4. 路由模块化

```javascript
// routes/messages.js
const express = require('express');
const router = express.Router();

router.get('/', controller.getMessages);
router.post('/', controller.createMessage);

module.exports = router;

// server.js
const messagesRouter = require('./routes/messages');
app.use('/api/messages', messagesRouter);
```

### 5. 请求对象（req）

```javascript
// 获取查询参数
const { page, limit } = req.query;  // ?page=1&limit=10

// 获取路由参数
const { id } = req.params;  // /api/messages/:id

// 获取请求体（POST/PUT）
const { text, author } = req.body;

// 获取请求头
const token = req.headers.authorization;
```

### 6. 响应对象（res）

```javascript
// 返回 JSON
res.json({ success: true, data: items });

// 返回状态码
res.status(201).json({ success: true });

// 返回错误
res.status(400).json({ success: false, message: '错误信息' });

// 常用状态码
200  // 成功
201  // 创建成功
400  // 客户端错误
404  // 未找到
500  // 服务器错误
```

### 7. 错误处理

```javascript
// try-catch
try {
  const result = await someAsyncOperation();
  res.json({ success: true, data: result });
} catch (error) {
  res.status(500).json({
    success: false,
    message: error.message
  });
}
```

### 8. Controller 模式

```javascript
// controllers/messageController.js
const getMessages = async (req, res) => {
  try {
    const messages = await Message.find();
    res.json({ success: true, data: messages });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getMessages };

// routes/messages.js
const controller = require('../controllers/messageController');
router.get('/', controller.getMessages);
```

---

## 🗄️ MongoDB (Mongoose) 语法

### 1. 连接 MongoDB

```javascript
const mongoose = require('mongoose');

const MONGODB_URI = 'mongodb://localhost:27017/my-database';
mongoose.connect(MONGODB_URI)
  .then(() => console.log('MongoDB 连接成功'))
  .catch(error => console.error('连接失败:', error));
```

### 2. 定义模型（Schema）

#### 基础 Schema（使用 MongoDB 自动生成的 _id）

```javascript
const mongoose = require('mongoose');

const schema = new mongoose.Schema({
  text: {
    type: String,
    required: true
  },
  age: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Model = mongoose.model('ModelName', schema);
// 模型名 'ModelName' → 集合名 'modelnames'（自动转为复数+小写）
```

#### 使用 nanoid 自定义 _id

```javascript
const mongoose = require('mongoose');
const { nanoid } = require('nanoid');

const schema = new mongoose.Schema({
  _id: {
    type: String,
    required: true,
    default: () => nanoid()  // 需要包装在函数中，自动生成短小、URL 安全的唯一 ID
    // ⚠️ 注意：不要设置 unique: true，_id 本身就是唯一的，MongoDB 不允许覆盖默认 _id 索引
  },
  text: {
    type: String,
    required: true
  },
  age: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Model = mongoose.model('ModelName', schema);
```

**nanoid 说明**：
- 生成短小、URL 安全的唯一 ID（例如：`V1StGXR8_Z5jdHi6B-myT`）
- 比 MongoDB 默认的 ObjectId（24 字符）更短，适合作为 URL 参数
- 安装：`npm install nanoid`
- 使用：`const { nanoid } = require('nanoid');`

### 3. 查询操作（Query）

```javascript
// 查找所有
const items = await Model.find();

// 带条件查找
const items = await Model.find({ status: 'active' });

// 查找一个
const item = await Model.findOne({ name: '张三' });

// 按 ID 查找
const item = await Model.findById(id);

// 排序
const items = await Model.find().sort({ createdAt: -1 });  // -1 降序，1 升序

// 限制数量
const items = await Model.find().limit(10);

// 跳过
const items = await Model.find().skip(10).limit(10);  // 分页

// 组合查询
const items = await Model.find()
  .sort({ createdAt: -1 })
  .limit(10)
  .skip(0);
```

### 4. 条件查询操作符

```javascript
// 等于
Model.find({ status: 'active' });

// 不等于
Model.find({ status: { $ne: 'inactive' } });

// 大于/小于
Model.find({ age: { $gt: 18 } });        // 大于
Model.find({ age: { $lt: 65 } });        // 小于
Model.find({ age: { $gte: 18, $lte: 65 } });  // 大于等于且小于等于

// 包含（数组）
Model.find({ tags: { $in: ['重要', '紧急'] } });

// 模糊查询（正则）
Model.find({ name: { $regex: '张', $options: 'i' } });

// 多个条件（AND）
Model.find({ status: 'active', age: { $gt: 18 } });

// 多个条件（OR）
Model.find({ $or: [
  { status: 'active' },
  { priority: 'high' }
] });
```

### 5. 创建操作（Create）

```javascript
// 方法 1：创建并保存
const item = new Model({ field1: 'value1', field2: 'value2' });
await item.save();

// 方法 2：直接创建
const item = await Model.create({ field1: 'value1', field2: 'value2' });

// 方法 3：创建多个
const items = await Model.insertMany([
  { field1: 'value1' },
  { field1: 'value2' }
]);
```

### 6. 更新操作（Update）

```javascript
// 更新一个（返回更新后的文档）
const item = await Model.findByIdAndUpdate(
  id,
  { field1: 'newValue' },
  { new: true }  // 返回更新后的文档
);

// 更新一个（不返回）
await Model.findByIdAndUpdate(id, { field1: 'newValue' });

// 更新多个
await Model.updateMany(
  { status: 'inactive' },
  { status: 'active' }
);

// 更新一个（findOneAndUpdate）
const item = await Model.findOneAndUpdate(
  { name: '张三' },
  { age: 25 },
  { new: true }
);
```

### 7. 删除操作（Delete）

```javascript
// 删除一个
await Model.findByIdAndDelete(id);

// 删除一个（findOneAndDelete）
await Model.findOneAndDelete({ name: '张三' });

// 删除多个
await Model.deleteMany({ status: 'inactive' });
```

### 8. 计数和存在性检查

```javascript
// 计数
const count = await Model.countDocuments({ status: 'active' });

// 检查是否存在
const exists = await Model.exists({ _id: id });
```

---

## 📋 常用操作速查表

### React 常用操作

| 操作 | 语法 |
|------|------|
| 定义状态 | `const [state, setState] = useState(initialValue)` |
| 更新状态 | `setState(newValue)` |
| 副作用 | `useEffect(() => {}, [])` |
| 事件处理 | `onClick={handleClick}` |
| 条件渲染 | `{condition ? <A /> : <B />}` |
| 列表渲染 | `{items.map(item => <li key={item.id}>{item.name}</li>)}` |
| API 调用 | `await axios.get(url)` |

### Express 常用操作

| 操作 | 语法 |
|------|------|
| 创建服务器 | `const app = express()` |
| GET 路由 | `app.get('/path', handler)` |
| POST 路由 | `app.post('/path', handler)` |
| 获取查询参数 | `req.query` |
| 获取路由参数 | `req.params` |
| 获取请求体 | `req.body` |
| 返回 JSON | `res.json({})` |
| 返回状态码 | `res.status(200).json({})` |

### MongoDB 常用操作

| 操作 | 语法 |
|------|------|
| 查找所有 | `Model.find()` |
| 查找一个 | `Model.findOne({})` |
| 按 ID 查找 | `Model.findById(id)` |
| 创建 | `Model.create({})` |
| 更新 | `Model.findByIdAndUpdate(id, {}, {new: true})` |
| 删除 | `Model.findByIdAndDelete(id)` |
| 排序 | `.sort({ field: -1 })` |
| 限制 | `.limit(10)` |
| 跳过 | `.skip(10)` |
| 计数 | `Model.countDocuments({})` |

---

## 🔗 官方文档链接（考试可查询）

### Node.js
- **官方文档**：https://nodejs.org/docs
- **中文文档**：https://nodejs.cn
- **API 参考**：https://nodejs.org/api
- **中文 API**：https://nodejs.cn/api

### Express.js
- **官方文档**：https://expressjs.com
- **中文文档**：https://expressjs.com/zh-cn
- **API 参考**：https://expressjs.com/en/api.html
- **快速入门**：https://expressjs.com/en/starter/installing.html

### React
- **官方文档**：https://react.dev
- **中文文档**：https://zh-hans.react.dev
- **API 参考**：https://react.dev/reference/react

### MongoDB (Mongoose)
- **Mongoose 文档**：https://mongoosejs.com/docs
- **MongoDB 文档**：https://www.mongodb.com/docs
- **MongoDB 中文**：https://www.mongodb.com/docs/zh-cn

### 其他资源
- **MDN Web Docs**：https://developer.mozilla.org（JavaScript 权威参考）
- **JavaScript.info**：https://javascript.info（JavaScript 教程）
- **npm 文档**：https://docs.npmjs.com（包管理）

### 考试建议
- ✅ **优先查询官方文档**：最权威，最准确
- ✅ **中文文档优先**：理解更快（如果提供）
- ✅ **API 参考**：查找具体方法时使用
- ⚠️ **避免第三方教程**：可能过时或不准确

---

## 💡 常用代码模板

### React 组件模板

```javascript
import React, { useState, useEffect } from 'react';

function ComponentName() {
  const [state, setState] = useState(initialValue);
  
  useEffect(() => {
    // 副作用
  }, []);
  
  const handleEvent = (e) => {
    e.preventDefault();
    // 处理逻辑
  };
  
  return (
    <div>
      {/* JSX */}
    </div>
  );
}

export default ComponentName;
```

### Express Controller 模板

```javascript
const Model = require('../models/Model');

const getItems = async (req, res) => {
  try {
    const items = await Model.find();
    res.json({ success: true, data: items });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const createItem = async (req, res) => {
  try {
    const { field1, field2 } = req.body;
    
    if (!field1) {
      return res.status(400).json({
        success: false,
        message: 'field1 不能为空'
      });
    }
    
    const item = await Model.create({ field1, field2 });
    res.status(201).json({ success: true, data: item });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getItems, createItem };
```

### Express Route 模板

```javascript
const express = require('express');
const router = express.Router();
const controller = require('../controllers/controller');

router.get('/', controller.getItems);
router.post('/', controller.createItem);
router.put('/:id', controller.updateItem);
router.delete('/:id', controller.deleteItem);

module.exports = router;
```

### Mongoose Model 模板

#### 基础模板（使用 MongoDB 自动生成的 _id）

```javascript
const mongoose = require('mongoose');

const schema = new mongoose.Schema({
  field1: {
    type: String,
    required: true
  },
  field2: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('ModelName', schema);
```

#### 使用 nanoid 自定义 _id

```javascript
const mongoose = require('mongoose');
const { nanoid } = require('nanoid');

const schema = new mongoose.Schema({
  _id: {
    type: String,
    required: true,
    default: () => nanoid()  // 需要包装在函数中，使用 nanoid 自动生成唯一 ID
    // ⚠️ 注意：不要设置 unique: true，_id 本身就是唯一的，MongoDB 不允许覆盖默认 _id 索引
  },
  field1: {
    type: String,
    required: true
  },
  field2: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('ModelName', schema);
```

**说明**：
- `nanoid` 生成短小、URL 安全的唯一 ID（例如：`V1StGXR8_Z5jdHi6B-myT`）
- 比 MongoDB 默认的 ObjectId 更短，适合作为 URL 参数
- 安装：`npm install nanoid`

---

## 🎓 面试题示例

### React 面试题：通过状态控制元素样式

**题目要求**：
- 4 个 `<span>` 元素
- 1 个 `<button>` 按钮
- 点击 button：
  - 第1次：第1个 span 变绿色（index 0）
  - 第2次：前2个 span 变绿色（index 0, 1）
  - 第3次：前3个 span 变绿色（index 0, 1, 2）
  - 第4次：4个 span 都变绿色（index 0, 1, 2, 3）
  - 第5次：所有 span 变红色

**关键点**：
- ❌ **不要**使用原生 JavaScript 直接操作 DOM（如 `document.getElementById()`）
- ✅ **使用** React 状态（`useState`）控制样式
- ✅ **使用** `style` 属性动态设置样式

**实现代码**：

```javascript
import React, { useState } from 'react';

function ColorSpans() {
  const [clickCount, setClickCount] = useState(0);
  const spans = [0, 1, 2, 3];

  const handleClick = () => {
    setClickCount(clickCount + 1);
  };

  const getSpanColor = (index) => {
    if (clickCount === 5) {
      return 'red';  // 第5次，全部变红
    } else if (clickCount > 0 && index < clickCount) {
      return 'green';  // 前 clickCount 个变绿
    } else {
      return 'gray';  // 默认颜色
    }
  };

  return (
    <div>
      {spans.map((index) => (
        <span 
          key={index}
          style={{
            backgroundColor: getSpanColor(index),
            color: 'white',
            padding: '10px 20px',
            margin: '5px'
          }}
        >
          Span {index}
        </span>
      ))}
      <button onClick={handleClick}>
        点击我 (已点击 {clickCount} 次)
      </button>
    </div>
  );
}
```

**核心概念**：
- `useState`：管理点击次数状态
- `map`：遍历数组生成 JSX 元素
- `key`：React 要求列表项必须有唯一 key
- `style`：动态设置样式（对象形式）
- 声明式编程：通过状态控制 UI，而不是直接操作 DOM

**完整示例**：见 `client/src/ColorSpans.js`

---

### Node.js 面试题：Promise.all 并行计算哈希值

**题目要求**：
- 计算多个文件的哈希值
- 错误提示："each hash is computed in a separate event loop iteration: wrong answer"

**问题分析**：
- 错误提示说明每个哈希值在单独的事件循环迭代中计算（串行执行）
- 应该使用 `Promise.all` 并行执行所有哈希计算

**关键点**：
- ❌ **不要**串行执行（一个接一个，太慢）
- ✅ **使用** `Promise.all` 并行执行（同时进行，更快）
- ✅ **等待**所有操作完成后返回结果

**错误方式1：不加 await（❌）**

```javascript
// ❌ 错误：不会等待异步操作完成
const hashes = [];
files.forEach((file) => {
  fs.readFile(file).then(data => {
    const hash = crypto.createHash('sha256').update(data).digest('hex');
    hashes.push(hash);
  });
});
return hashes;  // ❌ 返回空数组，因为异步还没完成
```

**错误方式2：串行执行（⚠️）**

```javascript
// ⚠️ 错误：每个在单独的事件循环迭代中计算（太慢）
const hashes = [];
for (const file of files) {
  const data = await fs.readFile(file);  // 等待第一个完成
  const hash = crypto.createHash('sha256').update(data).digest('hex');
  hashes.push(hash);  // 然后才执行第二个
}
return hashes;  // ✅ 有结果，但慢（如果每个文件1秒，3个文件需要3秒）
```

**正确方式：Promise.all（✅）**

```javascript
// ✅ 正确：所有哈希计算在同一个事件循环迭代中启动
async function computeHashes(files) {
  // 使用 map 创建 Promise 数组（所有操作同时启动）
  const hashPromises = files.map(async (file) => {
    const data = await fs.readFile(file);
    return crypto.createHash('sha256').update(data).digest('hex');
  });
  
  // 等待所有 Promise 完成
  return await Promise.all(hashPromises);
  // ✅ 有结果，且快（如果每个文件1秒，3个文件只需要1秒，因为并行）
}
```

**Promise.all 详解**：

```javascript
// Promise.all 的作用：
// 1. 同时启动所有异步操作（并行）
// 2. 等待所有操作完成
// 3. 返回所有结果（数组形式）

const promises = [
  computeHash('file1.txt'),  // 同时启动
  computeHash('file2.txt'),  // 同时启动
  computeHash('file3.txt')   // 同时启动
];

const results = await Promise.all(promises);
// results = [hash1, hash2, hash3]
```

**性能对比**：
- 不加 await：0 秒（不等待），但拿不到结果 ❌
- 串行 await：3 秒（1+1+1），能拿到结果但慢 ⚠️
- Promise.all：1 秒（并行），能拿到结果且快 ✅

**完整示例**：见 `server/examples/promiseAllExample.js`

---

## 🎯 关键概念速记

### React
- **useState**: 状态管理，`const [state, setState] = useState(initial)`
- **useEffect**: 副作用，`useEffect(() => {}, [dependencies])`
- **JSX**: 看起来像 HTML，实际是 JavaScript
- **Props**: 组件属性，`function Component({ prop1, prop2 })`
- **事件**: `onClick`, `onChange`, `onSubmit`

### Express
- **中间件**: `app.use(middleware)`
- **路由**: `app.get('/path', handler)`
- **请求对象**: `req.query`, `req.params`, `req.body`
- **响应对象**: `res.json()`, `res.status()`

### MongoDB
- **模型**: `mongoose.model('Name', schema)`
- **查询**: `Model.find()`, `Model.findOne()`, `Model.findById()`
- **创建**: `Model.create()`, `new Model().save()`
- **更新**: `Model.findByIdAndUpdate()`
- **删除**: `Model.findByIdAndDelete()`

---

## 📝 注意事项

1. **React**: 组件名首字母大写，JSX 中 `{}` 内是 JavaScript
2. **Express**: 路由顺序很重要，具体路由要在通用路由之前
3. **MongoDB**: 模型名单数 → 集合名复数（Message → messages）
4. **异步操作**: 记得使用 `async/await` 或 `.then()`
5. **错误处理**: 始终使用 `try-catch` 处理异步错误

---

**最后更新**: 2024年
**适用版本**: React 19+, Express 4.x, Mongoose 9.x

