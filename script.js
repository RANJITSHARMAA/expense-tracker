let expenses = [];
let editIndex = -1;

let addBtn = document.getElementById("addBtn");
let title = document.getElementById("title");
let amount = document.getElementById("amount");
let category = document.getElementById("category");
let expenseList = document.getElementById("expenseList");
let total = document.getElementById("total");

addBtn.onclick = function () {

    if (title.value == "" || amount.value == "" || category.value == "") {
        alert("Fill all fields");
        return;
    }

    let now = new Date();

    let dateTime = now.toLocaleString();

    let expense = {
        name: title.value,
        amount: Number(amount.value),
        category: category.value,
        date: dateTime
    };

    if (editIndex == -1) {
        expenses.push(expense);
    } else {
        expenses[editIndex] = expense;
        editIndex = -1;
        addBtn.innerHTML = "Add Expense";
    }

    showExpenses();

    title.value = "";
    amount.value = "";
    category.value = "";
};

function showExpenses() {

    expenseList.innerHTML = "";

    let sum = 0;

    for (let i = 0; i < expenses.length; i++) {

        sum += expenses[i].amount;

        expenseList.innerHTML += `
        <tr>
            <td>${expenses[i].name}</td>
            <td>${expenses[i].category}</td>
            <td>₹${expenses[i].amount}</td>
            <td>${expenses[i].date}</td>
            <td>
                <button onclick="editExpense(${i})">Edit</button>

                <button onclick="deleteExpense(${i})">
                    Delete
                </button>
            </td>
        </tr>
        `;
    }

    total.innerHTML = "₹" + sum;
}

function deleteExpense(index) {

    expenses.splice(index,1);

    showExpenses();
}

function editExpense(index){

    title.value = expenses[index].name;
    amount.value = expenses[index].amount;
    category.value = expenses[index].category;

    editIndex = index;

    addBtn.innerHTML = "Update Expense";
}