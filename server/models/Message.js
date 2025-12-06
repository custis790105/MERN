// 引入 mongoose
const mongoose = require('mongoose');

// 定义消息的数据结构（Schema）
const messageSchema = new mongoose.Schema({
  text: {
    type: String,        // 文本类型
    required: true      // 必填字段
  },
  createdAt: {
    type: Date,         // 日期类型
    default: Date.now   // 默认值为当前时间
  }
});

// 创建并导出模型
// 'Message' 是模型名称，对应 MongoDB 中的 'messages' 集合（自动转为复数）
module.exports = mongoose.model('Message', messageSchema);