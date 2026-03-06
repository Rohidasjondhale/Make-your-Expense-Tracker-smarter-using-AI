const ai = require('../utils/geminiAI');
const Expense = require('../models/Expense');
// const getCategoryFromAI = require('../utils/geminiAI');

exports.addExpense = async (req,res)=>{

try{

const {amount,description} = req.body;

const category = await ai.getCategory(description);

const expense = await Expense.create({

amount,
description,
category,
userId:req.user.id

});

req.user.totalExpense += Number(amount);

await req.user.save();

res.status(201).json(expense);

}catch(err){

console.log(err);
res.status(500).json({message:"Error"});

}

};


exports.getExpenses = async (req,res)=>{

try{

const expenses = await Expense.findAll({

where:{userId:req.user.id}

});

res.json({expenses});

}catch(err){

console.log(err);

}

};


exports.deleteExpense = async (req,res)=>{

const id = req.params.id;

await Expense.destroy({

where:{
id:id,
userId:req.user.id
}

});

res.json({message:"Deleted"});

};