// 引入 Message 模型
const Message = require('../models/Message');

// Controller: 包含业务逻辑的处理函数

// 获取所有消息
const getMessages = async (req, res) => {
  try {
    // 从数据库获取所有消息，按创建时间倒序排列
    const messages = await Message.find().sort({ createdAt: -1 });
    
    // 返回成功响应
    return res.status(200).json({
      success: true,
      data: messages
    });
  } catch (error) {
    // 如果出错，返回错误响应
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 创建新消息
const createMessage = async (req, res) => {
  try {
    const { text } = req.body;  // 从请求体中获取 text 字段
    
    // 验证 text 是否存在
    if (!text) {
      return res.status(400).json({
        success: false,
        message: '消息内容不能为空'
      });
    }

    // 创建新消息并保存到数据库
    const message = new Message({ text });
    await message.save();

    // 返回成功响应
    return res.status(201).json({
      success: true,
      data: message
    });
  } catch (error) {
    // 如果出错，返回错误响应
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 导出 controller 函数
module.exports = {
  getMessages,
  createMessage
};

