// const User = require('../models/User');
// const Expense = require('../models/Expense');
// const sequelize = require('../config/db');
const User = require('../models/User');
const Expense = require('../models/Expense');
const sequelize = require('../config/db');

exports.getLeaderBoard = async (req, res) => {
    try {

        const users = await User.findAll({
            attributes: ['name', 'totalExpense'],
            order: [['totalExpense', 'DESC']]
        });

        // Fix null values
        const leaderboard = users.map(user => ({
            name: user.name || "Unknown",
            totalExpense: user.totalExpense || 0
        }));

        res.status(200).json(leaderboard);

    } catch (err) {
        console.log(err);
        res.status(500).json(err);
    }
};

// exports.getLeaderboard = async (req, res) => {
//     try {

//         const leaderboard = await Expense.findAll({
//             attributes: [
//                 'userId',
//                 [sequelize.fn('SUM', sequelize.col('amount')), 'total_cost']
//             ],
//             include: [
//                 {
//                     model: User,
//                     attributes: ['name']
//                 }
//             ],
//             group: ['userId'],
//             order: [[sequelize.literal('total_cost'), 'DESC']]
//         });

//         const result = leaderboard.map(e => {
//             return {
//                 name: e.user.name,
//                 total_cost: e.dataValues.total_cost
//             };
//         });

//         res.status(200).json(result);

//     } catch (error) {
//         console.log(error);
//         res.status(500).json(error);
//     }
// };