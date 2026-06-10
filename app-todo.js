const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const list = document.querySelector(".list");

addBtn.addEventListener("click", function() {
    const taskText = taskInput.value;
    if (taskText === "") return;
    const li = document.createElement("li");
    li.innerHTML = `<input type="checkbox"> ${taskText} <button class="del">حذف</button>`;
    li.querySelector(".del").addEventListener("click", function() {
        li.remove();
    });
    list.appendChild(li);
    taskInput.value = "";
});