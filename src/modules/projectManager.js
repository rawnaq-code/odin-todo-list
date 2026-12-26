import createProject from "./project.js";
import createTodo from "./todo.js";
import { saveProjects, loadProjects } from "./storage.js";

let projects = loadProjects();

if (projects.length === 0) {
    projects.push(createProject("My Tasks"));
    saveProjects(projects);
}

function getProjects() {
    return projects;
}

function getProject(projectId) {
    return projects.find(project => project.id === projectId);
}

function addProject(name) {
    const project = createProject(name);

    projects.push(project);
    saveProjects(projects);

    return project;
}

function addTodo(projectId, title, description, dueDate, priority, notes) {
    const project = getProject(projectId);

    if (!project) {
        return;
    }

    const todo = createTodo(title, description, dueDate, priority, notes);

    project.todos.push(todo);
    saveProjects(projects);

    return todo;
}

function updateTodo(projectId, todoId, updatedValues) {
    const project = getProject(projectId);

    if (!project) {
        return;
    }

    const todo = project.todos.find(item => item.id === todoId);

    if (!todo) {
        return;
    }

    Object.assign(todo, updatedValues);
    saveProjects(projects);
}

function deleteTodo(projectId, todoId) {
    const project = getProject(projectId);

    if (!project) {
        return;
    }

    project.todos = project.todos.filter(todo => todo.id !== todoId);
    saveProjects(projects);
}

function toggleTodo(projectId, todoId) {
    const project = getProject(projectId);

    if (!project) {
        return;
    }

    const todo = project.todos.find(item => item.id === todoId);

    if (!todo) {
        return;
    }

    todo.completed = !todo.completed;
    saveProjects(projects);
}

export {
    getProjects,
    getProject,
    addProject,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodo
};
