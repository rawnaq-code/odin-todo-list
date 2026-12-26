function createElement(tag, className, text) {
    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (text !== undefined) {
        element.textContent = text;
    }

    return element;
}

function createButton(text, className, onClick) {
    const button = createElement("button", className, text);

    button.type = "button";
    button.addEventListener("click", onClick);

    return button;
}

function createField(labelText, input) {
    const label = createElement("label", "form-field", labelText);

    label.append(input);

    return label;
}

function createProjectForm(onSave, onCancel) {
    const form = createElement("form", "project-form");

    const input = document.createElement("input");

    input.type = "text";
    input.placeholder = "Enter project name";
    input.maxLength = 30;
    input.required = true;

    const actions = createElement("div", "form-actions");

    const addButton = createElement("button", "primary-button", "Add");
    addButton.type = "submit";

    const cancelButton = createButton("Cancel", "secondary-button", onCancel);

    actions.append(addButton, cancelButton);
    form.append(input, actions);

    form.addEventListener("submit", event => {
        event.preventDefault();

        const name = input.value.trim();

        if (name) {
            onSave(name);
        }
    });

    return form;
}

function createTodoForm(todo, onSave, onCancel) {
    const form = createElement("form", "todo-form");

    const title = document.createElement("input");
    title.type = "text";
    title.placeholder = "Enter task title";
    title.required = true;
    title.maxLength = 100;
    title.value = todo ? todo.title : "";

    const description = document.createElement("textarea");
    description.placeholder = "Enter description";
    description.value = todo ? todo.description : "";

    const dueDate = document.createElement("input");
    dueDate.type = "date";
    dueDate.required = true;
    dueDate.value = todo ? todo.dueDate : "";

    const priority = document.createElement("select");

    const levels = ["low", "medium", "high"];

    levels.forEach(level => {
        const option = document.createElement("option");

        option.value = level;
        option.textContent = level.charAt(0).toUpperCase() + level.slice(1);

        priority.append(option);
    });

    priority.value = todo ? todo.priority : "medium";

    const notes = document.createElement("textarea");
    notes.placeholder = "Add notes";
    notes.value = todo ? todo.notes : "";

    form.append(
        createField("Title", title),
        createField("Description", description),
        createField("Due date", dueDate),
        createField("Priority", priority),
        createField("Notes", notes)
    );

    const actions = createElement("div", "form-actions");

    const saveButton = createElement(
        "button",
        "primary-button",
        todo ? "Save changes" : "Add task"
    );

    saveButton.type = "submit";

    const cancelButton = createButton("Cancel", "secondary-button", onCancel);

    actions.append(saveButton, cancelButton);
    form.append(actions);

    form.addEventListener("submit", event => {
        event.preventDefault();

        onSave({
            title: title.value.trim(),
            description: description.value.trim(),
            dueDate: dueDate.value,
            priority: priority.value,
            notes: notes.value.trim()
        });
    });

    return form;
}

function renderProjects(projects, currentProjectId, onSelect) {
    const list = createElement("div", "project-list");

    projects.forEach(project => {
        const button = createButton(
            project.name,
            "project-button",
            () => onSelect(project.id)
        );

        if (project.id === currentProjectId) {
            button.classList.add("active");
        }

        const count = createElement(
            "span",
            "project-count",
            project.todos.length.toString()
        );

        button.append(count);
        list.append(button);
    });

    return list;
}

function createTodoCard(
    todo,
    isExpanded,
    isEditing,
    onToggle,
    onExpand,
    onEdit,
    onDelete,
    onSave,
    onCancel
) {
    const card = createElement("article", "todo-card");

    if (todo.completed) {
        card.classList.add("completed");
    }

    const top = createElement("div", "todo-top");
    const left = createElement("div", "todo-left");

    const checkbox = document.createElement("input");

    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    checkbox.addEventListener("change", onToggle);

    const title = createElement("h3", "todo-title", todo.title);

    left.append(checkbox, title);

    const priority = createElement(
        "span",
        `priority ${todo.priority}`,
        todo.priority
    );

    top.append(left, priority);

    const bottom = createElement("div", "todo-bottom");

    const formattedDate = todo.dueDate
        ? new Date(todo.dueDate + "T00:00:00").toLocaleDateString()
        : "No due date";

    const date = createElement("span", "todo-date", formattedDate);

    const detailsButton = createButton(
        isExpanded ? "Hide details" : "Details",
        "text-button",
        onExpand
    );

    bottom.append(date, detailsButton);

    card.append(top, bottom);

    if (isExpanded && !isEditing) {
        const details = createElement("div", "todo-details");

        const description = createElement(
            "p",
            "todo-description",
            todo.description || "No description added."
        );

        const notes = createElement(
            "p",
            "todo-notes",
            todo.notes || "No additional notes."
        );

        const actions = createElement("div", "todo-actions");

        const editButton = createButton("Edit", "secondary-button", onEdit);

        const deleteButton = createButton("Delete", "delete-button", onDelete);

        actions.append(editButton, deleteButton);

        details.append(description, notes, actions);

        card.append(details);
    }

    if (isEditing) {
        card.append(
            createTodoForm(todo, onSave, onCancel)
        );
    }

    return card;
}

export {
    createElement,
    createButton,
    createProjectForm,
    createTodoForm,
    renderProjects,
    createTodoCard
};
