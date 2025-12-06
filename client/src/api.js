import axios from "axios";

// 后端 API 的基础 URL（注意端口是 3001）
const API_URL = "http://localhost:3001/api/messages";
const USER_API_URL = "http://localhost:3001/api/users";

export const getUsers = async () => {
    try {
        const response = await axios.get(USER_API_URL);
        return response.data;
    } catch (error) {
        console.error("获取用户信息失败", error);
        throw error;
    }
};

// 获取所有消息
export const getMessages = async () => {
    try {
        const response = await axios.get(API_URL);
        return response.data;
    } catch (error) {
        console.error("获取消息失败:", error);
        throw error;
    }
};

// 创建新消息
export const createMessage = async (text) => {
    try {
        const response = await axios.post(API_URL, { text });
        return response.data;
    } catch (error) {
        console.error("创建消息失败:", error);
        throw error;
    }
};
