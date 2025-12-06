// 路由索引文件：统一管理所有路由

const express = require('express');
const router = express.Router();

// 引入各个路由模块
const messagesRouter = require('./messages');
const usersRouter = require("./users");

// 注册所有路由
// 所有路由都会自动添加 /api 前缀（在 server.js 中设置）
router.use('/messages', messagesRouter);
router.use('/users', usersRouter);

// 如果以后有更多路由，可以这样添加：
// const usersRouter = require('./users');
// router.use('/users', usersRouter);

// const postsRouter = require('./posts');
// router.use('/posts', postsRouter);

// 导出路由
module.exports = router;

