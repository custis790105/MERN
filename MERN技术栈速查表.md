# MERN 技术栈速查表

> 用于快速查阅 React、Express、MongoDB 常用语法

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

## 🔗 官方文档链接

### React
- 官方文档：https://react.dev
- 中文文档：https://zh-hans.react.dev

### Express
- 官方文档：https://expressjs.com
- API 参考：https://expressjs.com/en/api.html

### MongoDB (Mongoose)
- Mongoose 文档：https://mongoosejs.com/docs
- MongoDB 文档：https://www.mongodb.com/docs

### 其他资源
- MDN Web Docs：https://developer.mozilla.org
- JavaScript.info：https://javascript.info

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

