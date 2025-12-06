const User = require("../models/User");

const getUsers = async (req, res) => {
    try {
        const users = await User.find().sort({ createdAt: -1 });
        return res.status(200).json({
            success: true,
            data: users,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const createUser = async (req, res) => {
    try {
        const { userName, birthDate } = req.body;

        if (!userName) {
            return res.status(400).json({
                success: false,
                message: "Username cannot be empty",
            });
        }

        // 处理日期格式：确保日期部分正确，避免时区转换导致的日期偏移
        let parsedBirthDate = null;
        if (birthDate) {
            // 如果是 MM/DD/YYYY 格式，手动解析，只保留日期部分
            if (typeof birthDate === 'string' && birthDate.includes('/')) {
                const [month, day, year] = birthDate.split('/');
                // 使用 UTC 时间，设置为当天的 00:00:00 UTC，避免时区转换
                parsedBirthDate = new Date(Date.UTC(year, month - 1, day));
            } else {
                // ISO 8601 格式或其他格式，直接使用
                parsedBirthDate = new Date(birthDate);
            }
            
            // 验证日期是否有效
            if (isNaN(parsedBirthDate.getTime())) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid date format. Use ISO 8601 (YYYY-MM-DD) or MM/DD/YYYY",
                });
            }
        }

        const user = new User({ 
            userName, 
            birthDate: parsedBirthDate 
        });
        await user.save();

        return res.status(201).json({
            success: true,
            data: user,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    getUsers,
    createUser,
};
