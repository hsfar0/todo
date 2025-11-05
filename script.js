const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const text = input.value.trim();
  if (text === "") return;

  const newTodo = {
    id: Date.now(),
    text: text,
    completed: false
  };

  todos.push(newTodo);
  input.value = "";
  saveAndRender();
});

function saveAndRender() {
  localStorage.setItem("todos", JSON.stringify(todos));
  render();
}

function render() { 
    list.innerHTML = "";

    todos.forEach(todo => {
        const li = document.createElement("li");
        li.className = "todo-item";

        const left = document.createElement("div");
        left.className = "todo-left";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = todo.completed;

        checkbox.addEventListener("change", () => {
            todo.completed = !todo.completed;
            saveAndRender();
        });

        const span = document.createElement("span");
        span.textContent = todo.text;
        span.className = "todo-text";

        

        if (todo.completed) {
          span.classList.add("completed");
        }

        left.appendChild(checkbox);
        left.appendChild(span);

        const delBtn = document.createElement("button");
        delBtn.textContent = "삭제";
        delBtn.className = "delete-btn";

        delBtn.addEventListener("click", () => {
          todos = todos.filter(t => t.id !== todo.id);
          saveAndRender();
        });

        li.appendChild(left);
        li.appendChild(delBtn);

        list.appendChild(li);
    })
}

render();