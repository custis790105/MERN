// Route: 只负责定义 URL 路径和 HTTP 方法，调用对应的 controller 函数

// 引入 express 的 Router
const express = require('express');
const router = express.Router();

// 引入 controller（业务逻辑）
const messageController = require('../controllers/messageController');

// GET 路由 - 获取所有消息
// 当访问 GET /api/messages 时，调用 messageController.getMessages
router.get('/', messageController.getMessages);

// POST 路由 - 创建新消息
// 当访问 POST /api/messages 时，调用 messageController.createMessage
router.post('/', messageController.createMessage);

// 导出路由
module.exports = router;