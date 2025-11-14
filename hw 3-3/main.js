let count = 0;
const counter = document.getElementById("counter");
const todoForm = document.getElementById("todoForm");
const todoList = document.getElementById("todoList");

todoForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const text = document.getElementById("todoInput").value.trim();
    if (!text) return;

    const li = document.createElement("li");
    li.classList.add("cvet");

    li.innerHTML = `
        <span class="task-text">${text}</span>
        <button class="doneBtn">Done</button>
        <button class="deleteBtn">Удалить</button>
    `;

    todoList.appendChild(li);

    count++;
    counter.textContent = count;

    todoForm.reset();
});

todoList.addEventListener("click", function(e) {
    if (e.target.classList.contains("deleteBtn")) {
        e.target.parentElement.remove();
        count--;
        counter.textContent = count;
    }

    if (e.target.classList.contains("doneBtn")) {
        const li = e.target.parentElement;
        li.classList.toggle("hd");
    }
});