// 1. 引入必要的模块
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// 2. 创建Express应用
const app = express();

// 3. 配置中间件
app.use(cors()); // 允许跨域请求（前端可以访问后端）
app.use(express.json()); // 解析JSON格式的请求体

// MongoDB连接配置
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://root:example@localhost:27017/my-mongo?authSource=admin';
// 连接MongoDB
mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log(' MongoDB连接成功！');
  })
  .catch((error) => {
    console.error(' MongoDB连接失败:', error.message);
  });

// 4. 定义端口
const PORT = process.env.PORT || 3001;

// 引入路由索引文件（统一管理所有路由）
const apiRoutes = require('./routes');

// 5. 创建一个简单的路由（Hello World）
app.get('/', (req, res) => {
  res.json({ 
    message: 'Hello World from MERN Server! 🚀',
    status: 'success'
  });
});

// 注册所有 API 路由
// '/api' 是路由前缀，所有路由都会自动添加这个前缀
app.use('/api', apiRoutes);


// 6. 启动服务器
app.listen(PORT, () => {
  console.log(` 服务器运行在 http://localhost:${PORT}`);
  console.log(` 服务器正在监听端口 ${PORT}...`);
  console.log(` 按 Ctrl+C 停止服务器`);
});

// 处理未捕获的错误，防止程序退出
process.on('uncaughtException', (error) => {
  console.error(' 未捕获的错误:', error);
});

process.on('unhandledRejection', (error) => {
  console.error(' 未处理的Promise拒绝:', error);
});