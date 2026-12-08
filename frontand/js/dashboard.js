document.addEventListener("DOMContentLoaded", function () {

    const taskForm = document.getElementById("taskForm");
    const taskInput = document.getElementById("taskInput");
    const taskSubject = document.getElementById("taskSubject");
    const taskList = document.getElementById("taskList");

    let tasks = JSON.parse(
        localStorage.getItem("agendaTasks") || "[]"
    );

    // Mostrar data atual
    const dateElement = document.getElementById("currentDate");

    const today = new Date();

    dateElement.textContent = today.toLocaleDateString(
        "pt-BR",
        {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    );

    // Salvar tarefas
    function saveTasks() {
        localStorage.setItem(
            "agendaTasks",
            JSON.stringify(tasks)
        );
    }

    // Atualizar indicadores
    function updateStats() {

        const completed = tasks.filter(
            task => task.completed
        ).length;

        const total = tasks.length;
        const pending = total - completed;

        const progress = total > 0
            ? Math.round((completed / total) * 100)
            : 0;

        document.getElementById("todayTasks").textContent = total;

        document.getElementById("progressValue").textContent =
            progress + "%";

        document.getElementById("completedCount").textContent =
            completed + " concluídas";

        document.getElementById("pendingCount").textContent =
            pending + " pendentes";
    }

    // Exibir tarefas
    function renderTasks() {

        taskList.innerHTML = "";

        if (tasks.length === 0) {

            taskList.innerHTML = `
                <p class="empty-tasks">
                    ✨ Você ainda não adicionou nenhuma tarefa.
                </p>
            `;

            updateStats();
            return;
        }

        tasks.forEach(function (task) {

            const item = document.createElement("div");

            item.className = "task-item";

            if (task.completed) {
                item.classList.add("completed");
            }

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = task.completed;

            checkbox.addEventListener("change", function () {

                task.completed = checkbox.checked;

                saveTasks();
                renderTasks();

            });

            const details = document.createElement("div");
            details.className = "task-details";

            const title = document.createElement("strong");
            title.textContent = task.name;

            const subject = document.createElement("small");
            subject.textContent = task.subject;

            details.appendChild(title);
            details.appendChild(subject);

            const deleteButton = document.createElement("button");
            deleteButton.className = "delete-task";
            deleteButton.textContent = "✕";
            deleteButton.setAttribute("aria-label", "Excluir tarefa");

            deleteButton.addEventListener("click", function () {

                tasks = tasks.filter(
                    currentTask => currentTask.id !== task.id
                );

                saveTasks();
                renderTasks();

            });

            item.appendChild(checkbox);
            item.appendChild(details);
            item.appendChild(deleteButton);

            taskList.appendChild(item);

        });

        updateStats();
    }

    // Adicionar nova tarefa
    taskForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = taskInput.value.trim();

        if (!name) {
            return;
        }

        const newTask = {
            id: Date.now(),
            name: name,
            subject: taskSubject.value,
            completed: false
        };

        tasks.push(newTask);

        saveTasks();
        renderTasks();

        taskInput.value = "";
        taskInput.focus();

    });

    // Navegação do menu
    const menuLinks = document.querySelectorAll(".menu-link");

    menuLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            menuLinks.forEach(function (item) {
                item.classList.remove("active");
            });

            link.classList.add("active");

        });

    });

    // Carregar tarefas ao abrir o dashboard
    renderTasks();

});