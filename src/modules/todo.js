function createTodo(title, description, dueDate, priority, notes = "") {
    return {
        id: Date.now().toString() + Math.random().toString(16).slice(2),
        title,
        description,
        dueDate,
        priority,
        notes,
        completed: false
    };
}

export default createTodo;
