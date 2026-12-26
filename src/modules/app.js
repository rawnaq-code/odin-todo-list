import {
    getProjects,
    getProject,
    addProject,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodo
} from "./projectManager.js";

import {
    createElement,
    createButton,
    createProjectForm,
    createTodoForm,
    renderProjects,
    createTodoCard
} from "./dom.js";

function initializeApp() {
    const content = document.querySelector("#content");

    let currentProjectId = getProjects()[0].id;
    let showProjectForm = false;
    let showTodoForm = false;
    let expandedTodoId = null;
    let editingTodoId = null;

    const header = createElement("header", "header");

    const logo = createElement("h1", "logo", "daylist");

    const tagline = createElement(
        "p",
        "tagline",
        "A little more organised, every day."
    );

    header.append(logo, tagline);

    const sidebar = createElement("aside", "sidebar");

    const sidebarHeading = createElement(
        "h2",
        "sidebar-heading",
        "YOUR WORK"
    );

    const projectsHeading = createElement("div", "projects-heading");

    const projectsTitle = createElement("h3", "", "Projects");

    const addProjectButton = createButton(
        "+",
        "add-project-button",
        () => {
            showProjectForm = !showProjectForm;
            render();
        }
    );

    projectsHeading.append(projectsTitle, addProjectButton);

    const projectFormContainer = createElement(
        "div",
        "project-form-container"
    );

    const projectListContainer = createElement(
        "div",
        "projects-container"
    );

    sidebar.append(
        sidebarHeading,
        projectsHeading,
        projectFormContainer,
        projectListContainer
    );

    const main = createElement("main", "main-content");

    content.append(header, sidebar, main);

    function renderSidebar() {
        projectListContainer.replaceChildren();

        projectListContainer.append(
            renderProjects(
                getProjects(),
                currentProjectId,
                projectId => {
                    currentProjectId = projectId;
                    showTodoForm = false;
                    expandedTodoId = null;
                    editingTodoId = null;
                    render();
                }
            )
        );

        projectFormContainer.replaceChildren();

        if (showProjectForm) {
            projectFormContainer.append(
                createProjectForm(
                    name => {
                        const project = addProject(name);

                        currentProjectId = project.id;
                        showProjectForm = false;

                        render();
                    },
                    () => {
                        showProjectForm = false;
                        render();
                    }
                )
            );
        }
    }

    function renderMain() {
        main.replaceChildren();

        const project = getProject(currentProjectId);

        const heading = createElement("div", "main-heading");

        const headingText = createElement("div", "heading-text");

        const eyebrow = createElement(
            "p",
            "eyebrow",
            "YOUR PROJECT"
        );

        const title = createElement(
            "h2",
            "project-title",
            project.name
        );

        const summary = createElement(
            "p",
            "task-summary",
            `${project.todos.length} ${
                project.todos.length === 1 ? "task" : "tasks"
            }`
        );

        headingText.append(eyebrow, title, summary);

        const addTodoButton = createButton(
            "+ Add task",
            "primary-button",
            () => {
                showTodoForm = !showTodoForm;
                editingTodoId = null;
                render();
            }
        );

        heading.append(headingText, addTodoButton);

        main.append(heading);

        if (showTodoForm) {
            main.append(
                createTodoForm(
                    null,
                    values => {
                        addTodo(
                            currentProjectId,
                            values.title,
                            values.description,
                            values.dueDate,
                            values.priority,
                            values.notes
                        );

                        showTodoForm = false;
                        render();
                    },
                    () => {
                        showTodoForm = false;
                        render();
                    }
                )
            );
        }

        const todoList = createElement("div", "todo-list");

        if (project.todos.length === 0) {
            const emptyState = createElement("div", "empty-state");

            const emptyHeading = createElement(
                "h3",
                "",
                "Nothing on your list yet"
            );

            const emptyMessage = createElement(
                "p",
                "",
                "Add a task whenever something comes to mind."
            );

            emptyState.append(emptyHeading, emptyMessage);

            todoList.append(emptyState);
        } else {
            project.todos.forEach(todo => {
                const todoCard = createTodoCard(
                    todo,
                    expandedTodoId === todo.id,
                    editingTodoId === todo.id,
                    () => {
                        toggleTodo(currentProjectId, todo.id);
                        render();
                    },
                    () => {
                        expandedTodoId =
                            expandedTodoId === todo.id ? null : todo.id;

                        editingTodoId = null;
                        render();
                    },
                    () => {
                        expandedTodoId = todo.id;
                        editingTodoId = todo.id;
                        render();
                    },
                    () => {
                        deleteTodo(currentProjectId, todo.id);

                        expandedTodoId = null;
                        editingTodoId = null;

                        render();
                    },
                    values => {
                        updateTodo(currentProjectId, todo.id, values);

                        editingTodoId = null;
                        render();
                    },
                    () => {
                        editingTodoId = null;
                        render();
                    }
                );

                todoList.append(todoCard);
            });
        }

        main.append(todoList);
    }

    function render() {
        renderSidebar();
        renderMain();
    }

    render();
}

export default initializeApp;
