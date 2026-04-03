// ✅ TO-DO WITH LOCAL STORAGE

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
const taskList = document.getElementById("taskList");

function renderTasks() {
    taskList.innerHTML = "";
    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.textContent = task;

        const delBtn = document.createElement("button");
        delBtn.textContent = "X";
        delBtn.onclick = () => deleteTask(index);

        li.appendChild(delBtn);
        taskList.appendChild(li);
    });
}

function addTask() {
    const input = document.getElementById("taskInput");
    if (input.value.trim() === "") return;

    tasks.push(input.value);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    input.value = "";
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
}

renderTasks();


// ✅ PRODUCT LISTING

let products = [
{ name: "Laptop", category: "electronics", price: 60000, rating: 4.5 },
{ name: "Headphones", category: "electronics", price: 2000, rating: 4.2 },
{ name: "T-Shirt", category: "fashion", price: 800, rating: 4.0 },
{ name: "Shoes", category: "fashion", price: 2500, rating: 4.6 }
];

const container = document.getElementById("productContainer");

function renderProducts(items) {
    container.innerHTML = "";
    items.forEach(product => {
        container.innerHTML += `
            <div class="product-card">
                <h3>${product.name}</h3>
                <p>Category: ${product.category}</p>
                <p>Price: ₹${product.price}</p>
                <p>Rating: ⭐ ${product.rating}</p>
            </div>
        `;
    });
}

function filterProducts() {
    const category = document.getElementById("categoryFilter").value;
    if (category === "all") {
        renderProducts(products);
    } else {
        renderProducts(products.filter(p => p.category === category));
    }
}

function sortProducts() {
    const option = document.getElementById("sortOption").value;
    let sorted = [...products];

    if (option === "priceLow") sorted.sort((a,b) => a.price - b.price);
    if (option === "priceHigh") sorted.sort((a,b) => b.price - a.price);
    if (option === "rating") sorted.sort((a,b) => b.rating - a.rating);

    renderProducts(sorted);
}

renderProducts(products);