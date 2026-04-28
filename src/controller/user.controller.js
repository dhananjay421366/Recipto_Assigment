import User from "../models/user.model.js";

export const bulkCreateUsers = async (req, res) => {
    try {
        const users = req.body;

        if (!Array.isArray(users) || users.length < 5000) {
            return res.status(400).json({
                message: "Minimum 5000 users required",
            });
        }

        const result = await User.insertMany(users, {
            ordered: false,
        });

        res.json({
            message: "Users inserted successfully",
            count: result.length,
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const bulkUpdateUsers = async (req, res) => {
    try {
        const updates = req.body;

        const operations = updates.map((u) => ({
            updateOne: {
                filter: { email: u.email },
                update: { $set: u.updateData },
            },
        }));

        const result = await User.bulkWrite(operations);

        res.json({
            message: "Bulk update completed",
            result,
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
