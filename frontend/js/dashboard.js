const token = localStorage.getItem('token');

async function addExpense(event) {
    event.preventDefault();

    const amount = document.getElementById('amount').value;
    const description = document.getElementById('description').value;

    try {

        const res = await axios.post(
            'http://localhost:3000/expense/add-expense',
            {
                amount,
                description
            },
            {
                headers: {
                    "Authorization": token
                }
            }
        );

        console.log(res.data);

        // FIX HERE
        showExpense(res.data);

    } catch (err) {
        console.log(err);
    }
}

function showExpense(expense) {

    if (!expense) return;   // safety check

    const parent = document.getElementById('list');

    const li = document.createElement('li');

    li.innerHTML = `
        ${expense.amount} - ${expense.description} - ${expense.category}
        <button onclick="deleteExpense(${expense.id})">Delete</button>
    `;

    parent.appendChild(li);
}

async function getExpenses() {

    try {

        const res = await axios.get(
            'http://localhost:3000/expense/get-expense',
            {
                headers: {
                    "Authorization": token
                }
            }
        );

        const expenses = res.data.expenses;

        expenses.forEach(expense => {
            showExpense(expense);
        });

    } catch (err) {
        console.log(err);
    }
}

async function deleteExpense(id) {

    try {

        await axios.delete(
            `http://localhost:3000/expense/delete-expense/${id}`,
            {
                headers: {
                    "Authorization": token
                }
            }
        );

        location.reload();

    } catch (err) {
        console.log(err);
    }
}

async function showLeaderboard() {

    try {

        const res = await axios.get(
            'http://localhost:3000/premium/showleaderboard',
            {
                headers: {
                    "Authorization": token
                }
            }
        );

        const parent = document.getElementById('leaderboard');
        parent.innerHTML = "";

        res.data.forEach(user => {

            const li = document.createElement('li');

            li.textContent = `Name - ${user.name} Total Expense - ${user.totalExpense}`;

            parent.appendChild(li);
        });

    } catch (err) {
        console.log(err);
    }
}

document.getElementById('leaderboardBtn')
.addEventListener('click', showLeaderboard);

window.onload = getExpenses;