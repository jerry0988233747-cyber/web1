let tasks = [];

function addTask() {
  let input = document.getElementById("taskInput");
  let taskText = input.value;

  if (taskText === "") {
    alert("請輸入待辦事項！");
    return;
  }

  tasks.push({ text: taskText, done: false });
  input.value = "";
  showTasks();
}

function toggleDone(index) {
  tasks[index].done = !tasks[index].done;
  showTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  showTasks();
}

function showTasks() {
  let result = "";

  for (let i = 0; i < tasks.length; i++) {
    let task = tasks[i];
    let style = task.done ? "text-decoration: line-through; color: gray;" : "";

    result = result +
      '<div class="task">' +
        '<span style="' + style + '">' + task.text + '</span>' +
        '<div>' +
          '<button onclick="toggleDone(' + i + ')">' + (task.done ? "取消" : "完成") + '</button>' +
          '<button onclick="deleteTask(' + i + ')">刪除</button>' +
        '</div>' +
      '</div>';
  }

  document.getElementById("taskList").innerHTML = result;
}