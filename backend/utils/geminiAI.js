const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI("AIzaSyDkinEF7idh2k8FlVTPKrpNVdWOQTpvm14");

// Smart keyword classifier
function smartCategory(description){

const text = description.toLowerCase();

if(
text.includes("pizza") ||
text.includes("lunch") ||
text.includes("dinner") ||
text.includes("restaurant") ||
text.includes("eat") ||
text.includes("food")
){
return "Food";
}

if(
text.includes("petrol") ||
text.includes("diesel") ||
text.includes("fuel") ||
text.includes("gas")
){
return "Fuel";
}

if(
text.includes("movie") ||
text.includes("cinema") ||
text.includes("theatre") ||
text.includes("netflix")
){
return "Movies";
}

if(
text.includes("shoe") ||
text.includes("cloth") ||
text.includes("amazon") ||
text.includes("buy") ||
text.includes("shopping")
){
return "Shopping";
}

return null;

}

async function getCategory(description){

// FIRST try smart JS classification
const smartResult = smartCategory(description);

if(smartResult){
return smartResult;
}

// If not found → ask Gemini
try{

const model = genAI.getGenerativeModel({
model: "gemini-1.5-flash"
});

const prompt = `
Classify the expense into ONE category.

Food
Movies
Shopping
Fuel

Expense: ${description}

Return ONLY the category name.
`;

const result = await model.generateContent(prompt);

const response = await result.response;

const text = response.text().trim();

return text;

}catch(err){

console.log("Gemini error:",err.message);

// final fallback
return "Shopping";

}

}

module.exports = { getCategory };