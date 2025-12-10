import React, { useState, useEffect } from "react";
import "./App.css";
import { getMessages, createMessage, getUsers } from "./api";
import ColorSpans from "./ColorSpans";

function App() {
    // 状态管理
    const [messages, setMessages] = useState([]); // 消息列表
    const [newMessage, setNewMessage] = useState(""); // 新消息输入
    const [users, setUsers] = useState([]);

    const [loading, setLoading] = useState(false); // 加载状态

    // 组件加载时获取消息
    useEffect(() => {
        fetchMessages();
    }, []);

    // 获取所有用户
    const fetchUsers = async () => {
        try {
            setLoading(true);
            const result = await getUsers();
            if (result.success) {
                setUsers(result.data);
            }
        } catch (error) {
            console.error("获取用户失败:", error);
            alert("获取用户失败，请确保后端服务器正在运行！");
        } finally {
            setLoading(false);
        }
    };

    // 获取所有消息
    const fetchMessages = async () => {
        try {
            setLoading(true);
            const result = await getMessages();
            if (result.success) {
                setMessages(result.data);
            }
        } catch (error) {
            console.error("获取消息失败:", error);
            alert("获取消息失败，请确保后端服务器正在运行！");
        } finally {
            setLoading(false);
        }
    };

    // 创建新消息
    const handleSubmit = async (e) => {
        e.preventDefault(); // 阻止表单默认提交行为

        if (!newMessage.trim()) {
            alert("请输入消息内容！");
            return;
        }

        try {
            setLoading(true);
            const result = await createMessage(newMessage);
            if (result.success) {
                setNewMessage(""); // 清空输入框
                fetchMessages(); // 重新获取消息列表
            }
        } catch (error) {
            console.error("创建消息失败:", error);
            alert("创建消息失败，请确保后端服务器正在运行！");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="App">
            <header className="App-header">
                <h1>MERN Stack 消息应用</h1>
                <p>Hello World from MERN! 🚀</p>
            </header>

            <main style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
                {/* 添加消息表单 */}
                <form onSubmit={handleSubmit} style={{ marginBottom: "30px" }}>
                    <div style={{ display: "flex", gap: "10px" }}>
                        <input
                            type="text"
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            placeholder="输入新消息..."
                            style={{
                                flex: 1,
                                padding: "10px",
                                fontSize: "16px",
                                border: "1px solid #ccc",
                                borderRadius: "4px",
                            }}
                            disabled={loading}
                        />
                        <button
                            type="submit"
                            disabled={loading}
                            style={{
                                padding: "10px 20px",
                                fontSize: "16px",
                                backgroundColor: "#61dafb",
                                color: "white",
                                border: "none",
                                borderRadius: "4px",
                                cursor: loading ? "not-allowed" : "pointer",
                            }}
                        >
                            {loading ? "发送中..." : "发送"}
                        </button>
                    </div>
                </form>

                {/* 消息列表 */}
                <div>
                    <h2>消息列表</h2>
                    {loading && messages.length === 0 ? (
                        <p>加载中...</p>
                    ) : messages.length === 0 ? (
                        <p style={{ color: "#999" }}>还没有消息，添加第一条消息吧！</p>
                    ) : (
                        <ul style={{ listStyle: "none", padding: 0 }}>
                            {messages.map((message) => (
                                <li
                                    key={message._id}
                                    style={{
                                        padding: "15px",
                                        marginBottom: "10px",
                                        backgroundColor: "#f5f5f5",
                                        borderRadius: "4px",
                                        borderLeft: "4px solid #61dafb",
                                    }}
                                >
                                    <p style={{ margin: 0, fontSize: "16px" }}>{message.text}</p>
                                    <small style={{ color: "#999" }}>{new Date(message.createdAt).toLocaleString()}</small>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {/* 用户列表 */}
                <div style={{ marginTop: "40px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                        <h2>用户列表</h2>
                        <button
                            onClick={fetchUsers}
                            disabled={loading}
                            style={{
                                padding: "8px 16px",
                                fontSize: "14px",
                                backgroundColor: "#28a745",
                                color: "white",
                                border: "none",
                                borderRadius: "4px",
                                cursor: loading ? "not-allowed" : "pointer",
                            }}
                        >
                            {loading ? "加载中..." : "刷新用户"}
                        </button>
                    </div>
                    {loading && users.length === 0 ? (
                        <p>加载中...</p>
                    ) : users.length === 0 ? (
                        <p style={{ color: "#999" }}>还没有用户，点击"刷新用户"按钮加载数据</p>
                    ) : (
                        <ul style={{ listStyle: "none", padding: 0 }}>
                            {users.map((user) => (
                                <li
                                    key={user._id}
                                    style={{
                                        padding: "15px",
                                        marginBottom: "10px",
                                        backgroundColor: "#f5f5f5",
                                        borderRadius: "4px",
                                        borderLeft: "4px solid #28a745",
                                    }}
                                >
                                    <p style={{ margin: 0, fontSize: "16px", fontWeight: "bold" }}>{user.userName}</p>
                                    {user.birthDate && <small style={{ color: "#999" }}>生日: {new Date(user.birthDate).toLocaleDateString()}</small>}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {/* React 状态控制样式示例 */}
                <ColorSpans />
            </main>
        </div>
    );
}

export default App;
